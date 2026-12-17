/* Tool cubes for "The Creative Universe", rendered in real 3D with three.js:
   rounded glossy blocks lit by the red ring behind the figure, a warm key light and soft reflections.
   Layout comes from the .tile elements in index.html (--x, --y as % of the 16:9 set, --s size, --rx/--ry/--rz angles),
   so the HTML list stays the source of truth (and what screen readers read).
   If WebGL is missing, on phones, or with reduced motion, nothing here runs and the CSS cubes / grid are used. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const section = document.getElementById('universe');
const cam = section && section.querySelector('.cam');
const flat = matchMedia('(max-width: 860px)');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function webglOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

if (cam && webglOK()) start();

async function start() {
  if (document.fonts) await document.fonts.ready;
  const canvas = document.createElement('canvas');
  canvas.className = 'cubes-gl';
  canvas.setAttribute('aria-hidden', 'true');
  cam.insertBefore(canvas, cam.querySelector('.ribbon'));

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  // world units: the set is 16 x 9, centred on the origin; the camera frames it exactly at z = 0
  const FOV = 30, W = 16, H = 9, DIST = (H / 2) / Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, W / H, 0.1, 100);
  camera.position.set(0, 0, DIST);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.5;

  scene.add(new THREE.AmbientLight(0xffe6d8, 0.06));
  const key = new THREE.DirectionalLight(0xfff0e6, 1.1); key.position.set(-5, 8, 10); scene.add(key);
  const ring = new THREE.PointLight(0xff2a18, 9, 14, 2); ring.position.set(0, 0.6, -0.5); scene.add(ring);       // the red halo
  const rim = new THREE.PointLight(0xff6a30, 5, 12, 2); rim.position.set(0, -5, 1.5); scene.add(rim);           // warm floor bounce
  const back = new THREE.DirectionalLight(0xff4a28, 0.7); back.position.set(0, 1, -8); scene.add(back);

  const bodyMat = new THREE.MeshPhysicalMaterial({ color: 0x16100f, roughness: 0.38, metalness: 0.2, clearcoat: 0.8, clearcoatRoughness: 0.25 });
  const geoCache = new Map();
  const boxGeo = (k) => { if (!geoCache.has(k)) geoCache.set(k, new RoundedBoxGeometry(1, 1, 1, 5, k)); return geoCache.get(k); };

  const css = (el, n, d = 0) => { const v = parseFloat(el.style.getPropertyValue('--' + n)); return Number.isFinite(v) ? v : d; };
  const cubes = [];
  const add = (el, i) => {
    const x = css(el, 'x'), y = css(el, 'y'), s = css(el, 's', 3), d = css(el, 'd', 3);
    const size = (s / 100) * W;
    const g = new THREE.Group();
    const body = new THREE.Mesh(boxGeo(0.14), bodyMat);
    g.add(body);
    const face = el.querySelector('.f');
    const logo = face && face.querySelector('.lg');
    if (logo) {
      // the logo goes on all six faces, so a cube shows its tool whichever way it has turned
      const tex = faceTexture(logo, face.querySelector(':scope > span'), renderer);
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false });
      const geo = new THREE.PlaneGeometry(0.86, 0.86);
      const Q = Math.PI / 2, o = 0.501;
      [[0, 0, o, 0, 0], [0, 0, -o, 0, Math.PI], [o, 0, 0, 0, Q], [-o, 0, 0, 0, -Q], [0, o, 0, -Q, 0], [0, -o, 0, Q, 0]]
        .forEach(([px, py, pz, rx, ry]) => {
          const plane = new THREE.Mesh(geo, mat);
          plane.position.set(px, py, pz);
          plane.rotation.set(rx, ry, 0);
          g.add(plane);
        });
    }
    g.scale.setScalar(size);
    const base = new THREE.Vector3((x / 100 - 0.5) * W, -(y / 100 - 0.5) * H, 0);
    g.position.copy(base);
    const rx = THREE.MathUtils.degToRad(css(el, 'rx') * 0.9), ry = THREE.MathUtils.degToRad(css(el, 'ry') * 0.9), rz = THREE.MathUtils.degToRad(css(el, 'rz'));
    g.rotation.set(-rx, ry, -rz);
    scene.add(g);
    cubes.push({ g, base, rx: -rx, ry, rz: -rz, d, x, fly: el.classList.contains('flyby'), phase: i * 1.7 });
  };
  section.querySelectorAll('.tiles .tile, .debris .tile, .flyby').forEach(add);
  section.classList.add('gl');

  const fit = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    renderer.setSize(r.width, r.height, false);
  };
  new ResizeObserver(fit).observe(canvas); fit();

  let visible = false, mx = 0, my = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }).observe(section);
  addEventListener('pointermove', (e) => { mx = (e.clientX / innerWidth) * 2 - 1; my = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });

  const clock = new THREE.Clock();
  let running = false, smx = 0, smy = 0;
  function loop() {
    if (running) return; running = true;
    const tick = () => {
      if (!visible || flat.matches) { running = false; return; }
      const t = reduce ? 0 : clock.getElapsedTime();
      const p = parseFloat(section.style.getPropertyValue('--p')) || 0;
      smx += (mx - smx) * 0.06; smy += (my - smy) * 0.06;
      for (const c of cubes) {
        if (c.fly) {                                   // one cube flies past the camera
          const f = THREE.MathUtils.clamp((p - 0.36) / 0.26, 0, 1);
          c.g.visible = f > 0.001 && f < 0.999;
          c.g.position.set(c.base.x - f * 5.5, c.base.y - f * 2.6, f * f * (DIST - 2));
          c.g.rotation.set(c.rx + f * 2.2, c.ry - f * 2.8, c.rz + f);
          continue;
        }
        const bob = Math.sin(t * 0.9 + c.phase) * 0.06;
        c.g.position.set(c.base.x + (c.x - 50) * p * c.d * 0.0012, c.base.y + bob + p * c.d * 0.07, 0);
        c.g.rotation.set(c.rx + smy * 0.12 + Math.sin(t * 0.5 + c.phase) * 0.05, c.ry + smx * 0.16 + t * 0.04 * (c.phase % 2 ? 1 : -1), c.rz);
      }
      ring.intensity = 9 + Math.sin(t * 1.4) * 1.2;
      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}

/* the front face: the tool's icon tile and its name, drawn once into a texture */
function faceTexture(logo, label, renderer) {
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N;
  const t = new THREE.CanvasTexture(c);
  const x = c.getContext('2d');
  const cs = getComputedStyle(logo);
  const cx = N / 2, iy = label ? 200 : N / 2, S = 232;
  const svg = logo.querySelector('svg');
  if (svg) {                                                  // vector icon tile (GitHub, Vercel, Blender, Spline)
    x.fillStyle = cs.backgroundColor; x.beginPath(); x.roundRect(cx - S / 2, iy - S / 2, S, S, S * 0.22); x.fill();
    const img = new Image(), k = S * 0.64;
    img.onload = () => { x.drawImage(img, cx - k / 2, iy - k / 2, k, k); t.needsUpdate = true; };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  } else if (logo.classList.contains('fg')) {                       // Figma: five shapes
    const u = S / 3.4, left = cx - u, top = iy - u * 1.5;
    const pill = (px, py, col, r) => { x.fillStyle = col; x.beginPath(); x.roundRect(px, py, u, u, r); x.fill(); };
    pill(left, top, '#F24E1E', [u / 2, 0, 0, u / 2]); pill(left + u, top, '#FF7262', [0, u / 2, u / 2, 0]);
    pill(left, top + u, '#A259FF', [u / 2, 0, 0, u / 2]);
    x.fillStyle = '#1ABCFE'; x.beginPath(); x.arc(left + u * 1.5, top + u * 1.5, u / 2, 0, Math.PI * 2); x.fill();
    pill(left, top + u * 2, '#0ACF83', [u / 2, 0, u / 2, u / 2]);
  } else {
    x.fillStyle = cs.backgroundColor; x.beginPath(); x.roundRect(cx - S / 2, iy - S / 2, S, S, S * 0.22); x.fill();
    x.fillStyle = cs.color; x.font = `600 ${S * 0.46}px Montserrat, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(logo.textContent.trim(), cx, iy + S * 0.03);
  }
  if (label) {
    const words = label.textContent.trim().split(' ');
    x.fillStyle = '#F6EFE7'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.font = `600 ${words.join(' ').length > 12 ? 50 : 60}px Montserrat, sans-serif`;
    const line = words.join(' ');
    if (x.measureText(line).width > N * 0.86 && words.length > 1) {
      const mid = Math.ceil(words.length / 2);
      x.fillText(words.slice(0, mid).join(' '), cx, 386); x.fillText(words.slice(mid).join(' '), cx, 444);
    } else x.fillText(line, cx, 404);
  }
  t.image = c; t.needsUpdate = true;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}
