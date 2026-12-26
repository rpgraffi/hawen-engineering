import {
  AmbientLight, ColorManagement, ConeGeometry, DirectionalLight, Group, LinearSRGBColorSpace, Mesh,
  MeshPhongMaterial, PerspectiveCamera, Scene, SphereGeometry, TextureLoader, WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const places = {
  China: [35.9, 104.2],
  France: [46.6, 2.5],
  Germany: [51.2, 10.4],
  Sweden: [59.3, 15.2],
  Liechtenstein: [47.2, 9.5],
  Poland: [52.1, 19.4],
};

const pinMaterial = () => new MeshPhongMaterial({ color: 5942483 });

function pin(lat: number, lon: number) {
  const group = new Group();
  const cone = new Mesh(new ConeGeometry(0.005, 0.05, 8, 1, true), pinMaterial());
  cone.position.y = 0.025;
  cone.rotation.x = Math.PI;
  const head = new Mesh(new SphereGeometry(0.02, 16, 8), pinMaterial());
  head.position.y = 0.0675;
  group.add(cone, head);
  const phi = (lat * Math.PI) / 180;
  const theta = (-lon * Math.PI) / 180;
  group.position.set(Math.cos(phi) * Math.cos(theta), Math.sin(phi), Math.cos(phi) * Math.sin(theta));
  group.rotation.set(0, -theta, phi - Math.PI / 2);
  return group;
}

export function start(box: HTMLElement) {
  ColorManagement.enabled = false;
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    box.closest('section')?.classList.add('no-globe');
    return;
  }
  renderer.outputColorSpace = LinearSRGBColorSpace;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  box.append(renderer.domElement);

  const scene = new Scene();
  const sun = new DirectionalLight(0xffffff, 0.5 * Math.PI);
  sun.position.set(5, 2, 5);
  scene.add(new AmbientLight(0xffffff, 0.5 * Math.PI), sun);
  const map = new TextureLoader().load(box.dataset.map!);
  scene.add(new Mesh(new SphereGeometry(1, 64, 48), new MeshPhongMaterial({ map })));
  for (const [lat, lon] of Object.values(places)) scene.add(pin(lat, lon));

  const camera = new PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(2.7, 1.9, -0.67);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.enableRotate = matchMedia('(pointer: fine)').matches;
  controls.autoRotate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  controls.autoRotateSpeed = -1;
  if (!controls.enableRotate) renderer.domElement.style.touchAction = 'auto';

  new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = box;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }).observe(box);

  new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? () => {
      controls.update();
      renderer.render(scene, camera);
    } : null);
  }).observe(box);
}
