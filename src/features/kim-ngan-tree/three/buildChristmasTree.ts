import * as THREE from 'three';

export interface ChristmasTreeTheme {
  pineColor: string;
  snowFlockedColor: string;
  crimsonBowColor: string;
  warmGoldColor: string;
  blushPinkColor: string;
  fairyLightsCount: number;
}

export interface ChristmasTreeHandle {
  group: THREE.Group;
  starGroup: THREE.Group;
  starHitMesh: THREE.Mesh;
  starTopPosition: THREE.Vector3;
  starPointLight: THREE.PointLight;
  update: (elapsed: number, climaxFactor: number, reducedMotion: boolean) => void;
}

const DEFAULT_THEME: ChristmasTreeTheme = {
  pineColor: '#1D4437',
  snowFlockedColor: '#F6F4F0',
  crimsonBowColor: '#A62C3C',
  warmGoldColor: '#F3C677',
  blushPinkColor: '#F2A7B5',
  fairyLightsCount: 68,
};

function createRadialGlowTexture(innerColor: string, midColor: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 2, half, half, half);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.35, midColor);
    grad.addColorStop(1, 'rgba(243, 198, 119, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createStarGeometry(outerRadius = 0.28, innerRadius = 0.12, depth = 0.07): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const points = 5;
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const x = Math.cos(angle) * r;
    const y = -Math.sin(angle) * r;
    if (i === 0) {
      shape.moveTo(x, y);
    } else {
      shape.lineTo(x, y);
    }
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.016,
    bevelSegments: 3,
  });
  geo.center();
  return geo;
}

// One branch points along +Z. Overlapping tapered fans form ridges of needles.
function createBough() {
  const vertices: number[] = [];
  for (let i = 0; i < 9; i++) {
    const z = i / 10;
    const width = 0.21 * (1 - z * 0.82);
    const y = 0.12 * z * z;
    for (const side of [-1, 1]) {
      vertices.push(
        0, y + 0.06, z,
        side * width, y - 0.04, z + 0.18,
        0, y + 0.07, z + 0.32
      );
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.computeVertexNormals();
  return geometry;
}

function addBranches(group: THREE.Group, theme: ChristmasTreeTheme) {
  const geometry = createBough();
  const rows = 19;
  const count = rows * (36 + 18) / 2;
  const branches = new THREE.InstancedMesh(geometry,
    new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.88 }), count * 2);
  const pose = new THREE.Object3D();
  const green = new THREE.Color(theme.pineColor);
  const snow = new THREE.Color(theme.snowFlockedColor);
  const tint = new THREE.Color();
  let index = 0;
  for (let row = 0; row < rows; row++) {
    const y = 0.56 + row * 0.154;
    const radius = treeRadiusAt(y);
    for (let j = 0; j < 36 - row; j++) {
      const angle = (j + row * 0.38197) * Math.PI * 2 / (36 - row);
      const variation = 0.5 + 0.5 * Math.sin(index * 12.73 + row);
      const length = Math.min(radius * 0.81, 0.62 + variation * 0.13);
      const base = radius - length * 0.96;
      pose.position.set(Math.sin(angle) * base, y + length * 0.39, Math.cos(angle) * base);
      pose.rotation.set(0.48 + variation * 0.22, angle, 0, 'YXZ');
      pose.scale.set(length * 1.32, length, length);
      pose.updateMatrix();
      branches.setMatrixAt(index, pose.matrix);
      branches.setColorAt(index++, tint.copy(green).multiplyScalar(0.8 + variation * 1.4));
      // Shorter frosted layer leaves an irregular fringe of green.
      pose.position.y += length * 0.085;
      pose.scale.multiplyScalar(0.65 + variation * 0.31);
      pose.updateMatrix();
      branches.setMatrixAt(index, pose.matrix);
      branches.setColorAt(index++, tint.copy(snow).lerp(green, 0.12 + variation * 0.3));
    }
  }
  branches.receiveShadow = true;
  group.add(branches);
}

function createVelvetBow(
  velvetMat: THREE.MeshStandardMaterial,
  loopGeo: THREE.TorusGeometry,
  knotGeo: THREE.SphereGeometry,
  tailGeo: THREE.BoxGeometry
): THREE.Group {
  const bow = new THREE.Group();

  const leftLoop = new THREE.Mesh(loopGeo, velvetMat);
  leftLoop.position.set(-0.075, 0.01, 0);
  leftLoop.rotation.set(0.25, 0.2, 0.45);
  leftLoop.scale.set(1.15, 0.78, 0.65);

  const rightLoop = new THREE.Mesh(loopGeo, velvetMat);
  rightLoop.position.set(0.075, 0.01, 0);
  rightLoop.rotation.set(0.25, -0.2, -0.45);
  rightLoop.scale.set(1.15, 0.78, 0.65);

  const knot = new THREE.Mesh(knotGeo, velvetMat);
  knot.scale.set(1.1, 0.9, 0.9);

  const leftTail = new THREE.Mesh(tailGeo, velvetMat);
  leftTail.position.set(-0.045, -0.1, 0.01);
  leftTail.rotation.z = -0.28;

  const rightTail = new THREE.Mesh(tailGeo, velvetMat);
  rightTail.position.set(0.045, -0.1, 0.01);
  rightTail.rotation.z = 0.28;

  bow.add(leftLoop, rightLoop, knot, leftTail, rightTail);
  return bow;
}

function treeRadiusAt(y: number): number {
  return Math.max(0.05, (3.62 - y) * 0.50);
}

export function buildChristmasTree(partialTheme?: Partial<ChristmasTreeTheme>): ChristmasTreeHandle {
  const theme: ChristmasTreeTheme = { ...DEFAULT_THEME, ...partialTheme };
  const group = new THREE.Group();
  group.name = 'ChristmasTreeGroup';

  // Swaying upper foliage group for gentle organic motion
  const foliageGroup = new THREE.Group();
  foliageGroup.name = 'TreeFoliageGroup';
  group.add(foliageGroup);

  // 1. Trunk & Smooth Snow Base
  const trunkGeo = new THREE.CylinderGeometry(0.18, 0.26, 0.78, 24);
  const trunkMat = new THREE.MeshStandardMaterial({
    color: '#4a3228',
    roughness: 0.9,
    metalness: 0.05,
  });
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.position.y = 0.35;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  const snowMat = new THREE.MeshStandardMaterial({
    color: theme.snowFlockedColor,
    roughness: 0.78,
    metalness: 0.03,
    emissive: new THREE.Color('#2c2440'),
    emissiveIntensity: 0.28,
  });

  // Smooth rounded snow base using LatheGeometry
  const baseProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.01, 0.26),
    new THREE.Vector2(0.75, 0.22),
    new THREE.Vector2(1.45, 0.14),
    new THREE.Vector2(1.88, 0.07),
    new THREE.Vector2(1.98, 0.0),
    new THREE.Vector2(1.9, -0.04),
    new THREE.Vector2(0.01, -0.04),
  ];
  const snowBaseGeo = new THREE.LatheGeometry(baseProfile, 56);
  snowBaseGeo.computeVertexNormals();
  const snowBase = new THREE.Mesh(snowBaseGeo, snowMat);
  snowBase.position.y = 0.02;
  snowBase.receiveShadow = true;
  group.add(snowBase);

  // Decorative gift boxes around the base
  const giftBoxGeo = new THREE.BoxGeometry(0.32, 0.24, 0.32);
  const creamPaperMat = new THREE.MeshStandardMaterial({ color: '#FFF9F2', roughness: 0.68 });
  const blushMat = new THREE.MeshStandardMaterial({ color: theme.blushPinkColor, roughness: 0.62 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: theme.warmGoldColor,
    roughness: 0.32,
    metalness: 0.68,
  });

  const giftPositions: Array<{ pos: [number, number, number]; rotY: number; scale: number; mat: THREE.Material }> = [
    { pos: [-0.82, 0.22, 0.72], rotY: 0.4, scale: 1.0, mat: blushMat },
    { pos: [0.88, 0.2, 0.55], rotY: -0.35, scale: 0.85, mat: creamPaperMat },
    { pos: [0.25, 0.19, -0.95], rotY: 0.8, scale: 0.9, mat: blushMat },
  ];
  const ribbonBandGeo = new THREE.BoxGeometry(0.33, 0.245, 0.05);
  const ribbonBandCrossGeo = new THREE.BoxGeometry(0.05, 0.245, 0.33);
  for (const g of giftPositions) {
    const giftGroup = new THREE.Group();
    const box = new THREE.Mesh(giftBoxGeo, g.mat);
    const band1 = new THREE.Mesh(ribbonBandGeo, goldMat);
    const band2 = new THREE.Mesh(ribbonBandCrossGeo, goldMat);
    giftGroup.add(box, band1, band2);
    giftGroup.position.set(...g.pos);
    giftGroup.rotation.y = g.rotY;
    giftGroup.scale.setScalar(g.scale);
    group.add(giftGroup);
  }

  const core = new THREE.Mesh(new THREE.ConeGeometry(1.32, 3.06, 32),
    new THREE.MeshStandardMaterial({ color: theme.pineColor, roughness: 0.92 }));
  core.position.y = 2.03;
  core.castShadow = true;
  foliageGroup.add(core);
  addBranches(foliageGroup, theme);

  // A fine champagne garland gives the tree a clear festive silhouette without
  // relying on expensive per-light effects.
  const garlandPoints: THREE.Vector3[] = [];
  const garlandSteps = 240;
  for (let i = 0; i <= garlandSteps; i++) {
    const t = i / garlandSteps;
    const angle = t * Math.PI * 10 + 0.4;
    const y = 0.66 + t * 2.68 + 0.065 * Math.cos(angle * 3);
    const radius = treeRadiusAt(y) + 0.07;
    garlandPoints.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
  }
  const garlandCurve = new THREE.CatmullRomCurve3(garlandPoints);
  const garlandGeo = new THREE.TubeGeometry(
    garlandCurve,
    garlandSteps,
    0.014,
    6,
    false
  );
  const garlandMat = new THREE.MeshStandardMaterial({
    color: '#F7D794',
    emissive: '#B7791F',
    emissiveIntensity: 0.24,
    metalness: 0.82,
    roughness: 0.2,
  });
  const garland = new THREE.Mesh(garlandGeo, garlandMat);
  foliageGroup.add(garland);

  // Glossy ornaments break up the smooth pine layers and add depth from every
  // camera angle. The layout is deterministic so visual focus remains stable.
  const ornamentGeo = new THREE.SphereGeometry(0.065, 16, 12);
  const colors = [theme.crimsonBowColor, theme.warmGoldColor, theme.blushPinkColor].map(c => new THREE.Color(c));
  const ornaments = new THREE.InstancedMesh(ornamentGeo,
    new THREE.MeshStandardMaterial({ metalness: 0.36, roughness: 0.19 }), 36);
  const pose = new THREE.Object3D();
  for (let i = 0; i < ornaments.count; i++) {
    const y = 0.72 + i * 0.07;
    const angle = i * 2.39996;
    const radius = treeRadiusAt(y) + 0.06;
    pose.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    pose.scale.setScalar(1.25 - i * 0.012);
    pose.updateMatrix();
    ornaments.setMatrixAt(i, pose.matrix);
    ornaments.setColorAt(i, colors[i % colors.length]);
  }
  foliageGroup.add(ornaments);

  // 3. Crimson Velvet Bows (smoother geometry)
  const velvetMat = new THREE.MeshStandardMaterial({
    color: theme.crimsonBowColor,
    roughness: 0.65,
    metalness: 0.08,
    emissive: new THREE.Color('#3b0a12'),
    emissiveIntensity: 0.26,
  });
  const bowLoopGeo = new THREE.TorusGeometry(0.065, 0.022, 14, 24);
  const bowKnotGeo = new THREE.SphereGeometry(0.032, 14, 14);
  const bowTailGeo = new THREE.BoxGeometry(0.028, 0.14, 0.012);

  const bowPlacements: Array<{ y: number; radius: number; angle: number; scale: number }> = [
    { y: 1.05, radius: 1.3, angle: 0.35, scale: 1.1 },
    { y: 1.12, radius: 1.3, angle: 2.45, scale: 1.05 },
    { y: 1.18, radius: 1.28, angle: 4.55, scale: 1.05 },
    { y: 1.72, radius: 1.04, angle: 1.35, scale: 0.98 },
    { y: 1.78, radius: 1.04, angle: 3.55, scale: 0.98 },
    { y: 2.25, radius: 0.81, angle: 0.5, scale: 0.9 },
    { y: 2.3, radius: 0.81, angle: 2.75, scale: 0.9 },
    { y: 2.72, radius: 0.57, angle: 1.8, scale: 0.82 },
    { y: 2.78, radius: 0.57, angle: 4.9, scale: 0.82 },
  ];

  for (const b of bowPlacements) {
    const bow = createVelvetBow(velvetMat, bowLoopGeo, bowKnotGeo, bowTailGeo);
    bow.position.set(Math.cos(b.angle) * b.radius, b.y, Math.sin(b.angle) * b.radius);
    bow.lookAt(Math.cos(b.angle) * (b.radius + 1), b.y, Math.sin(b.angle) * (b.radius + 1));
    bow.scale.setScalar(b.scale);
    foliageGroup.add(bow);
  }

  // 4. Fairy Lights (InstancedMesh — zero per-bulb PointLights)
  const lightCount = Math.max(32, theme.fairyLightsCount);
  const bulbGeo = new THREE.SphereGeometry(0.032, 12, 12);
  const bulbMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: new THREE.Color(theme.warmGoldColor),
    emissiveIntensity: 1.45,
    roughness: 0.18,
    metalness: 0.12,
  });
  const fairyLights = new THREE.InstancedMesh(bulbGeo, bulbMat, lightCount);
  fairyLights.name = 'FairyLightsInstanced';

  const dummy = new THREE.Object3D();
  const bulbPhases: number[] = [];
  const bulbSpeeds: number[] = [];
  const baseColor = new THREE.Color(theme.warmGoldColor);
  const blushTint = new THREE.Color(theme.blushPinkColor);
  const tempColor = new THREE.Color();

  for (let i = 0; i < lightCount; i++) {
    const t = i / (lightCount - 1);
    garlandCurve.getPointAt(t, dummy.position);
    dummy.scale.setScalar(0.85 + (i % 3) * 0.14);
    dummy.updateMatrix();
    fairyLights.setMatrixAt(i, dummy.matrix);

    tempColor.copy(baseColor).lerp(blushTint, i % 5 === 0 ? 0.35 : 0);
    fairyLights.setColorAt(i, tempColor);
    // Scatter the peaks along the wire so they don't form a running light.
    bulbPhases.push(i * 2.39996);
    bulbSpeeds.push(1.65 + 0.45 * Math.sin(i * 7.17));
  }
  fairyLights.instanceMatrix.needsUpdate = true;
  if (fairyLights.instanceColor) {
    fairyLights.instanceColor.needsUpdate = true;
  }
  foliageGroup.add(fairyLights);

  // 5. StarTopperGroup (3D Star + Halo Sprite + Hit Proxy)
  const starGroup = new THREE.Group();
  starGroup.name = 'StarTopperGroup';
  const starTopY = 3.74;
  starGroup.position.set(0, starTopY, 0);

  const starGeo = createStarGeometry(0.28, 0.12, 0.068);
  const starMat = new THREE.MeshStandardMaterial({
    color: theme.warmGoldColor,
    emissive: new THREE.Color(theme.warmGoldColor),
    emissiveIntensity: 0.9,
    metalness: 0.78,
    roughness: 0.16,
  });
  const starMesh = new THREE.Mesh(starGeo, starMat);
  starMesh.userData = { isStarTopper: true };
  starGroup.add(starMesh);

  const haloTexture = createRadialGlowTexture('rgba(255, 249, 235, 0.95)', 'rgba(243, 198, 119, 0.45)');
  const glowGeometry = new THREE.BufferGeometry().setFromPoints(
    Array.from({ length: lightCount }, (_, i) => garlandCurve.getPointAt(i / (lightCount - 1)))
  );
  const glowColors = new THREE.BufferAttribute(new Float32Array(lightCount * 3), 3);
  glowColors.setUsage(THREE.DynamicDrawUsage);
  glowGeometry.setAttribute('color', glowColors);
  const glow = new THREE.PointsMaterial({
    map: haloTexture, size: 0.46, transparent: true, opacity: 0.58, vertexColors: true,
    depthWrite: false, blending: THREE.AdditiveBlending,
  });
  foliageGroup.add(new THREE.Points(glowGeometry, glow));
  const haloMat = new THREE.SpriteMaterial({
    map: haloTexture,
    color: theme.warmGoldColor,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const haloSprite = new THREE.Sprite(haloMat);
  haloSprite.scale.set(1.2, 1.2, 1);
  starGroup.add(haloSprite);

  const starHitGeo = new THREE.SphereGeometry(0.45, 14, 12);
  const starHitMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const starHitMesh = new THREE.Mesh(starHitGeo, starHitMat);
  starHitMesh.userData = { isStarTopper: true };
  starGroup.add(starHitMesh);

  const starPointLight = new THREE.PointLight(theme.warmGoldColor, 1.0, 5.8);
  starPointLight.position.set(0, 0.05, 0);
  starGroup.add(starPointLight);

  foliageGroup.add(starGroup);

  const update = (elapsed: number, climaxFactor: number, reducedMotion: boolean) => {
    // Keep a steady warm core and let only the soft halo shimmer.
    for (let i = 0; i < lightCount; i++) {
      const pulse = reducedMotion ? 0 : Math.max(0, Math.sin(elapsed * bulbSpeeds[i] + bulbPhases[i]));
      const intensity = 0.76 + 0.24 * pulse ** 4;
      glowColors.setXYZ(i, intensity, intensity, intensity);
    }
    glowColors.needsUpdate = true;

    // Gentle organic tree sway
    if (!reducedMotion) {
      foliageGroup.rotation.z = Math.sin(elapsed * 0.55) * 0.008;
      foliageGroup.rotation.x = Math.cos(elapsed * 0.45) * 0.006;
      starMesh.rotation.y = Math.sin(elapsed * 0.7) * 0.25;
      const haloScale = 1.15 + Math.sin(elapsed * 2.2) * 0.08 + climaxFactor * 0.75;
      haloSprite.scale.set(haloScale, haloScale, 1);
    } else {
      foliageGroup.rotation.set(0, 0, 0);
      const haloScale = 1.15 + climaxFactor * 0.75;
      haloSprite.scale.set(haloScale, haloScale, 1);
    }

    starMat.emissiveIntensity = 0.9 + climaxFactor * 1.4;
    haloMat.opacity = 0.75 + climaxFactor * 0.25;
    starPointLight.intensity = 1.0 + climaxFactor * 1.85;
  };

  return {
    group,
    starGroup,
    starHitMesh,
    starTopPosition: new THREE.Vector3(0, starTopY, 0),
    starPointLight,
    update,
  };
}
