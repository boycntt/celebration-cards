import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { HangingCardItem, KimNganTreeConfig } from '../data/kimNgan2412';
import { buildChristmasTree, type ChristmasTreeHandle } from './buildChristmasTree';
import { buildHangingCards, type HangingCardsHandle } from './buildHangingCards';
import { createSnowSystem } from './createSnowSystem';
import { CameraRig } from './CameraRig';

export interface TreeSceneCanvasProps {
  cards: HangingCardItem[];
  openedCardIds: string[];
  activeCardId: string | null;
  climaxActive: boolean;
  reducedMotion: boolean;
  resetSignal?: number;
  theme?: Partial<KimNganTreeConfig['theme']>;
  onSelectCard: (cardId: string) => void;
  onCardFocused?: (cardId: string) => void;
  onSelectStar: () => void;
  onHoverCard?: (cardId: string | null) => void;
  onWebGLFallback: (reason?: string) => void;
  className?: string;
}

function disposeMaterial(mat: THREE.Material): void {
  const rec = mat as unknown as Record<string, unknown>;
  const textureKeys = ['map', 'emissiveMap', 'alphaMap', 'roughnessMap', 'metalnessMap', 'normalMap'];
  for (const key of textureKeys) {
    const val = rec[key];
    if (val instanceof THREE.Texture) {
      val.dispose();
    }
  }
  mat.dispose();
}

function disposeSceneResources(scene: THREE.Scene): void {
  scene.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Sprite) {
      if (obj instanceof THREE.InstancedMesh) obj.dispose();
      if (obj.geometry) {
        obj.geometry.dispose();
      }
      if (Array.isArray(obj.material)) {
        obj.material.forEach(disposeMaterial);
      } else if (obj.material) {
        disposeMaterial(obj.material);
      }
    }
  });
}

export const TreeSceneCanvas: React.FC<TreeSceneCanvasProps> = ({
  cards,
  openedCardIds,
  activeCardId,
  climaxActive,
  reducedMotion,
  resetSignal = 0,
  theme,
  onSelectCard,
  onCardFocused,
  onSelectStar,
  onHoverCard,
  onWebGLFallback,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Refs for latest props inside animation loop & event handlers without re-creating scene
  const openedSetRef = useRef<Set<string>>(new Set(openedCardIds));
  const reducedMotionRef = useRef(reducedMotion);
  const climaxActiveRef = useRef(climaxActive);
  const callbacksRef = useRef({
    onSelectCard,
    onCardFocused,
    onSelectStar,
    onHoverCard,
    onWebGLFallback,
  });

  openedSetRef.current = new Set(openedCardIds);
  reducedMotionRef.current = reducedMotion;
  climaxActiveRef.current = climaxActive;
  callbacksRef.current = {
    onSelectCard,
    onCardFocused,
    onSelectStar,
    onHoverCard,
    onWebGLFallback,
  };

  const rigRef = useRef<CameraRig | null>(null);
  const treeRef = useRef<ChristmasTreeHandle | null>(null);
  const cardsHandleRef = useRef<HangingCardsHandle | null>(null);
  const prevActiveCardRef = useRef<string | null>(null);
  const prevClimaxRef = useRef<boolean>(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (typeof window === 'undefined' || !window.WebGLRenderingContext) {
      callbacksRef.current.onWebGLFallback('WebGLRenderingContext unavailable');
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768 || /Mobi|Android/i.test(navigator.userAgent);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch (err) {
      callbacksRef.current.onWebGLFallback(
        err instanceof Error ? err.message : 'Failed to initialize WebGLRenderer'
      );
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.75 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.touchAction = 'none';
    container.appendChild(canvas);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      callbacksRef.current.onWebGLFallback('webglcontextlost');
    };
    canvas.addEventListener('webglcontextlost', handleContextLost, false);

    // Scene & Warm Midnight Fog
    const scene = new THREE.Scene();
    const skyColor = theme?.skyBackground ?? '#161424';
    scene.fog = new THREE.FogExp2(skyColor, 0.042);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 45);
    const fitTree = () => {
      camera.zoom = Math.min(1, camera.aspect / 0.74);
      camera.updateProjectionMatrix();
    };
    fitTree();

    // LightingRig
    const ambientLight = new THREE.AmbientLight('#fff2e6', 0.65);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight('#fff5eb', '#241d35', 0.42);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fde6bd', 1.25);
    keyLight.position.set(4, 7, 5);
    if (!isMobile) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 18;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#d8b4fe', 0.52);
    rimLight.position.set(-4.5, 4.2, -5.0);
    scene.add(rimLight);

    const coreLight = new THREE.PointLight(theme?.warmGoldColor ?? '#F3C677', 1.15, 7.5);
    coreLight.position.set(0, 2.0, 0.25);
    scene.add(coreLight);

    // Build Tree, Hanging Cards, Snow
    const treeHandle = buildChristmasTree({
      pineColor: theme?.pineColor,
      snowFlockedColor: theme?.snowFlockedColor,
      crimsonBowColor: theme?.crimsonBowColor,
      warmGoldColor: theme?.warmGoldColor,
      blushPinkColor: theme?.blushPinkColor,
      fairyLightsCount: theme?.fairyLightsCount,
    });
    scene.add(treeHandle.group);
    treeRef.current = treeHandle;

    const cardsHandle = buildHangingCards(cards);
    scene.add(cardsHandle.group);
    cardsHandleRef.current = cardsHandle;

    const snowHandle = createSnowSystem(isMobile);
    if (theme?.snowEnabled !== false) {
      scene.add(snowHandle.group);
    }

    const rig = new CameraRig(camera, canvas);
    rigRef.current = rig;

    // Pointer Interaction with <8px Tap Guard
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const interactableObjects: THREE.Object3D[] = [...cardsHandle.hitProxies, treeHandle.starHitMesh];

    let pointerDownPos: { x: number; y: number; id: number } | null = null;
    let hoveredCardId: string | null = null;

    const updateNdc = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY, id: e.pointerId };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      updateNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(interactableObjects, false);

      let nextHoveredCard: string | null = null;
      let hoveringStar = false;

      if (hits.length > 0) {
        const data = hits[0].object.userData as { cardId?: string; isStarTopper?: boolean };
        if (data.cardId) {
          nextHoveredCard = data.cardId;
        } else if (data.isStarTopper) {
          hoveringStar = true;
        }
      }

      canvas.style.cursor = nextHoveredCard || hoveringStar ? 'pointer' : 'grab';
      if (nextHoveredCard !== hoveredCardId) {
        hoveredCardId = nextHoveredCard;
        callbacksRef.current.onHoverCard?.(hoveredCardId);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!pointerDownPos || pointerDownPos.id !== e.pointerId) return;
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      pointerDownPos = null;

      // Tap guard: ignore drags >= 8px
      if (dist >= 8) return;

      updateNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(interactableObjects, false);
      if (hits.length === 0) return;

      const data = hits[0].object.userData as { cardId?: string; isStarTopper?: boolean };
      if (data.cardId) {
        callbacksRef.current.onSelectCard(data.cardId);
      } else if (data.isStarTopper) {
        callbacksRef.current.onSelectStar();
      }
    };

    const handlePointerCancel = (e: PointerEvent) => {
      if (pointerDownPos && pointerDownPos.id === e.pointerId) {
        pointerDownPos = null;
      }
    };

    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerup', handlePointerUp);
    canvas.addEventListener('pointercancel', handlePointerCancel);

    // ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, entry.contentRect.width);
      const h = Math.max(1, entry.contentRect.height);
      camera.aspect = w / h;
      fitTree();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation Loop (using performance.now() to avoid THREE.Clock deprecation)
    const startTimeMs = performance.now();
    let prevTimeMs = startTimeMs;
    let rafId = 0;
    let climaxFactor = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const nowMs = performance.now();
      const delta = (nowMs - prevTimeMs) / 1000;
      const elapsed = (nowMs - startTimeMs) / 1000;
      prevTimeMs = nowMs;
      const rm = reducedMotionRef.current;

      const targetClimax = climaxActiveRef.current ? 1 : 0;
      climaxFactor = rm
        ? targetClimax
        : THREE.MathUtils.lerp(climaxFactor, targetClimax, 0.08);

      treeHandle.update(elapsed, climaxFactor, rm);
      cardsHandle.update(elapsed, hoveredCardId, openedSetRef.current, rm);
      snowHandle.update(delta, elapsed, rm);
      rig.update(delta, rm);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerup', handlePointerUp);
      canvas.removeEventListener('pointercancel', handlePointerCancel);
      canvas.removeEventListener('webglcontextlost', handleContextLost);

      rig.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }

      rigRef.current = null;
      treeRef.current = null;
      cardsHandleRef.current = null;
    };
  }, [cards, theme]);

  // Sync activeCardId -> CameraRig focus / return
  useEffect(() => {
    const rig = rigRef.current;
    const cardsHandle = cardsHandleRef.current;
    if (!rig || !cardsHandle) return;

    const prevId = prevActiveCardRef.current;
    prevActiveCardRef.current = activeCardId;

    if (activeCardId) {
      const vecs = cardsHandle.getCardFocusVectors(activeCardId);
      if (vecs) {
        let cancelled = false;
        rig.focusCard(vecs.position, vecs.normal, reducedMotion, () => {
          if (!cancelled && !reducedMotion) callbacksRef.current.onCardFocused?.(activeCardId);
        });
        return () => {
          cancelled = true;
        };
      } else {
        callbacksRef.current.onCardFocused?.(activeCardId);
      }
    } else if (prevId && !climaxActive) {
      rig.returnToIdle(reducedMotion);
    }
  }, [activeCardId, climaxActive, reducedMotion]);

  // Sync climaxActive -> CameraRig focusStar / return
  useEffect(() => {
    const rig = rigRef.current;
    const tree = treeRef.current;
    if (!rig || !tree) return;

    const prevClimax = prevClimaxRef.current;
    prevClimaxRef.current = climaxActive;

    if (climaxActive) {
      rig.focusStar(tree.starTopPosition, reducedMotion);
    } else if (prevClimax && !activeCardId) {
      rig.returnToIdle(reducedMotion);
    }
  }, [climaxActive, activeCardId, reducedMotion]);

  // Sync resetSignal -> CameraRig.resetView
  useEffect(() => {
    if (resetSignal > 0 && rigRef.current) {
      rigRef.current.resetView(reducedMotion);
    }
  }, [resetSignal, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full select-none ${className}`}
      style={{
        touchAction: 'none',
        background: 'radial-gradient(ellipse at 50% 78%, #674056 0%, #302943 34%, #11192f 68%, #060d1e)',
      }}
      aria-label="Cây thông Noel 3D phủ tuyết của Phan Kim Ngân"
    />
  );
};
