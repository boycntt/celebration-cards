import { useState, useRef, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { Photo } from '../components/Art';
import { photos } from '../config';
import { useKeepsakeExport } from '../hooks/useKeepsakeExport';
import type { ChapterProps } from '../types';
export function MagicPhotobooth({ next, sound, notify }: ChapterProps) {
  const [received, take] = useState(false),
    [zoom, set] = useState(-1);
  const { ref, busy, save } = useKeepsakeExport(true, notify);
  const y = useRef(0),
    dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const t = setTimeout(() => sound('print'), 100);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (zoom >= 0) dialog.current?.showModal();
  }, [zoom]);
  return (
    <div className="studio">
      <div className="printer">
        ✧　Ngân’s Studio　✧<small>25 . 12</small>
      </div>
      <div className="slot">
        <div
          className={received ? 'taken' : 'printing'}
          onPointerDown={(e) => {
            y.current = e.clientY;
            if (!received) e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerUp={(e) => {
            if (e.clientY - y.current > 25) take(true);
          }}
        >
          <div ref={ref} className="strip">
            {photos.map((p, i) => (
              <button
                key={i}
                aria-label={received ? p[2] : 'Nhận dải ảnh ' + (i + 1)}
                onClick={() => (received ? set(i) : take(true))}
              >
                <Photo i={i} />
              </button>
            ))}
            <strong>HBD Ngân ♡</strong>
          </div>
        </div>
      </div>
      <button
        className="link"
        onClick={() => (received ? save() : take(true))}
        disabled={busy}
      >
        {received ? (
          <>
            <Download size={16} />
            {busy ? 'Đang lưu…' : 'Lưu dải ảnh'}
          </>
        ) : (
          'Kéo hoặc chạm để nhận ảnh ↓'
        )}
      </button>
      <button className="cta" onClick={next}>
        Vẫn còn một bất ngờ nữa…
      </button>
      <dialog
        ref={dialog}
        onClose={() => set(-1)}
        onClick={() => dialog.current?.close()}
      >
        {zoom >= 0 && <Photo i={zoom} />}
        <button aria-label="Đóng">
          <X />
        </button>
      </dialog>
    </div>
  );
}
