import * as THREE from 'three';
import type { HangingCardItem } from '../data/kimNgan2512';

export interface HangingCardsHandle {
  group: THREE.Group;
  hitProxies: THREE.Mesh[];
  getCardFocusVectors: (cardId: string) => { position: THREE.Vector3; normal: THREE.Vector3 } | null;
  update: (
    elapsed: number,
    hoveredCardId: string | null,
    openedIds: ReadonlySet<string>,
    reducedMotion: boolean
  ) => void;
}

interface BandSegmentEntry {
  mat: THREE.MeshStandardMaterial;
  baseColor: THREE.Color;
  phaseOffset: number;
}

interface CardNodeEntry {
  card: HangingCardItem;
  pivotGroup: THREE.Group;
  swayGroup: THREE.Group;
  visualGroup: THREE.Group;
  starBodyMat: THREE.MeshStandardMaterial;
  bandRingGroup: THREE.Group;
  bandSegments: BandSegmentEntry[];
  glowSprite: THREE.Sprite;
  glowMat: THREE.SpriteMaterial;
  openedBadge: THREE.Mesh;
  hitProxy: THREE.Mesh;
  phase: number;
  currentScale: number;
}

interface StarPalette {
  primary: string;
  bands: [string, string, string, string, string];
}

// 6 distinct sparkling palettes — one per hanging photo star
const STAR_PALETTES: StarPalette[] = [
  // 01: Champagne Gold
  {
    primary: '#F3C677',
    bands: ['#FDE68A', '#F3C677', '#FDA4AF', '#FFFBEB', '#F59E0B'],
  },
  // 02: Blush Rose
  {
    primary: '#F2A7B5',
    bands: ['#FBCFE8', '#F2A7B5', '#FDE68A', '#F472B6', '#FFF1F2'],
  },
  // 03: Crimson Ruby
  {
    primary: '#E11D48',
    bands: ['#FB7185', '#E11D48', '#F3C677', '#FDA4AF', '#BE123C'],
  },
  // 04: Ice Sapphire
  {
    primary: '#60A5FA',
    bands: ['#BFDBFE', '#60A5FA', '#A78BFA', '#E0F2FE', '#38BDF8'],
  },
  // 05: Mint Emerald
  {
    primary: '#34D399',
    bands: ['#A7F3D0', '#34D399', '#FDE68A', '#6EE7B7', '#2DD4BF'],
  },
  // 06: Lavender Amethyst
  {
    primary: '#C084FC',
    bands: ['#E9D5FF', '#C084FC', '#F2A7B5', '#A78BFA', '#F5D0FE'],
  },
];

function createStarOrnamentGeometry(outerRadius = 0.27, innerRadius = 0.14, depth = 0.032): THREE.ExtrudeGeometry {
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
    bevelThickness: 0.014,
    bevelSize: 0.012,
    bevelSegments: 3,
  });
  geo.center();
  return geo;
}

function createGlowSpriteTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 4, half, half, half);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.42)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFallbackStarPhotoTexture(label: string, accentHex: string): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#FFF9F2';
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(128, 128, 114, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#231D26';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Kim Ngân', 128, 124);

    ctx.fillStyle = '#746770';
    ctx.font = '18px sans-serif';
    ctx.fillText(label.slice(0, 18), 128, 162);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildHangingCards(cards: HangingCardItem[]): HangingCardsHandle {
  const group = new THREE.Group();
  group.name = 'HangingCardsGroup';

  const hitProxies: THREE.Mesh[] = [];
  const entries = new Map<string, CardNodeEntry>();

  const textureLoader = new THREE.TextureLoader();
  const glowTex = createGlowSpriteTexture();

  // Shared geometries across all 6 photo stars
  const ribbonGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.22, 8);
  const starBodyGeo = createStarOrnamentGeometry(0.27, 0.145, 0.032);
  const photoCircleGeo = new THREE.CircleGeometry(0.118, 32);
  const photoBezelGeo = new THREE.TorusGeometry(0.121, 0.011, 10, 32);
  const bandArcAngle = (Math.PI * 2) / 5 - 0.12;
  const bandSegmentGeo = new THREE.TorusGeometry(0.235, 0.011, 8, 14, bandArcAngle);
  const openedBadgeGeo = new THREE.SphereGeometry(0.024, 10, 10);
  const hitProxyGeo = new THREE.SphereGeometry(0.36, 12, 10);

  const goldBezelMat = new THREE.MeshStandardMaterial({
    color: '#F3C677',
    roughness: 0.22,
    metalness: 0.78,
  });
  const hitProxyMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });

  cards.forEach((card, index) => {
    const palette = STAR_PALETTES[index % STAR_PALETTES.length];

    const pivotGroup = new THREE.Group();
    pivotGroup.name = `OrnamentCardNode_${card.id}`;
    pivotGroup.position.set(...card.position3D);
    pivotGroup.rotation.y = card.rotationY;

    const swayGroup = new THREE.Group();
    swayGroup.position.set(0, 0.3, 0);
    pivotGroup.add(swayGroup);

    // Ribbon in star's primary sparkling color
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: palette.primary,
      emissive: new THREE.Color(palette.primary),
      emissiveIntensity: 0.25,
      roughness: 0.35,
      metalness: 0.45,
    });
    const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbon.position.set(0, -0.1, 0);
    swayGroup.add(ribbon);

    // Visual star group
    const visualGroup = new THREE.Group();
    visualGroup.position.set(0, -0.3, 0);
    swayGroup.add(visualGroup);

    // 1. 3D Star Ornament Body with distinct sparkling color
    const starBodyMat = new THREE.MeshStandardMaterial({
      color: palette.primary,
      emissive: new THREE.Color(palette.primary),
      emissiveIntensity: 0.38,
      roughness: 0.22,
      metalness: 0.58,
    });
    const starMesh = new THREE.Mesh(starBodyGeo, starBodyMat);
    starMesh.castShadow = true;
    visualGroup.add(starMesh);

    // 2. Multi-segment color bands encircling the star
    const bandRingGroup = new THREE.Group();
    const bandSegments: BandSegmentEntry[] = [];
    const segmentStep = (Math.PI * 2) / 5;

    for (let s = 0; s < 5; s++) {
      const segColor = palette.bands[s];
      const segMat = new THREE.MeshStandardMaterial({
        color: segColor,
        emissive: new THREE.Color(segColor),
        emissiveIntensity: 0.65,
        roughness: 0.2,
        metalness: 0.5,
      });
      const segMesh = new THREE.Mesh(bandSegmentGeo, segMat);
      segMesh.rotation.z = s * segmentStep;
      bandRingGroup.add(segMesh);

      bandSegments.push({
        mat: segMat,
        baseColor: new THREE.Color(segColor),
        phaseOffset: s * 1.25 + index * 0.9,
      });
    }
    visualGroup.add(bandRingGroup);

    // 3. Center Photo Medallion + Gold Bezel (front & back bezel)
    const fallbackTex = createFallbackStarPhotoTexture(card.badgeLabel, palette.primary);
    const photoMat = new THREE.MeshBasicMaterial({
      map: fallbackTex,
      toneMapped: false,
    });

    const texUrl = card.media.textureSrc ?? card.media.src;
    if (texUrl) {
      textureLoader.load(
        texUrl,
        (loadedTex) => {
          // Crop the portrait to a square before mapping it to the round bezel.
          const { width, height } = loadedTex.image;
          const [x, y] = (card.media.focalPoint ?? '50% 32%').split(' ').map(parseFloat);
          loadedTex.repeat.set(Math.min(1, height / width), Math.min(1, width / height));
          loadedTex.offset.set((1 - loadedTex.repeat.x) * x / 100, (1 - loadedTex.repeat.y) * (1 - y / 100));
          loadedTex.colorSpace = THREE.SRGBColorSpace;
          loadedTex.needsUpdate = true;
          photoMat.map = loadedTex;
          photoMat.needsUpdate = true;
          fallbackTex.dispose();
        },
        undefined,
        () => {
          // Keep fallback texture on error
        }
      );
    }

    const frontPhoto = new THREE.Mesh(photoCircleGeo, photoMat);
    frontPhoto.position.set(0, -0.005, 0.032);
    visualGroup.add(frontPhoto);

    const frontBezel = new THREE.Mesh(photoBezelGeo, goldBezelMat);
    frontBezel.position.set(0, -0.005, 0.031);
    visualGroup.add(frontBezel);

    // Back medallion so orbiting behind the tree looks finished
    const backPhoto = new THREE.Mesh(photoCircleGeo, photoMat);
    backPhoto.rotation.y = Math.PI;
    backPhoto.position.set(0, -0.005, -0.032);
    visualGroup.add(backPhoto);

    const backBezel = new THREE.Mesh(photoBezelGeo, goldBezelMat);
    backBezel.position.set(0, -0.005, -0.031);
    visualGroup.add(backBezel);

    // 4. Distinct-colored Sparkling Halo Sprite
    const glowMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: palette.primary,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glowSprite = new THREE.Sprite(glowMat);
    glowSprite.position.set(0, 0, -0.02);
    glowSprite.scale.set(0.82, 0.82, 1);
    visualGroup.add(glowSprite);

    // 5. Opened indicator gem
    const openedBadgeMat = new THREE.MeshStandardMaterial({
      color: '#FFFBEB',
      emissive: new THREE.Color('#F3C677'),
      emissiveIntensity: 0.95,
      roughness: 0.2,
    });
    const openedBadge = new THREE.Mesh(openedBadgeGeo, openedBadgeMat);
    openedBadge.position.set(0.14, 0.14, 0.035);
    openedBadge.visible = false;
    visualGroup.add(openedBadge);

    // 6. Invisible HitProxySphere (generous mobile tap target)
    const hitProxy = new THREE.Mesh(hitProxyGeo, hitProxyMat);
    hitProxy.userData = { cardId: card.id };
    visualGroup.add(hitProxy);
    hitProxies.push(hitProxy);

    group.add(pivotGroup);
    entries.set(card.id, {
      card,
      pivotGroup,
      swayGroup,
      visualGroup,
      starBodyMat,
      bandRingGroup,
      bandSegments,
      glowSprite,
      glowMat,
      openedBadge,
      hitProxy,
      phase: index * 1.15,
      currentScale: 1,
    });
  });

  const getCardFocusVectors = (cardId: string) => {
    const entry = entries.get(cardId);
    if (!entry) return null;

    entry.pivotGroup.updateWorldMatrix(true, false);
    const position = new THREE.Vector3();
    entry.visualGroup.getWorldPosition(position);

    const normal = new THREE.Vector3(0, 0, 1);
    const worldQuat = new THREE.Quaternion();
    entry.pivotGroup.getWorldQuaternion(worldQuat);
    normal.applyQuaternion(worldQuat).normalize();

    return { position, normal };
  };

  const update = (
    elapsed: number,
    hoveredCardId: string | null,
    openedIds: ReadonlySet<string>,
    reducedMotion: boolean
  ) => {
    for (const entry of entries.values()) {
      const isOpened = openedIds.has(entry.card.id);
      const isHovered = hoveredCardId === entry.card.id;

      // Gentle sway around ribbon attachment
      if (!reducedMotion) {
        entry.swayGroup.rotation.z = Math.sin(elapsed * 1.15 + entry.phase) * 0.042;
        entry.swayGroup.rotation.x = Math.cos(elapsed * 0.85 + entry.phase) * 0.02;
        entry.bandRingGroup.rotation.z = elapsed * 0.45 + entry.phase;
      } else {
        entry.swayGroup.rotation.z = 0;
        entry.swayGroup.rotation.x = 0;
      }

      // Hover scale feedback
      const targetScale = isHovered ? 1.14 : 1.0;
      entry.currentScale = reducedMotion
        ? targetScale
        : THREE.MathUtils.lerp(entry.currentScale, targetScale, 0.16);
      entry.visualGroup.scale.setScalar(entry.currentScale);

      // Multi-segment color band sparkle
      for (const seg of entry.bandSegments) {
        if (reducedMotion) {
          seg.mat.emissiveIntensity = isOpened ? 0.45 : 0.75;
        } else {
          const shimmer = 0.5 + 0.5 * Math.sin(elapsed * 3.1 + seg.phaseOffset);
          seg.mat.emissiveIntensity = (isOpened ? 0.35 : 0.55) + shimmer * (isOpened ? 0.35 : 0.65);
        }
      }

      // Star body & halo pulse
      entry.openedBadge.visible = isOpened;
      if (isOpened) {
        entry.starBodyMat.emissiveIntensity = isHovered ? 0.55 : 0.3;
        entry.glowMat.opacity = isHovered ? 0.52 : 0.28;
        entry.glowSprite.scale.set(0.7, 0.7, 1);
      } else if (reducedMotion) {
        entry.starBodyMat.emissiveIntensity = 0.45;
        entry.glowMat.opacity = 0.72;
        entry.glowSprite.scale.set(0.82, 0.82, 1);
      } else {
        const pulse = 0.5 + 0.5 * Math.sin(elapsed * 2.4 + entry.phase);
        entry.starBodyMat.emissiveIntensity = 0.36 + pulse * 0.32;
        entry.glowMat.opacity = 0.5 + pulse * 0.4;
        const s = 0.78 + pulse * 0.12;
        entry.glowSprite.scale.set(s, s, 1);
      }
    }
  };

  return {
    group,
    hitProxies,
    getCardFocusVectors,
    update,
  };
}
