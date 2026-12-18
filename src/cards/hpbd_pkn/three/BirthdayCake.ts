import * as T from 'three';
import { reduced } from '../config';
type State = { current: { step: number; wiggle: number } };
export function mount(
  host: HTMLElement,
  state: State,
  cherry: () => void,
  fallback: () => void,
) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(1.5, devicePixelRatio));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(34, 1, 0.1, 40);
  const root = new T.Group();
  scene.add(root);
  const mats = new Map<string, T.MeshStandardMaterial>();
  const cream = '#fff0df',
    pink = '#ff96ac';
  const sphere = new T.SphereGeometry(1, 18, 12);
  function mesh(
    geometry: T.BufferGeometry,
    color: string,
    x: number,
    y: number,
    z: number,
  ) {
    if (!mats.has(color))
      mats.set(
        color,
        new T.MeshStandardMaterial({
          color,
          roughness: color === '#bd002a' ? 0.2 : 0.58,
        }),
      );
    const obj = new T.Mesh(geometry, mats.get(color)!);
    obj.position.set(x, y, z);
    obj.castShadow = true;
    obj.receiveShadow = true;
    root.add(obj);
    return obj;
  }
  function ball(color: string, x: number, y: number, z: number, r: number) {
    const o = mesh(sphere, color, x, y, z);
    o.scale.setScalar(r);
    return o;
  }
  function disk(r: number, y: number, h: number, color: string) {
    return mesh(new T.CylinderGeometry(r, r, h, 72), color, 0, y, 0);
  }
  disk(2.02, -1.39, 0.12, '#e4b277');
  disk(1.95, -1.3, 0.08, cream);
  const cherries: T.Mesh[] = [];
  for (const [r, y, count] of [
    [1.67, -0.8, 38],
    [1.18, 0.08, 28],
  ]) {
    disk(r, y, 0.92, r > 1.5 ? pink : cream);
    disk(r + 0.012, y + 0.41, 0.11, cream);
    for (let j = 0; j < count; j++) {
      const angle = (j / count) * Math.PI * 2,
        x = Math.cos(angle),
        z = Math.sin(angle);
      const tuft = ball(cream, x * (r - 0.08), y + 0.48, z * (r - 0.08), 0.158);
      tuft.scale.y = 0.19;
      tuft.rotation.z = 0.35;
      ball('#fff2b9', x * (r + 0.015), y - 0.29, z * (r + 0.015), 0.057);
      if (j % 4 === 0) {
        const berry = ball(
          '#bd002a',
          x * (r - 0.1),
          y + 0.68,
          z * (r - 0.1),
          0.154,
        );
        cherries.push(berry);
        const stem = mesh(
          new T.CylinderGeometry(0.009, 0.016, 0.19),
          '#703622',
          berry.position.x,
          y + 0.89,
          berry.position.z,
        );
        stem.rotation.z = 0.38;
      }
    }
  }
  disk(0.103, 1.07, 1.12, cream);
  const helix = Array.from(
    { length: 128 },
    (_, i) =>
      new T.Vector3(
        0.098 * Math.cos(i * 0.28),
        0.55 + i / 120,
        0.098 * Math.sin(i * 0.28),
      ),
  );
  mesh(
    new T.TubeGeometry(new T.CatmullRomCurve3(helix), 128, 0.018, 7, false),
    '#ef4f72',
    0,
    0,
    0,
  );
  disk(0.015, 1.67, 0.12, '#492421');
  const flame = new T.Mesh(
    new T.LatheGeometry(
      [
        [0, 0],
        [0.085, 0.03],
        [0.116, 0.14],
        [0.08, 0.24],
        [0, 0.43],
      ].map(([x, y]) => new T.Vector2(x, y)),
      22,
    ),
    new T.MeshBasicMaterial({ color: '#fff4a1' }),
  );
  flame.position.y = 1.71;
  root.add(flame);
  const light = new T.PointLight('#ffab4d', 6, 5);
  light.position.set(0, 1.95, 0.1);
  const sun = new T.DirectionalLight('#ffe5dc', 2.2);
  sun.position.set(-3, 6, 4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(light, sun, new T.HemisphereLight('#fff0ee', '#f5a3ad', 1.75));
  const label = document.createElement('canvas');
  label.width = 768;
  label.height = 174;
  const pen = label.getContext('2d')!;
  pen.fillStyle = '#592529';
  pen.beginPath();
  pen.roundRect(0, 0, 768, 174, 68);
  pen.fill();
  pen.fillStyle = '#ffe5bb';
  pen.textAlign = 'center';
  pen.font = 'italic 74px Georgia';
  pen.fillText('Happy Birthday Ngân', 384, 110, 710);
  const map = new T.CanvasTexture(label);
  map.colorSpace = T.SRGBColorSpace;
  const plaque = new T.Mesh(
    new T.PlaneGeometry(2.2, 0.5),
    new T.MeshBasicMaterial({ map, transparent: true }),
  );
  plaque.position.set(0, -0.72, 1.71);
  root.add(plaque);
  const canvas = renderer.domElement;
  host.append(canvas);
  const resize = new ResizeObserver(() =>
    renderer.setSize(host.clientWidth, host.clientWidth, false),
  );
  resize.observe(host);
  let selected: T.Mesh | undefined,
    hitAt = 0;
  function hit(e: PointerEvent) {
    const b = canvas.getBoundingClientRect(),
      ray = new T.Raycaster();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - b.left) / b.width) * 2 - 1,
        1 - ((e.clientY - b.top) / b.height) * 2,
      ),
      camera,
    );
    const berry = ray.intersectObjects(cherries)[0]?.object;
    if (berry instanceof T.Mesh) {
      selected?.scale.setScalar(0.154);
      selected = berry;
      hitAt = performance.now();
      cherry();
    }
  }
  canvas.addEventListener('pointerdown', hit);
  let zoom = 0,
    last = performance.now(),
    slow = 0,
    disposed = false;
  function cleanup() {
    if (disposed) return;
    disposed = true;
    renderer.setAnimationLoop(null);
    resize.disconnect();
    canvas.removeEventListener('pointerdown', hit);
    canvas.removeEventListener('webglcontextlost', fail);
    canvas.remove();
    map.dispose();
    root.traverse((o) => {
      if (o instanceof T.Mesh) o.geometry.dispose();
    });
    mats.forEach((m) => m.dispose());
    plaque.material.dispose();
    flame.material.dispose();
    sun.shadow.dispose();
    renderer.dispose();
  }
  function fail() {
    cleanup();
    fallback();
  }
  canvas.addEventListener('webglcontextlost', fail);
  renderer.setAnimationLoop((t) => {
    if (document.hidden) {
      last = t;
      return;
    }
    slow = t - last > 45 ? slow + 1 : 0;
    if (slow > 28) {
      fail();
      return;
    }
    const step = state.current.step,
      still = reduced(),
      dt = Math.min(80, t - last);
    last = t;
    const k = still ? 1 : 1 - Math.exp(-dt / 210);
    zoom += ((step === 1 || step === 2 ? 1 : 0) - zoom) * k;
    camera.position.set(0, 3.1, 8 - zoom * 2.4);
    camera.position.x = still ? 0 : 0.64 * Math.sin(t * 0.001);
    camera.lookAt(0, 0.15 + zoom * 0.78, 0);
    if (selected)
      selected.scale.y =
        0.154 +
        (still
          ? 0
          : 0.055 *
            Math.sin((t - hitAt) * 0.04) *
            Math.max(0, 1 - (t - hitAt) / 500));
    flame.scale.y +=
      ((step >= 2 ? 0 : 1 + (still ? 0 : 0.12 * Math.sin(t * 0.019))) -
        flame.scale.y) *
      Math.min(1, k * 3);
    flame.visible = flame.scale.y > 0.04;
    light.intensity = flame.scale.y * 6;
    renderer.render(scene, camera);
  });
  return cleanup;
}
