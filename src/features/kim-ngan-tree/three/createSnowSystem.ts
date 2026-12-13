import * as THREE from 'three';

export interface SnowSystemHandle {
  group: THREE.Group;
  update: (delta: number, elapsed: number, reducedMotion: boolean) => void;
}

function createSoftParticleTexture(inner: string, outer: string): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, inner);
    grad.addColorStop(0.5, inner);
    grad.addColorStop(1, outer);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSnowSystem(isMobile: boolean): SnowSystemHandle {
  const group = new THREE.Group();
  group.name = 'AtmosphereParticles';

  const densityMultiplier = isMobile ? 0.5 : 1.0;

  // 1. SnowPoints (~220 desktop, ~110 mobile)
  const snowCount = Math.round(220 * densityMultiplier);
  const snowPositions = new Float32Array(snowCount * 3);
  const snowSpeeds = new Float32Array(snowCount);
  const snowPhases = new Float32Array(snowCount);

  for (let i = 0; i < snowCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 0.7 + Math.random() * 5.2;
    snowPositions[i * 3] = Math.cos(angle) * radius;
    snowPositions[i * 3 + 1] = Math.random() * 5.8;
    snowPositions[i * 3 + 2] = Math.sin(angle) * radius;
    snowSpeeds[i] = 0.25 + Math.random() * 0.38;
    snowPhases[i] = Math.random() * Math.PI * 2;
  }

  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));

  const snowTex = createSoftParticleTexture('rgba(246, 244, 240, 0.95)', 'rgba(246, 244, 240, 0)');
  const snowMat = new THREE.PointsMaterial({
    map: snowTex,
    color: '#F6F4F0',
    size: isMobile ? 0.085 : 0.075,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const snowPoints = new THREE.Points(snowGeo, snowMat);
  snowPoints.name = 'SnowPoints';
  group.add(snowPoints);

  // 2. StarlightDust (~70 desktop, ~35 mobile)
  const dustCount = Math.round(70 * densityMultiplier);
  const dustPositions = new Float32Array(dustCount * 3);
  const dustBaseY = new Float32Array(dustCount);
  const dustPhases = new Float32Array(dustCount);

  for (let i = 0; i < dustCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 0.65 + Math.random() * 1.95;
    const y = 0.55 + Math.random() * 3.5;
    dustPositions[i * 3] = Math.cos(angle) * radius;
    dustPositions[i * 3 + 1] = y;
    dustPositions[i * 3 + 2] = Math.sin(angle) * radius;
    dustBaseY[i] = y;
    dustPhases[i] = Math.random() * Math.PI * 2;
  }

  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));

  const dustTex = createSoftParticleTexture('rgba(243, 198, 119, 0.95)', 'rgba(243, 198, 119, 0)');
  const dustMat = new THREE.PointsMaterial({
    map: dustTex,
    color: '#F3C677',
    size: isMobile ? 0.07 : 0.06,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const dustPoints = new THREE.Points(dustGeo, dustMat);
  dustPoints.name = 'StarlightDust';
  group.add(dustPoints);

  const update = (delta: number, elapsed: number, reducedMotion: boolean) => {
    if (reducedMotion) {
      group.visible = false;
      return;
    }
    group.visible = true;

    const dt = Math.min(delta, 0.05);
    const snowAttr = snowGeo.getAttribute('position') as THREE.BufferAttribute;
    const sArr = snowAttr.array as Float32Array;
    for (let i = 0; i < snowCount; i++) {
      const idx = i * 3;
      sArr[idx + 1] -= snowSpeeds[i] * dt;
      sArr[idx] += Math.sin(elapsed * 0.9 + snowPhases[i]) * 0.12 * dt;
      sArr[idx + 2] += Math.cos(elapsed * 0.7 + snowPhases[i]) * 0.08 * dt;

      if (sArr[idx + 1] < -0.1) {
        sArr[idx + 1] = 5.6;
      }
    }
    snowAttr.needsUpdate = true;

    const dustAttr = dustGeo.getAttribute('position') as THREE.BufferAttribute;
    const dArr = dustAttr.array as Float32Array;
    for (let i = 0; i < dustCount; i++) {
      const idx = i * 3;
      dArr[idx + 1] = dustBaseY[i] + Math.sin(elapsed * 1.15 + dustPhases[i]) * 0.14;
    }
    dustAttr.needsUpdate = true;
  };

  return { group, update };
}
