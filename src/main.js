import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import modelUrl from './assets/wenyucheng-cabinet.glb?url';
import meta from './generated/cabinets.json';
import './style.css';

const $ = (sel, root = document) => root.querySelector(sel);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const pad2 = (n) => String(n).padStart(2, '0');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const CABINETS = meta.cabinets;
const cabMap = new Map(CABINETS.map((c, i) => [c.id, { ...c, index: i + 1 }]));
const viewMap = new Map(meta.views.map((v) => [v.id, v]));
const DESKTOP_QUERY = window.matchMedia('(min-width: 1180px)');

const dom = {
  app: $('#app'),
  canvas: $('#scene'),
  loader: $('#loader'),
  loaderBar: $('#loaderBar'),
  loaderStatus: $('#loaderStatus'),
  panel: $('#panel'),
  panelBackdrop: $('#panelBackdrop'),
  panelBtn: $('#panelBtn'),
  panelBtnText: $('#panelBtnText'),
  panelClose: $('#panelClose'),
  panelFoot: $('#panelFoot'),
  filters: $('#filters'),
  cabinetList: $('#cabinetList'),
  countBadge: $('#countBadge'),
  infoCard: $('#infoCard'),
  views: $('#views'),
  tooltip: $('#tooltip'),
  toast: $('#toast'),
  guide: $('#guide'),
  guideBtn: $('#guideBtn'),
  guideClose: $('#guideClose'),
  guideOk: $('#guideOk'),
  guideTitle: $('#guideTitle'),
  tourBtn: $('#tourBtn'),
  brandHome: $('#brandHome'),
};

const state = {
  view: 'overview',
  category: '全部',
  selected: null,
  hover: null,
  panelOpen: DESKTOP_QUERY.matches,
  autoRotate: false,
  loaded: false,
};

let renderer = null;
let scene = null;
let camera = null;
let controls = null;
let model = null;
const cabinetObjects = new Map();

// camera fly-to state
let fly = null;
let isPointerDown = false;
let downInfo = null;
let toastTimer = 0;
let loadingProgress = 6;

// --------------------------------------------------------------------------
// WebGL scene
// --------------------------------------------------------------------------
function createRenderer() {
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: dom.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    dom.loaderBar.style.background = '#b25b45';
    dom.loaderStatus.textContent = '当前浏览器无法启用 WebGL，请使用最新版 Chrome / Edge / Safari 打开。';
    throw err;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.97;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setClearColor(0x000000, 0);

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(34, 1, 0.1, 140);
  camera.position.set(10.6, 11.4, 12.4);

  // studio environment for PBR reflections (generated locally, no HDR download)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();
  const envTex = pmrem.fromScene(envScene, 0.035).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.23;
  scene.environmentRotation = new THREE.Euler(0, 0.6, 0);
  pmrem.dispose();

  const hemi = new THREE.HemisphereLight(0xfff7ee, 0xa99a85, 0.16);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xfff0db, 1.75);
  key.position.set(-6.8, 11.8, 8.6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 38;
  key.shadow.camera.left = -9.2;
  key.shadow.camera.right = 9.2;
  key.shadow.camera.top = 9.2;
  key.shadow.camera.bottom = -9.2;
  key.shadow.bias = -0.00022;
  key.shadow.normalBias = 0.024;
  key.shadow.radius = 2.6;
  key.target.position.set(0, 0.4, 0);
  scene.add(key, key.target);

  const fill = new THREE.DirectionalLight(0xdce7ff, 0.22);
  fill.position.set(8.5, 6.0, 4.5);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffdfbe, 0.34);
  rim.position.set(2.5, 6.0, -9.5);
  scene.add(rim);

  // warm accent lights for the LED strips (positions in model-centred coordinates)
  const warmSpots = [
    [4.77, 1.35, -0.64, 2.6],
    [-1.8, 1.1, 1.95, 2.4],
    [1.1, 1.55, -4.15, 2.8],
    [2.65, 1.3, -1.8, 2.2],
    [-5.1, 1.3, 1.55, 1.9],
    [-4.05, 1.25, -3.45, 1.8],
    [4.45, 1.3, 0.95, 1.8],
    [-5.05, 1.4, 0.35, 1.7],
  ];
  for (const [x, y, z, power] of warmSpots) {
    const p = new THREE.PointLight(0xffc17c, power * 0.13, 2.4, 2);
    p.position.set(x, y, z);
    scene.add(p);
  }

  // shadow-catching ground beneath the plinth (alpha canvas lets CSS backdrop show through)
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(90, 90),
    new THREE.ShadowMaterial({ color: 0x2a1e12, opacity: 0.2 }),
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.242;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  controls = new OrbitControls(camera, dom.canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.rotateSpeed = 0.58;
  controls.zoomSpeed = 0.85;
  controls.panSpeed = 0.72;
  controls.screenSpacePanning = true;
  controls.zoomToCursor = true;
  controls.minDistance = 2.2;
  controls.maxDistance = 48;
  controls.minPolarAngle = 0.12;
  controls.maxPolarAngle = Math.PI * 0.485;
  controls.autoRotateSpeed = 0.55;
  controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
  controls.target.set(0.1, 0.55, -0.1);
  controls.addEventListener('start', onControlStart);

  const initial = resolveView('overview');
  camera.fov = initial.fov;
  camera.position.copy(initial.pos).multiplyScalar(1.035);
  camera.position.y += 0.7;
  camera.lookAt(initial.target);
  controls.target.copy(initial.target);
}

function desiredFov(aspect) {
  if (aspect < 0.8) return 42;
  if (aspect < 1.15) return 37;
  return 34;
}

/** Compute camera pos/target for a preset, adapting distance to the current aspect ratio. */
function resolveView(id) {
  const v = viewMap.get(id) || viewMap.get('overview');
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  const fov = desiredFov(aspect);
  const target = new THREE.Vector3().fromArray(v.target);
  const pos = new THREE.Vector3().fromArray(v.pos);

  if (v.id === 'overview') {
    const dir = pos.clone().sub(target);
    const baseDist = dir.length();
    dir.normalize();
    const vTan = Math.tan(THREE.MathUtils.degToRad(fov / 2));
    const hTan = vTan * aspect;
    const fitW = 15.6 / (2 * hTan);
    const fitH = 12.4 / (2 * vTan);
    // keep the hand-tuned desktop distance, pull back on narrow portrait screens
    const dist = Math.min(Math.max(fitW, fitH, baseDist * 1.1), 46);
    return { fov, pos: target.clone().addScaledVector(dir, dist), target };
  }

  const offset = pos.clone().sub(target);
  if (aspect < 1.05) {
    const f = Math.min(2.05, Math.pow(1.05 / Math.max(aspect, 0.4), 0.72));
    offset.multiplyScalar(f);
    offset.y += (f - 1) * 0.3;
  }
  return { fov, pos: target.clone().add(offset), target };
}

function applyViewport(keepCamera = true) {
  const w = window.innerWidth;
  const h = Math.max(1, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
  const aspect = w / h;
  camera.aspect = aspect;
  camera.fov = desiredFov(aspect);
  applyViewOffset();
  camera.updateProjectionMatrix();
  if (state.loaded && !keepCamera) {
    const r = resolveView(state.view);
    cancelFly();
    camera.position.copy(r.pos);
    controls.target.copy(r.target);
    controls.update();
  }
}

function applyViewOffset() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const shift = w >= 1180 && state.panelOpen ? 152 : 0;
  if (shift > 0) camera.setViewOffset(w, h, shift, 0, w, h);
  else camera.clearViewOffset();
  camera.updateProjectionMatrix();
}

function onControlStart() {
  if (state.autoRotate) {
    state.autoRotate = false;
    controls.autoRotate = false;
    updateTourButton();
  }
  hideTooltip();
}

// --------------------------------------------------------------------------
// camera transitions & auto tour
// --------------------------------------------------------------------------
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function flyTo(pos, target, duration = 1050) {
  if (!state.loaded || reduceMotion || duration <= 0) {
    if (controls) {
      camera.position.copy(pos);
      controls.target.copy(target);
      controls.update();
    }
    return;
  }
  controls.autoRotate = false;
  controls.enabled = false;
  fly = {
    fromPos: camera.position.clone(),
    toPos: pos.clone(),
    fromTarget: controls.target.clone(),
    toTarget: target.clone(),
    start: performance.now(),
    duration,
    lift: Math.min(0.55, camera.position.distanceTo(pos) * 0.04),
  };
}

function flyToView(id, duration = 1050) {
  const r = resolveView(id);
  camera.fov = r.fov;
  camera.updateProjectionMatrix();
  flyTo(r.pos, r.target, duration);
}

function cancelFly() {
  if (!fly) return;
  fly = null;
  controls.enabled = true;
}

function updateFly(now) {
  if (!fly) return;
  const t = clamp((now - fly.start) / fly.duration);
  const e = easeInOutCubic(t);
  camera.position.lerpVectors(fly.fromPos, fly.toPos, e);
  camera.position.y += Math.sin(e * Math.PI) * fly.lift;
  controls.target.lerpVectors(fly.fromTarget, fly.toTarget, e);
  camera.lookAt(controls.target);
  if (t >= 1) {
    fly = null;
    controls.enabled = true;
    controls.update();
  }
}

function updateTourButton() {
  dom.tourBtn.setAttribute('aria-pressed', String(state.autoRotate));
  const label = dom.tourBtn.querySelector('span');
  if (label) label.textContent = state.autoRotate ? '巡游中' : '自动巡游';
}

function setAutoRotate(on, { announce = true } = {}) {
  if (on && fly) cancelFly();
  state.autoRotate = on;
  controls.enabled = true;
  controls.autoRotate = on;
  updateTourButton();
  if (announce) {
    showToast(on ? '自动巡游已开启 · 拖拽或滚轮可随时接管' : '已停止自动巡游', 2200);
  }
}

function showToast(text, ms = 2200) {
  window.clearTimeout(toastTimer);
  dom.toast.textContent = text;
  dom.toast.classList.add('show');
  toastTimer = window.setTimeout(() => dom.toast.classList.remove('show'), ms);
}

// --------------------------------------------------------------------------
// GLB loading
// --------------------------------------------------------------------------
function setLoading(p, text) {
  loadingProgress = clamp(p, 0, 100);
  dom.loaderBar.style.width = `${loadingProgress.toFixed(1)}%`;
  if (text) dom.loaderStatus.textContent = text;
  else if (loadingProgress < 30) dom.loaderStatus.textContent = '正在载入 GLB 模型…';
  else if (loadingProgress < 68) dom.loaderStatus.textContent = '正在校准灯光与 PBR 材质…';
  else if (loadingProgress < 98) dom.loaderStatus.textContent = '正在摆放全屋柜体…';
  else dom.loaderStatus.textContent = '装配完成，即将呈现';
}

function loadModel() {
  setLoading(6);
  const timer = window.setInterval(() => {
    if (loadingProgress >= 91 || state.loaded) {
      window.clearInterval(timer);
      return;
    }
    setLoading(loadingProgress + (93 - loadingProgress) * 0.045);
  }, 110);

  const loader = new GLTFLoader();
  loader.load(
    modelUrl,
    (gltf) => {
      window.clearInterval(timer);
      onModelLoaded(gltf.scene, gltf);
    },
    (evt) => {
      if (evt && evt.lengthComputable && evt.total > 0) {
        setLoading(Math.max(loadingProgress, 8 + (evt.loaded / evt.total) * 82));
      }
    },
    (err) => {
      window.clearInterval(timer);
      console.error('[3d-cabinet-preview] GLB load failed:', err);
      dom.loaderBar.style.background = '#b25b45';
      dom.loaderStatus.textContent = '模型加载失败，请刷新页面或更换现代浏览器重试。';
    },
  );
}

/** Procedural sheen map so silver mirrors read as bright glass instead of a dark metal disc. */
function createMirrorSheen() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  const base = g.createLinearGradient(0, size, size, 0);
  base.addColorStop(0, '#b9c4c9');
  base.addColorStop(0.34, '#d7dfe3');
  base.addColorStop(0.56, '#eef2f3');
  base.addColorStop(0.78, '#dde4e8');
  base.addColorStop(1, '#c4ced4');
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);
  // diagonal light streak, like a window reflection
  const streak = g.createLinearGradient(0, size * 0.92, size * 0.92, 0);
  streak.addColorStop(0, 'rgba(255,255,255,0)');
  streak.addColorStop(0.4, 'rgba(255,255,255,0)');
  streak.addColorStop(0.5, 'rgba(255,255,255,0.72)');
  streak.addColorStop(0.58, 'rgba(255,255,255,0.05)');
  streak.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = streak;
  g.fillRect(0, 0, size, size);
  const soft = g.createRadialGradient(size * 0.36, size * 0.3, 4, size * 0.36, size * 0.3, size * 0.55);
  soft.addColorStop(0, 'rgba(255,255,255,0.34)');
  soft.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = soft;
  g.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function onModelLoaded(root) {
  model = root;
  const modelMaterials = [];
  const mirrorSheen = createMirrorSheen();
  root.traverse((obj) => {
    if (obj.userData && obj.userData.cabinetId) cabinetObjects.set(obj.userData.cabinetId, obj);
    if (!obj.isMesh) return;
    const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
    let transparent = false;
    for (const mat of materials) {
      const key = mat.userData && mat.userData.key;
      if (mat.transparent) {
        transparent = true;
        mat.depthWrite = false;
        mat.envMapIntensity = key === 'glassRib' ? 2.5 : 2.2;
      } else if (key === 'mirror') {
        mat.map = mirrorSheen;
        mat.color.setHex(0xffffff);
        mat.metalness = 0.22;
        mat.roughness = 0.07;
        mat.envMapIntensity = 2.4;
        mat.needsUpdate = true;
      } else if (key === 'tv' || key === 'blackGlass' || key === 'screen') {
        mat.envMapIntensity = 1.25;
      } else if (key && key.startsWith('floor')) {
        mat.envMapIntensity = 1.25;
      } else if (key === 'marbleWhite' || key === 'marbleDark') {
        mat.envMapIntensity = 1.0;
      } else {
        mat.envMapIntensity = 0.95;
      }
      if (key && key.startsWith('led')) {
        mat.toneMapped = true;
      }
      modelMaterials.push(mat);
    }
    obj.castShadow = !transparent;
    obj.receiveShadow = !transparent;
  });
  scene.add(root);

  // the GLB nodes are top-level children; visibility filtering works on them directly
  for (const c of CABINETS) {
    if (!cabinetObjects.has(c.id)) console.warn(`Cabinet node not found in GLB: ${c.id}`);
  }
  updateVisibility();

  state.loaded = true;
  setLoading(100);
  updateUIForLoaded();
  renderer.compile(scene, camera);

  const start = resolveView('overview');
  window.setTimeout(() => {
    dom.loader.classList.add('done');
    dom.canvas.setAttribute('aria-busy', 'false');
    flyTo(start.pos, start.target, 1650);
    window.setTimeout(() => dom.loader.remove(), 1100);
  }, 320);
}

function updateUIForLoaded() {
  renderInfoCard();
  updatePanelFoot();
  dom.countBadge.textContent = String(CABINETS.length);
}

// --------------------------------------------------------------------------
// picking / selection
// --------------------------------------------------------------------------
const raycaster = new THREE.Raycaster();
const pointerNdc = new THREE.Vector2();

function isObjectVisible(obj) {
  let cur = obj;
  while (cur) {
    if (!cur.visible) return false;
    cur = cur.parent;
  }
  return true;
}

function ancestorCabinetId(obj) {
  let cur = obj;
  while (cur) {
    if (cur.userData && cur.userData.cabinetId) return cur.userData.cabinetId;
    cur = cur.parent;
  }
  return null;
}

function pickCabinet(clientX, clientY) {
  if (!model) return null;
  const rect = dom.canvas.getBoundingClientRect();
  pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNdc, camera);
  const hits = raycaster.intersectObject(model, true);
  for (const hit of hits) {
    if (!isObjectVisible(hit.object)) continue;
    const id = ancestorCabinetId(hit.object);
    if (id) return cabMap.has(id) ? id : null;
    // first visible surface is a wall / floor: don't click through it
    return null;
  }
  return null;
}

function updateCursor() {
  dom.canvas.classList.toggle('pointing', !!state.hover && !isPointerDown);
}

function hideTooltip() {
  dom.tooltip.classList.remove('show');
  if (state.hover) {
    state.hover = null;
    updateCursor();
  }
}

function showTooltip(cab, x, y) {
  dom.tooltip.innerHTML = `<i></i>${cab.name}<em>点击查看</em>`;
  dom.tooltip.classList.add('show');
  const tw = dom.tooltip.offsetWidth;
  const th = dom.tooltip.offsetHeight;
  let tx = x + 16;
  let ty = y + 18;
  if (tx + tw > window.innerWidth - 8) tx = x - tw - 12;
  if (ty + th > window.innerHeight - 8) ty = y - th - 12;
  dom.tooltip.style.transform = `translate3d(${Math.round(tx)}px, ${Math.round(ty)}px, 0)`;
}

let hoverRaf = 0;
function onCanvasPointerMove(evt) {
  if (evt.pointerType && evt.pointerType !== 'mouse') return;
  if (isPointerDown) {
    hideTooltip();
    return;
  }
  const x = evt.clientX;
  const y = evt.clientY;
  if (hoverRaf) return;
  hoverRaf = window.requestAnimationFrame(() => {
    hoverRaf = 0;
    if (!state.loaded || isPointerDown) return;
    const id = pickCabinet(x, y);
    if (!id) {
      hideTooltip();
      return;
    }
    const cab = cabMap.get(id);
    state.hover = id;
    updateCursor();
    showTooltip(cab, x, y);
  });
}

// --------------------------------------------------------------------------
// UI actions
// --------------------------------------------------------------------------
function updateVisibility() {
  for (const [id, obj] of cabinetObjects) {
    const cab = cabMap.get(id);
    obj.visible = state.category === '全部' || (cab && cab.category === state.category);
  }
  if (state.hover) {
    const cab = cabMap.get(state.hover);
    if (state.category !== '全部' && (!cab || cab.category !== state.category)) hideTooltip();
  }
}

function updateCountBadge() {
  const n = state.category === '全部' ? CABINETS.length : CABINETS.filter((c) => c.category === state.category).length;
  dom.countBadge.textContent = String(n);
}

function renderFilters() {
  dom.filters.innerHTML = '';
  for (const cat of meta.categories) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-chip';
    btn.dataset.category = cat;
    btn.textContent = cat;
    btn.setAttribute('aria-pressed', String(cat === state.category));
    btn.addEventListener('click', () => setCategory(cat));
    dom.filters.appendChild(btn);
  }
  syncFilterButtons();
}

function syncFilterButtons() {
  dom.filters.querySelectorAll('.filter-chip').forEach((btn) => {
    const active = btn.dataset.category === state.category;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function renderList() {
  const items = CABINETS.filter((c) => state.category === '全部' || c.category === state.category);
  dom.cabinetList.innerHTML = '';
  if (!items.length) {
    const empty = document.createElement('p');
    empty.className = 'list-empty';
    empty.textContent = '这个分类下暂时没有柜体。';
    dom.cabinetList.appendChild(empty);
    return;
  }
  for (const c of items) {
    const cab = cabMap.get(c.id);
    const active = state.selected === cab.id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cab-item${active ? ' active' : ''}`;
    btn.dataset.id = cab.id;
    btn.setAttribute('aria-pressed', String(active));
    btn.title = `${cab.name} · ${cab.size}`;
    btn.innerHTML = `
      <span class="cab-index">${pad2(cab.index)}</span>
      <span class="cab-body">
        <span class="cab-name">${cab.name}<span class="cab-cat">${cab.category}</span></span>
        <span class="cab-meta">${cab.room} · ${cab.size}</span>
      </span>
      <svg class="cab-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.2 12.3 8l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
    `;
    btn.addEventListener('click', () => selectCabinet(cab.id, { fly: true, source: 'list' }));
    dom.cabinetList.appendChild(btn);
  }
  updateCountBadge();
}

function scrollSelectedIntoView() {
  if (!state.selected) return;
  const node = dom.cabinetList.querySelector(`.cab-item[data-id="${state.selected}"]`);
  if (node) node.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
}

function renderViews() {
  dom.views.innerHTML = '';
  meta.views.forEach((v, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'view-btn';
    btn.dataset.view = v.id;
    btn.setAttribute('aria-pressed', String(v.id === state.view));
    btn.innerHTML = `<span class="num">${pad2(i + 1)}</span><span>${v.label}</span>`;
    btn.addEventListener('click', () => setView(v.id));
    dom.views.appendChild(btn);
  });
  syncViewButtons();
}

function syncViewButtons() {
  dom.views.querySelectorAll('.view-btn').forEach((btn) => {
    const active = btn.dataset.view === state.view;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function setCategory(cat) {
  if (!meta.categories.includes(cat)) return;
  state.category = cat;
  syncFilterButtons();
  if (state.selected) {
    const selectedCab = cabMap.get(state.selected);
    if (cat !== '全部' && (!selectedCab || selectedCab.category !== cat)) clearSelection();
  }
  updateVisibility();
  renderList();
  hideTooltip();
}

function setView(viewId) {
  if (!viewMap.has(viewId)) return;
  if (state.selected) clearSelection();
  if (state.category !== '全部') {
    state.category = '全部';
    syncFilterButtons();
    updateVisibility();
    renderList();
  }
  state.view = viewId;
  syncViewButtons();
  if (state.autoRotate) setAutoRotate(false, { announce: false });
  if (state.loaded) flyToView(viewId);
  hideTooltip();
}

function selectCabinet(id, { fly: shouldFly = true, source = 'api' } = {}) {
  const cab = cabMap.get(id);
  if (!cab) return;
  if (state.category !== '全部' && cab.category !== state.category) {
    state.category = '全部';
    syncFilterButtons();
    updateVisibility();
  }
  state.selected = id;
  state.view = cab.view;
  syncViewButtons();
  renderList();
  scrollSelectedIntoView();
  renderInfoCard();
  syncInfoCardClass();
  if (shouldFly && state.loaded) {
    if (state.autoRotate) setAutoRotate(false, { announce: false });
    flyToView(cab.view);
  }
  if (source === 'list' && window.innerWidth < 1180) closePanel();
  if (source === 'scene' && window.innerWidth < 1180 && state.panelOpen) closePanel();
  hideTooltip();
}

function clearSelection() {
  if (!state.selected) return;
  state.selected = null;
  renderList();
  renderInfoCard();
  syncInfoCardClass();
  hideTooltip();
}

function syncInfoCardClass() {
  dom.infoCard.classList.toggle('has-selection', !!state.selected);
}

function renderInfoCard() {
  if (!state.selected) {
    dom.infoCard.innerHTML = '';
    return;
  }
  const cab = cabMap.get(state.selected);
  dom.infoCard.innerHTML = `
    <div class="info-head">
      <div class="info-tags">
        <span class="info-index">${pad2(cab.index)} / ${pad2(CABINETS.length)}</span>
        <span class="badge">${cab.category}</span>
        <span class="badge">${cab.room}</span>
      </div>
      <button class="icon-btn info-close" type="button" data-action="close" aria-label="关闭柜体详情">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      </button>
    </div>
    <h3>${cab.name}</h3>
    <p class="tagline">${cab.tagline}</p>
    <dl class="spec-list">
      <div class="spec-row"><dt>尺寸</dt><dd>${cab.size}</dd></div>
      <div class="spec-row"><dt>占地</dt><dd>${cab.area}</dd></div>
      <div class="spec-row"><dt>饰面</dt><dd class="soft">${cab.finish}</dd></div>
    </dl>
    <ul class="feature-list">${cab.features.map((f) => `<li>${f}</li>`).join('')}</ul>
    <div class="info-actions">
      <button type="button" class="primary" data-action="focus">重新聚焦此柜体</button>
      <button type="button" data-action="overview">返回全景</button>
    </div>
  `;
}

function updatePanelFoot() {
  const mb = (meta.bytes / 1048576).toFixed(1);
  dom.panelFoot.innerHTML = `
    <div class="foot-stats">
      <span>GLB <b>${mb} MB</b></span>
      <span><b>${meta.stats.triangles.toLocaleString('en-US')}</b> 三角面</span>
      <span><b>${meta.stats.textures}</b> 套 PBR 贴图</span>
    </div>
    <p style="margin:0">数据依据《文誉城 A2 面积数据总表》与户型图，户型为 18# 楼 1 单元 6 层 1-602。三维模型为设计示意，柜体尺寸与饰面以交房复尺及最终下单图纸为准。</p>
  `;
}

// panel (drawer on tablet / phone, docked panel on desktop)
function applyPanelState() {
  dom.panel.classList.toggle('open', state.panelOpen);
  dom.panelBtn.setAttribute('aria-expanded', String(state.panelOpen));
  dom.panelBtnText.textContent = state.panelOpen ? '收起清单' : '柜体清单';
  const mobile = window.innerWidth < 1180;
  dom.panelBackdrop.classList.toggle('show', state.panelOpen && mobile);
  if (camera) applyViewOffset();
}

function openPanel() {
  state.panelOpen = true;
  applyPanelState();
}

function closePanel() {
  state.panelOpen = false;
  applyPanelState();
}

function togglePanel() {
  state.panelOpen = !state.panelOpen;
  applyPanelState();
}

function openGuide() {
  if (window.innerWidth < 1180 && state.panelOpen) closePanel();
  dom.guide.hidden = false;
  dom.guideOk.focus({ preventScroll: true });
}

function closeGuide() {
  dom.guide.hidden = true;
  dom.guideBtn.focus({ preventScroll: true });
}

// --------------------------------------------------------------------------
// events
// --------------------------------------------------------------------------
function bindEvents() {
  dom.panelBtn.addEventListener('click', togglePanel);
  dom.panelClose.addEventListener('click', closePanel);
  dom.panelBackdrop.addEventListener('click', closePanel);

  dom.tourBtn.addEventListener('click', () => setAutoRotate(!state.autoRotate));
  dom.guideBtn.addEventListener('click', openGuide);
  dom.guideClose.addEventListener('click', closeGuide);
  dom.guideOk.addEventListener('click', closeGuide);
  dom.guide.addEventListener('click', (e) => {
    if (e.target === dom.guide) closeGuide();
  });

  dom.brandHome.addEventListener('click', () => {
    if (state.selected) clearSelection();
    setCategory('全部');
    state.view = 'overview';
    syncViewButtons();
    if (state.autoRotate) setAutoRotate(false, { announce: false });
    if (state.loaded) flyToView('overview');
  });

  dom.infoCard.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'close') clearSelection();
    else if (action === 'focus' && state.selected) selectCabinet(state.selected, { fly: true, source: 'info' });
    else if (action === 'overview') {
      if (state.selected) clearSelection();
      setView('overview');
    }
  });

  // pointer interactions on the canvas (capture phase so fly-to is cancelled before OrbitControls sees the event)
  dom.canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (fly) cancelFly();
      if (state.autoRotate) setAutoRotate(false, { announce: false });
      isPointerDown = true;
      downInfo = { x: e.clientX, y: e.clientY, t: performance.now(), button: e.button, id: e.pointerId };
      dom.canvas.classList.add('dragging');
      hideTooltip();
    },
    true,
  );

  dom.canvas.addEventListener(
    'wheel',
    () => {
      if (fly) cancelFly();
      if (state.autoRotate) setAutoRotate(false, { announce: false });
    },
    { capture: true, passive: true },
  );

  window.addEventListener('pointerup', (e) => {
    if (!isPointerDown) return;
    isPointerDown = false;
    dom.canvas.classList.remove('dragging');
    const info = downInfo;
    downInfo = null;
    if (!info || info.button !== 0 || e.button !== 0 || info.id !== e.pointerId) return;
    const moved = Math.hypot(e.clientX - info.x, e.clientY - info.y);
    const elapsed = performance.now() - info.t;
    if (moved < 6 && elapsed < 700) {
      const id = pickCabinet(e.clientX, e.clientY);
      if (id) selectCabinet(id, { fly: true, source: 'scene' });
      else if (state.selected) clearSelection();
    }
  });

  window.addEventListener('pointercancel', () => {
    isPointerDown = false;
    dom.canvas.classList.remove('dragging');
    downInfo = null;
  });

  dom.canvas.addEventListener('pointermove', onCanvasPointerMove);
  dom.canvas.addEventListener('pointerleave', () => {
    if (!isPointerDown) hideTooltip();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!dom.guide.hidden) closeGuide();
      else if (state.selected) clearSelection();
      else if (state.panelOpen && window.innerWidth < 1180) closePanel();
    }
  });

  let resizeTimer = 0;
  let wasDesktop = DESKTOP_QUERY.matches;
  window.addEventListener('resize', () => {
    const isDesktop = DESKTOP_QUERY.matches;
    if (isDesktop !== wasDesktop) {
      wasDesktop = isDesktop;
      state.panelOpen = isDesktop;
      applyPanelState();
    }
    applyViewport(false);
  });

  if (dom.guideTitle) dom.guideTitle.textContent = '三种手势，逛完整屋';
}

// --------------------------------------------------------------------------
// boot
// --------------------------------------------------------------------------
function boot() {
  renderFilters();
  renderList();
  renderViews();
  updatePanelFoot();
  renderInfoCard();
  syncInfoCardClass();
  applyPanelState();
  updateTourButton();

  createRenderer();
  bindEvents();
  applyViewport(false);
  updateCursor();
  loadModel();

  let last = performance.now();
  const animate = (now) => {
    window.requestAnimationFrame(animate);
    if (fly) updateFly(now);
    else if (controls) controls.update();
    if (renderer && scene && camera) renderer.render(scene, camera);
    last = now;
  };
  window.requestAnimationFrame(animate);
  void last;
}

boot();

// Debug handle (harmless in production; used by automated visual checks).
window.__cabinetPreview = {
  get camera() { return camera; },
  get controls() { return controls; },
  get scene() { return scene; },
  get model() { return model; },
  get renderer() { return renderer; },
  state,
  meta,
  resolveView,
};
