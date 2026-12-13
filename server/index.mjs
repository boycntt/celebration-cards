import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createGzip } from 'node:zlib';
import { closeDb, getDb, getDbStatus, markDbDisconnected, pingDb } from './lib/db.mjs';
import {
  getHeartbeatStatus,
  registerObservedOrigin,
  startHeartbeat,
  stopHeartbeat,
} from './lib/heartbeat.mjs';
import * as manifest from './lib/manifest.mjs';
import { createRateLimiter } from './lib/rateLimit.mjs';
import { createHealthRouter } from './modules/health.mjs';
import { createOgMetaHandler } from './modules/ogMeta.mjs';
import { createWishesRouter } from './modules/wishes.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT) || 3001;

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

const COMPRESSIBLE_CONTENT_TYPE =
  /^(text\/|application\/(javascript|x-javascript|json|xml)|image\/svg\+xml)/i;

// Lightweight gzip compression for text/JS/CSS/HTML/JSON/SVG responses
app.use((req, res, next) => {
  if (req.method !== 'GET') {
    return next();
  }
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  if (!/\bgzip\b/i.test(acceptEncoding)) {
    return next();
  }

  const origWriteHead = res.writeHead.bind(res);
  const origWrite = res.write.bind(res);
  const origEnd = res.end.bind(res);

  let decided = false;
  let gzipStream = null;

  const initCompression = () => {
    if (decided) return;
    decided = true;

    if (
      res.statusCode === 204 ||
      res.statusCode === 304 ||
      res.getHeader('Content-Encoding')
    ) {
      return;
    }

    const contentType = String(res.getHeader('Content-Type') || '').split(';')[0].trim();
    if (!COMPRESSIBLE_CONTENT_TYPE.test(contentType)) {
      return;
    }

    res.removeHeader('Content-Length');
    res.setHeader('Content-Encoding', 'gzip');
    const existingVary = res.getHeader('Vary');
    if (!existingVary) {
      res.setHeader('Vary', 'Accept-Encoding');
    } else if (!/\baccept-encoding\b/i.test(String(existingVary))) {
      res.setHeader('Vary', `${existingVary}, Accept-Encoding`);
    }

    gzipStream = createGzip({ level: 6 });
    gzipStream.on('data', (chunk) => {
      origWrite(chunk);
    });
    gzipStream.on('drain', () => {
      res.emit('drain');
    });
    gzipStream.on('end', () => {
      origEnd();
    });
    gzipStream.on('error', () => {
      if (!res.writableEnded) {
        origEnd();
      }
    });
  };

  res.writeHead = (statusCode, reasonOrHeaders, maybeHeaders) => {
    res.statusCode = statusCode;
    const headersObj =
      typeof reasonOrHeaders === 'object' && reasonOrHeaders !== null
        ? reasonOrHeaders
        : maybeHeaders;
    if (headersObj && typeof headersObj === 'object') {
      for (const [k, v] of Object.entries(headersObj)) {
        if (v !== undefined) {
          res.setHeader(k, v);
        }
      }
    }
    initCompression();
    if (typeof reasonOrHeaders === 'string') {
      return origWriteHead(statusCode, reasonOrHeaders);
    }
    return origWriteHead(statusCode);
  };

  res.write = (chunk, encoding, cb) => {
    initCompression();
    if (gzipStream) {
      return gzipStream.write(chunk, encoding, cb);
    }
    return origWrite(chunk, encoding, cb);
  };

  res.end = (chunk, encoding, cb) => {
    initCompression();
    if (gzipStream) {
      if (typeof chunk === 'function') {
        cb = chunk;
        chunk = undefined;
        encoding = undefined;
      } else if (typeof encoding === 'function') {
        cb = encoding;
        encoding = undefined;
      }
      if (typeof cb === 'function') {
        res.once('finish', cb);
      }
      if (chunk !== undefined) {
        gzipStream.end(chunk, encoding);
      } else {
        gzipStream.end();
      }
      return res;
    }
    return origEnd(chunk, encoding, cb);
  };

  next();
});

app.use(express.json({ limit: '16kb' }));

// Handle malformed or oversized JSON payloads safely
app.use((err, _req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    res.status(400).json({ error: 'Dữ liệu JSON không hợp lệ.' });
    return;
  }
  if (err && err.type === 'entity.too.large') {
    res.status(413).json({ error: 'Nội dung gửi lên quá lớn.' });
    return;
  }
  next(err);
});

// Learn public hostname automatically on first external request when env URL is unset
app.use((req, _res, next) => {
  registerObservedOrigin(req);
  next();
});

// Modular API routers
const healthRouter = createHealthRouter({ getDbStatus, pingDb, getHeartbeatStatus });
app.use('/api/health', healthRouter);
app.use('/api/heartbeat', healthRouter);
app.use(
  '/api/wishes',
  createWishesRouter({ getDb, manifest, createRateLimiter, markDbDisconnected })
);

// Unknown API routes return 404 JSON
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Không tìm thấy API endpoint.' });
});

// Static assets with appropriate caching
app.use(
  '/assets',
  express.static(path.join(distDir, 'assets'), {
    maxAge: '365d',
    immutable: true,
  })
);
app.use(
  '/images',
  express.static(path.join(distDir, 'images'), {
    maxAge: '7d',
  })
);
app.use(express.static(distDir, { index: false }));

// Per-URL OG meta injection & SPA fallback
app.use(createOgMetaHandler({ distDir, manifest }));

// Safe global fallback error handler
app.use((_err, _req, res, _next) => {
  res.status(500).json({ error: 'Đã xảy ra lỗi hệ thống.' });
});

// Attempt initial DB connection on startup without blocking or crashing
if (getDbStatus().dbConfigured) {
  getDb().catch(() => {});
} else {
  console.warn('[server] MONGODB_URI is not set. Running in degraded mode (wishes API returns 503).');
}

const server = app.listen(PORT, () => {
  console.log(`[server] Listening on port ${PORT}`);
  startHeartbeat({ pingDb, getActiveSlugs: () => manifest.listActiveSlugs() });
});

let shuttingDown = false;
async function shutdown() {
  if (shuttingDown) {
    return;
  }
  shuttingDown = true;
  stopHeartbeat();
  server.close(async () => {
    await closeDb();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
