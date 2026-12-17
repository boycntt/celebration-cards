import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type CameraRigState =
  | 'IDLE_ORBIT'
  | 'FOCUSING_CARD'
  | 'CARD_OPEN'
  | 'RETURNING'
  | 'STAR_CLIMAX';

const DEFAULT_CAMERA_POS = new THREE.Vector3(0, 2.25, 6.9);
const DEFAULT_TARGET = new THREE.Vector3(0, 1.85, 0);
const TRANSITION_DURATION = 0.65; // 650ms cubic-out
const CARD_ORBIT_DURATION = 1.18;
const IDLE_AUTOROTATE_DELAY = 3.5; // 3.5s

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export class CameraRig {
  public state: CameraRigState = 'IDLE_ORBIT';
  public readonly controls: OrbitControls;

  private readonly camera: THREE.PerspectiveCamera;
  private savedCameraPos = DEFAULT_CAMERA_POS.clone();
  private savedTarget = DEFAULT_TARGET.clone();

  private startPos = new THREE.Vector3();
  private endPos = new THREE.Vector3();
  private startTarget = new THREE.Vector3();
  private endTarget = new THREE.Vector3();

  private animElapsed = 0;
  private animStartMs = 0;
  private animDuration = TRANSITION_DURATION;
  private orbitBetweenCards = false;
  private lastInteractionTime = 0;
  private onTransitionComplete?: () => void;

  private readonly handleControlStart = () => {
    this.lastInteractionTime = performance.now() / 1000;
    this.controls.autoRotate = false;
  };

  constructor(camera: THREE.PerspectiveCamera, domElement: HTMLElement) {
    this.camera = camera;
    this.camera.position.copy(DEFAULT_CAMERA_POS);

    this.controls = new OrbitControls(camera, domElement);
    this.controls.target.copy(DEFAULT_TARGET);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.enablePan = false;
    this.controls.minPolarAngle = 0.35;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.05;
    this.controls.minDistance = 4.5;
    this.controls.maxDistance = 11.5;
    this.controls.autoRotateSpeed = 0.45;
    this.controls.autoRotate = false;

    this.lastInteractionTime = performance.now() / 1000;
    this.controls.addEventListener('start', this.handleControlStart);
    this.controls.update();
  }

  public focusCard(
    cardPos: THREE.Vector3,
    cardNormal: THREE.Vector3,
    reducedMotion: boolean,
    onArrived?: () => void
  ): void {
    if (this.state === 'IDLE_ORBIT' || this.state === 'RETURNING') {
      this.savedCameraPos.copy(this.camera.position);
      this.savedTarget.copy(this.controls.target);
    }

    const focusPos = cardPos.clone().addScaledVector(cardNormal, 2.2);
    focusPos.y = Math.max(focusPos.y, 0.75);

    const changingCard = this.state === 'CARD_OPEN';
    this.beginTransition('FOCUSING_CARD', focusPos, cardPos, reducedMotion, () => {
      this.state = 'CARD_OPEN';
      onArrived?.();
    }, changingCard);
  }

  public focusStar(starPos: THREE.Vector3, reducedMotion: boolean): void {
    if (this.state === 'IDLE_ORBIT' || this.state === 'RETURNING') {
      this.savedCameraPos.copy(this.camera.position);
      this.savedTarget.copy(this.controls.target);
    }

    const focusPos = new THREE.Vector3(0, starPos.y + 0.35, 3.15);
    const lookTarget = new THREE.Vector3(0, starPos.y - 0.35, 0);

    this.beginTransition('STAR_CLIMAX', focusPos, lookTarget, reducedMotion);
  }

  public returnToIdle(reducedMotion: boolean): void {
    if (this.state === 'IDLE_ORBIT') return;

    this.beginTransition(
      'RETURNING',
      this.savedCameraPos,
      this.savedTarget,
      reducedMotion,
      () => {
        this.state = 'IDLE_ORBIT';
        this.controls.enabled = true;
        this.lastInteractionTime = performance.now() / 1000;
      }
    );
  }

  public resetView(reducedMotion: boolean): void {
    this.savedCameraPos.copy(DEFAULT_CAMERA_POS);
    this.savedTarget.copy(DEFAULT_TARGET);

    this.beginTransition(
      'RETURNING',
      DEFAULT_CAMERA_POS,
      DEFAULT_TARGET,
      reducedMotion,
      () => {
        this.state = 'IDLE_ORBIT';
        this.controls.enabled = true;
        this.lastInteractionTime = performance.now() / 1000;
      }
    );
  }

  private beginTransition(
    nextState: CameraRigState,
    targetCamPos: THREE.Vector3,
    targetLookAt: THREE.Vector3,
    reducedMotion: boolean,
    onDone?: () => void,
    orbitBetweenCards = false
  ): void {
    this.state = nextState;
    this.controls.enabled = false;
    this.controls.autoRotate = false;

    if (reducedMotion) {
      this.camera.position.copy(targetCamPos);
      this.controls.target.copy(targetLookAt);
      this.camera.lookAt(this.controls.target);
      this.onTransitionComplete = undefined;
      onDone?.();
      return;
    }

    this.startPos.copy(this.camera.position);
    this.endPos.copy(targetCamPos);
    this.startTarget.copy(this.controls.target);
    this.endTarget.copy(targetLookAt);
    this.animElapsed = 0;
    this.animStartMs = performance.now();
    this.orbitBetweenCards = orbitBetweenCards;
    this.animDuration = orbitBetweenCards ? CARD_ORBIT_DURATION : TRANSITION_DURATION;
    this.onTransitionComplete = onDone;
  }

  // Pull back to reveal the tree, travel around its vertical axis, then approach
  // the new portrait. A straight line between opposite cards crosses the trunk.
  private updateCardOrbit(t: number): void {
    const start = Math.atan2(this.startPos.x, this.startPos.z);
    const end = Math.atan2(this.endPos.x, this.endPos.z);
    const arc = Math.atan2(Math.sin(end - start), Math.cos(end - start));
    const turn = THREE.MathUtils.smootherstep(t, 0.09, 0.91);
    const angle = start + arc * turn;
    const reveal = THREE.MathUtils.smoothstep(Math.min(t, 1 - t), 0, 0.39);
    const distance = THREE.MathUtils.lerp(
      Math.hypot(this.startPos.x, this.startPos.z),
      Math.hypot(this.endPos.x, this.endPos.z),
      turn
    );
    const radius = THREE.MathUtils.lerp(distance, DEFAULT_CAMERA_POS.z, reveal);
    this.camera.position.set(
      Math.sin(angle) * radius,
      THREE.MathUtils.lerp(THREE.MathUtils.lerp(this.startPos.y, this.endPos.y, turn), DEFAULT_CAMERA_POS.y, reveal),
      Math.cos(angle) * radius
    );
    this.controls.target.lerpVectors(this.startTarget, this.endTarget, turn).lerp(DEFAULT_TARGET, reveal);
  }

  public update(delta: number, reducedMotion: boolean): void {
    if (
      this.state === 'FOCUSING_CARD' ||
      this.state === 'RETURNING' ||
      (this.state === 'STAR_CLIMAX' && this.animElapsed < this.animDuration)
    ) {
      this.animElapsed += Math.min(Math.max(delta, 0), 0.05);
      const wallElapsed = (performance.now() - this.animStartMs) / 1000;
      const effectiveElapsed = Math.max(this.animElapsed, wallElapsed);
      const rawT = reducedMotion ? 1 : Math.min(effectiveElapsed / this.animDuration, 1);
      if (this.orbitBetweenCards && rawT < 1) {
        this.updateCardOrbit(rawT);
      } else {
        const eased = easeOutCubic(rawT);
        this.camera.position.lerpVectors(this.startPos, this.endPos, eased);
        this.controls.target.lerpVectors(this.startTarget, this.endTarget, eased);
      }
      this.camera.lookAt(this.controls.target);

      if (rawT >= 1) {
        const cb = this.onTransitionComplete;
        this.onTransitionComplete = undefined;
        cb?.();
      }
      return;
    }

    if (this.state === 'IDLE_ORBIT') {
      const now = performance.now() / 1000;
      const idleSeconds = now - this.lastInteractionTime;
      this.controls.autoRotate = !reducedMotion && idleSeconds >= IDLE_AUTOROTATE_DELAY;
      this.controls.update();
    } else {
      this.camera.lookAt(this.controls.target);
    }
  }

  public dispose(): void {
    this.controls.removeEventListener('start', this.handleControlStart);
    this.controls.dispose();
  }
}
