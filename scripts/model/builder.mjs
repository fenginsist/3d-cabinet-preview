import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Document, NodeIO } from '@gltf-transform/core';
import { KHRONOS_EXTENSIONS, KHRMaterialsEmissiveStrength } from '@gltf-transform/extensions';

/** Finished floor level (metres). */
export const FLOOR = 0.034;
export const CAB_H = 2.7;
export const TOE = 0.085;

/** Model origin in plan coordinates (keeps the exported GLB centred around 0,0). */
export const CENTER = { x: 6.35, z: -5.2 };

/**
 * Material library. Colours are authored as sRGB hex and converted to linear
 * factors for glTF; textures are supplied as JPEG buffers from textures.mjs.
 */
export const MATERIALS = {
  walnut: { tex: 'walnut', rough: 0.48, label: '暖胡桃木' },
  oak: { tex: 'oak', rough: 0.52, label: '自然橡木' },
  smokedOak: { tex: 'smokedOak', rough: 0.55, label: '烟熏橡木' },
  cream: { color: '#e4dbcd', rough: 0.4, label: '奶油白哑光烤漆' },
  greige: { color: '#b9ad9f', rough: 0.48, label: '灰杏色饰面' },
  wall: { color: '#eae4d9', rough: 0.92, label: '暖白肌理墙面' },
  floorCream: { tex: 'floorCream', rough: 0.22, label: '800×800 亮光地砖' },
  floorGrey: { tex: 'floorGrey', rough: 0.28, label: '400×800 亮光砖' },
  marbleWhite: { tex: 'marbleWhite', rough: 0.2, label: '鱼肚白岩板' },
  marbleDark: { tex: 'marbleDark', rough: 0.22, label: '劳伦黑金岩板' },
  brass: { color: '#b58a55', metal: 0.92, rough: 0.26, label: '拉丝香槟金' },
  bronze: { color: '#43382d', metal: 0.8, rough: 0.34, label: '古铜金属' },
  steel: { color: '#b9bab8', metal: 0.88, rough: 0.28, label: '拉丝不锈钢' },
  blackMetal: { color: '#1d1c1b', metal: 0.75, rough: 0.38, label: '哑黑金属' },
  glass: { color: '#b7c7c1', alpha: 0.26, rough: 0.05, metal: 0.08, label: '超白长虹玻璃' },
  glassRib: { color: '#d3e0da', alpha: 0.42, rough: 0.04, metal: 0.14, label: '长虹玻璃棱纹' },
  mirror: { color: '#ffffff', metal: 1.0, rough: 0.02, label: '银镜' },
  led: { color: '#fff0da', emissive: '#ffc487', emissiveStrength: 5.0, rough: 0.4, label: '3000K 灯带' },
  tv: { color: '#06080b', metal: 0.35, rough: 0.08, emissive: '#0d1a26', emissiveStrength: 0.55, label: '超薄电视屏' },
  blackGlass: { color: '#090a0b', metal: 0.25, rough: 0.06, label: '黑晶玻璃' },
  white: { color: '#eceae4', rough: 0.28, label: '釉面白' },
  ceramic: { color: '#e8e3d9', rough: 0.3, doubleSided: true, label: '手作陶器' },
  ceramicTaupe: { color: '#b29f89', rough: 0.42, doubleSided: true, label: '暖灰陶器' },
  ceramicDark: { color: '#3b3530', rough: 0.36, doubleSided: true, label: '黑陶' },
  terracotta: { color: '#a86d50', rough: 0.72, doubleSided: true, label: '赤陶' },
  ceramicGreen: { color: '#7e8c76', rough: 0.38, doubleSided: true, label: '青釉陶器' },
  linen: { tex: 'linen', rough: 0.92, doubleSided: true, label: '燕麦色亚麻' },
  linenLight: { tex: 'linenLight', rough: 0.92, doubleSided: true, label: '米白亚麻' },
  greens: { color: '#58694b', rough: 0.78, doubleSided: true, label: '尤加利叶' },
  stem: { color: '#6e5843', rough: 0.8, label: '干枝' },
  bookA: { color: '#d8cbb8', rough: 0.8, label: '书册·米' },
  bookB: { color: '#7a6a58', rough: 0.8, label: '书册·褐' },
  bookC: { color: '#b7a38d', rough: 0.8, label: '书册·驼' },
  paper: { color: '#f1ece2', rough: 0.9, label: '纸页' },
  screen: { color: '#22252a', metal: 0.4, rough: 0.25, label: '电子屏幕' },
  stoneGrey: { color: '#7f7b74', rough: 0.5, label: '石材托盘' },
  basin: { color: '#686d70', metal: 0.88, rough: 0.26, label: '拉丝不锈钢水槽' },
  lemon: { color: '#d6b04a', rough: 0.55, label: '鲜果' },
  soap: { color: '#d9c8ad', rough: 0.35, label: '琥珀瓶' },
};

function pickTop(obj) {
  // clean translation, rotation, scale out of the matrix so nodes stay editable
  const pos = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  obj.decompose(pos, quat, scale);
  return { pos, quat, scale };
}

function smoothNormals(geo) {
  if (!geo.attributes.normal) geo.computeVertexNormals();
  return geo;
}

function ensureIndexed(geo) {
  if (!geo.index) {
    const count = geo.attributes.position.count;
    const idx = new Uint32Array(count);
    for (let i = 0; i < count; i++) idx[i] = i;
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
  }
  // mergeGeometries wants matching attribute sets; every geometry we use has uv
  if (!geo.attributes.uv) {
    const count = geo.attributes.position.count;
    geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  if (!geo.attributes.normal) geo.computeVertexNormals();
  return geo;
}

export class SceneBuilder {
  constructor(textures) {
    this.textures = textures;
    this.groups = new Map();
    this.current = 'structure';
    this.ensureGroup('structure', { label: '建筑壳体（楼板 / 地面 / 剖切墙体）' });
    this.frameMatrix = new THREE.Matrix4();
    this.stats = { boxes: 0, primitives: 0, triangles: 0, vertices: 0 };
    this.rngState = 20261231;
  }

  rand() {
    this.rngState ^= this.rngState << 13;
    this.rngState ^= this.rngState >>> 17;
    this.rngState ^= this.rngState << 5;
    return ((this.rngState >>> 0) % 100000) / 100000;
  }

  ensureGroup(name, extras = {}) {
    if (!this.groups.has(name)) this.groups.set(name, { name, extras, mats: new Map() });
    return this.groups.get(name);
  }

  /** Switch the active cabinet group. */
  group(name, extras) {
    this.ensureGroup(name, extras);
    this.current = name;
    return this;
  }

  /**
   * Set the local placement frame. Local +u runs along the wall, +v points out
   * of the wall towards the viewer, y is up. rotY = 0 faces +z (south).
   */
  frame(x, z, rotY = 0) {
    this.frameMatrix = new THREE.Matrix4().makeRotationY(rotY).setPosition(x, 0, z);
    return this;
  }

  _push(mat, geometry) {
    if (!MATERIALS[mat]) throw new Error(`Unknown material: ${mat}`);
    ensureIndexed(geometry);
    const bucket = this.groups.get(this.current);
    if (!bucket) throw new Error(`Unknown group: ${this.current}`);
    if (!bucket.mats.has(mat)) bucket.mats.set(mat, []);
    bucket.mats.get(mat).push(geometry);
    return this;
  }

  /** Transform geometry by current frame then by a local TRS. */
  _applyLocal(geo, u, y, v, opt = {}) {
    const local = new THREE.Matrix4().compose(
      new THREE.Vector3(u, y, v),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(opt.rx || 0, opt.ry || 0, opt.rz || 0, 'YXZ')),
      new THREE.Vector3(opt.sx ?? 1, opt.sy ?? 1, opt.sz ?? 1),
    );
    const world = this.frameMatrix.clone().multiply(local);
    geo.applyMatrix4(world);
    return geo;
  }

  _scaleUV(geo, su, sv, ou = 0, ov = 0) {
    const uv = geo.attributes.uv;
    if (!uv) return;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) * su + ou, uv.getY(i) * sv + ov);
    }
    uv.needsUpdate = true;
  }

  /**
   * Add a box in local frame coordinates (u, y, v = centre).
   * opt.r gives rounded edges; opt.uv=[su,sv] scales texture coordinates.
   */
  box(mat, w, h, d, u, y, v, opt = {}) {
    let geo;
    // RoundedBoxGeometry is non-indexed and heavy (324–900 vertices per box),
    // so reserve it for genuinely soft / chunky elements. Thin door fronts,
    // slats and glass flutes read perfectly as crisp boxes and keep the GLB light.
    if (opt.r && opt.r >= 0.008) {
      const radius = Math.min(opt.r, Math.min(w, h, d) * 0.45);
      let seg = (opt.seg ?? 2) >= 2 ? 2 : 1;
      if (Math.min(w, h, d) < 0.12) seg = 1;
      geo = new RoundedBoxGeometry(w, h, d, seg, radius);
    } else {
      geo = new THREE.BoxGeometry(w, h, d);
    }
    if (opt.uv) this._scaleUV(geo, opt.uv[0], opt.uv[1], opt.ou ?? 0, opt.ov ?? 0);
    this._applyLocal(geo, u, y, v, opt);
    this.stats.boxes++;
    return this._push(mat, geo);
  }

  /** Cylinder aligned to Y by default; opt.rx = PI/2 aims it along V. */
  cyl(mat, rt, rb, h, u, y, v, opt = {}) {
    const geo = new THREE.CylinderGeometry(rt, rb, h, opt.seg ?? 20, 1, !!opt.open, opt.thetaStart ?? 0, opt.thetaLength ?? Math.PI * 2);
    this._applyLocal(geo, u, y, v, opt);
    this.stats.boxes++;
    return this._push(mat, geo);
  }

  torus(mat, R, tube, u, y, v, opt = {}) {
    const geo = new THREE.TorusGeometry(R, tube, opt.radialSeg ?? 10, opt.tubularSeg ?? 40, opt.arc ?? Math.PI * 2);
    this._applyLocal(geo, u, y, v, opt);
    return this._push(mat, geo);
  }

  sphere(mat, r, u, y, v, opt = {}) {
    const geo = new THREE.SphereGeometry(r, opt.seg ?? 20, opt.seg2 ?? 12);
    this._applyLocal(geo, u, y, v, opt);
    return this._push(mat, geo);
  }

  /**
   * Rotational solid. profile is [[radius, y], ...] from bottom to top. A closed
   * profile (outer wall up, inner wall down) yields a vessel with real thickness.
   */
  lathe(mat, profile, u, y, v, opt = {}) {
    const pts = profile.map(([r, py]) => new THREE.Vector2(Math.max(r, 0.0001), py));
    const geo = new THREE.LatheGeometry(pts, opt.seg ?? 28);
    this._applyLocal(geo, u, y, v, opt);
    return this._push(mat, geo);
  }

  /** Custom planar/extruded geometry in world plan coordinates. */
  raw(mat, geo, matrix) {
    if (matrix) geo.applyMatrix4(matrix);
    this._push(mat, geo);
    return this;
  }

  /** Slim bar pull. horizontal=true lays the bar along U, otherwise along Y. */
  handle(mat, u, y, vFront, len, horizontal = false, opt = {}) {
    const rad = opt.radius ?? 0.0075;
    const off = opt.offset ?? 0.032;
    const axis = horizontal ? 'rz' : null;
    const rot = horizontal ? { rz: Math.PI / 2 } : {};
    this.cyl(mat, rad, rad, len, u, y, vFront + off, { ...rot, seg: 10 });
    const gap = len / 2 - Math.min(0.04, len * 0.28);
    if (horizontal) {
      for (const s of [-1, 1]) {
        this.cyl(mat, rad * 0.72, rad * 0.72, off, u + s * gap, y, vFront + off / 2, { rx: Math.PI / 2, seg: 8 });
      }
    } else {
      for (const s of [-1, 1]) {
        this.cyl(mat, rad * 0.72, rad * 0.72, off, u, y + s * gap, vFront + off / 2, { rx: Math.PI / 2, seg: 8 });
      }
    }
    return this;
  }

  /**
   * Framed reeded-glass door / window. u0 is the left edge, vFront the outer
   * face of the door. Each vertical flute is a slim translucent half-round.
   */
  flutedGlass(u0, y0, w, h, vFront, opt = {}) {
    const cols = opt.cols ?? 1;
    const frameMat = opt.frameMat ?? 'bronze';
    const fw = opt.frameW ?? 0.016;
    const depth = opt.depth ?? 0.028;
    const ribStep = opt.ribStep ?? 0.03;
    const vC = vFront - depth / 2;
    const glassV = vFront - depth * 0.55;
    const ribV = vFront - depth * 0.32;
    // outer frame
    this.box(frameMat, w, fw, depth, u0 + w / 2, y0 + fw / 2, vC, { r: 0.003 });
    this.box(frameMat, w, fw, depth, u0 + w / 2, y0 + h - fw / 2, vC, { r: 0.003 });
    this.box(frameMat, fw, h - fw * 2, depth, u0 + fw / 2, y0 + h / 2, vC, { r: 0.003 });
    this.box(frameMat, fw, h - fw * 2, depth, u0 + w - fw / 2, y0 + h / 2, vC, { r: 0.003 });
    const innerW = w - fw * 2;
    const innerH = h - fw * 2;
    const colW = (innerW - (cols - 1) * fw) / cols;
    for (let c = 0; c < cols; c++) {
      const cu = u0 + fw + colW / 2 + c * (colW + fw);
      if (c > 0) this.box(frameMat, fw, innerH, depth, cu - colW / 2 - fw / 2, y0 + h / 2, vC, { r: 0.003 });
      this.box('glass', colW - 0.006, innerH - 0.006, 0.008, cu, y0 + h / 2, glassV + 0.006);
      const n = Math.max(1, Math.round(colW / ribStep));
      const step = colW / n;
      const ribW = Math.min(0.014, step * 0.56);
      for (let i = 0; i < n; i++) {
        const ru = cu - colW / 2 + (i + 0.5) * step;
        this.box('glassRib', ribW, innerH - 0.012, 0.011, ru, y0 + h / 2, ribV, { r: ribW * 0.42, seg: 1 });
      }
    }
    if (opt.handle) {
      const h = opt.handle;
      this.handle(h.mat ?? 'brass', u0 + (h.side === 'right' ? w - fw * 2.6 : fw * 2.6), y0 + h.y, vFront, h.len ?? 0.34, false);
    }
    return this;
  }

  /** Warm LED strip. axis 'u' (default) or 'v'. */
  led(u, y, v, len, opt = {}) {
    const t = opt.t ?? 0.014;
    const axis = opt.axis ?? 'u';
    if (axis === 'v') this.box('led', t, t * 0.7, len, u, y, v);
    else this.box('led', len, t * 0.7, t, u, y, v);
    return this;
  }

  /** Round backlit mirror, facing local +v. */
  mirrorRound(u, y, v, radius, opt = {}) {
    const ringMat = opt.ringMat ?? 'brass';
    this.torus('led', radius + 0.012, 0.011, u, y, v - 0.035, { radialSeg: 8, tubularSeg: 64 });
    this.torus(ringMat, radius + 0.004, 0.008, u, y, v - 0.02, { radialSeg: 8, tubularSeg: 64 });
    this.cyl('mirror', radius, radius, 0.022, u, y, v - 0.006, { rx: Math.PI / 2, seg: 64 });
    return this;
  }

  /** Vessel with wall thickness, from an outer [r, y] profile. */
  vessel(mat, outer, u, y, v, opt = {}) {
    const t = opt.thickness ?? 0.012;
    const topY = outer[outer.length - 1][1];
    const inner = outer
      .slice()
      .reverse()
      .map(([r, py], i) => [Math.max(0.004, r - t), Math.max(t, py - (i === 0 ? 0 : 0))]);
    // build: base centre -> outer wall up -> inner wall down -> inner base
    const profile = [[0.0001, 0], ...outer.map(([r, py]) => [r, py]), [outer[outer.length - 1][0] - t, topY], ...inner.slice(1).map(([r, py]) => [r, py]), [0.0001, t]];
    this.lathe(mat, profile, u, y, v, opt);
    return this;
  }

  /** Alias of vessel() for decorative vases. */
  vase(mat, outer, u, y, v, opt = {}) {
    return this.vessel(mat, outer, u, y, v, opt);
  }

  /** Decorative dried branches in a vase. vaseTop = local y where stems emerge. */
  branches(u, vaseTop, v, opt = {}) {
    const n = opt.count ?? 5;
    const height = opt.height ?? 0.52;
    const mat = opt.mat ?? 'greens';
    const stemMat = opt.stemMat ?? 'stem';
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + this.rand() * 1.2;
      const lean = 0.12 + this.rand() * 0.26;
      const len = height * (0.65 + this.rand() * 0.45);
      const dx = Math.cos(ang) * Math.sin(lean) * len * 0.6;
      const dz = Math.sin(ang) * Math.sin(lean) * len * 0.6;
      const rotZ = -dx / len * 0.9;
      const rotX = dz / len * 0.9;
      this.cyl(stemMat, 0.0028, 0.0038, len, u + dx * 0.42, vaseTop + len * 0.46, v + dz * 0.42, { rx: rotX, rz: rotZ, seg: 6 });
      // paired round leaves climbing the upper half of each stem
      const leaves = 3 + Math.floor(this.rand() * 2);
      for (let k = 0; k < leaves; k++) {
        const f = (k + 1) / (leaves + 0.6);
        const lu = u + dx * (0.35 + 0.65 * f);
        const ly = vaseTop + len * (0.35 + 0.65 * f);
        const lv = v + dz * (0.35 + 0.65 * f);
        const side = k % 2 === 0 ? 1 : -1;
        const s = 0.035 + this.rand() * 0.02;
        this.sphere(mat, 1, lu + Math.cos(ang + 1.57) * s * 0.75 * side, ly, lv + Math.sin(ang + 1.57) * s * 0.75 * side, {
          sx: s * 0.95, sy: s * 0.16, sz: s * 0.62, ry: ang + side * 0.7, seg: 10, seg2: 6,
        });
      }
    }
  }

  /** Fast stylised book stack lying flat. */
  books(u, y, v, count = 3, opt = {}) {
    const mats = ['bookA', 'bookB', 'bookC'];
    let cy = y;
    for (let i = 0; i < count; i++) {
      const w = (opt.w ?? 0.23) * (0.84 + this.rand() * 0.22);
      const d = (opt.d ?? 0.16) * (0.85 + this.rand() * 0.2);
      const h = 0.022 + this.rand() * 0.014;
      const ry = (opt.rot ?? 0) + (this.rand() - 0.5) * 0.35;
      const cx = u + (this.rand() - 0.5) * 0.025;
      const cz = v + (this.rand() - 0.5) * 0.02;
      this.box(mats[(i + Math.floor(this.rand() * 3)) % 3], w, h, d, cx, cy + h / 2, cz, { r: 0.002, ry, seg: 1 });
      // page block peeking out on the fore-edge
      this.box('paper', w * 0.92, h * 0.62, d * 0.94, cx + (opt.pageU ?? 0.008), cy + h / 2, cz, { ry, seg: 1 });
      cy += h + 0.002;
    }
    return cy;
  }

  /** Build materials, meshes and serialize the binary GLB. */
  async build() {
    const doc = new Document();
    const buffer = doc.createBuffer();
    const emissiveExt = doc.createExtension(KHRMaterialsEmissiveStrength);
    const textures = new Map();
    const materials = new Map();
    for (const [key, def] of Object.entries(MATERIALS)) {
      const mat = doc.createMaterial(`mat_${key}`).setName(def.label || key).setExtras({ key, label: def.label || key });
      const color = new THREE.Color(def.color || '#ffffff');
      mat.setBaseColorFactor([color.r, color.g, color.b, def.alpha ?? 1]);
      if (def.tex) {
        if (!textures.has(def.tex)) {
          const tex = doc
            .createTexture(`tex_${def.tex}`)
            .setImage(this.textures[def.tex])
            .setMimeType('image/jpeg')
            .setURI(`${def.tex}.jpg`);
          textures.set(def.tex, tex);
        }
        mat.setBaseColorTexture(textures.get(def.tex));
      }
      mat.setRoughnessFactor(def.rough ?? 0.5);
      mat.setMetallicFactor(def.metal ?? 0);
      if (def.alpha !== undefined && def.alpha < 1) mat.setAlphaMode('BLEND');
      if (def.doubleSided) mat.setDoubleSided(true);
      if (def.emissive) {
        const e = new THREE.Color(def.emissive);
        mat.setEmissiveFactor([e.r, e.g, e.b]);
        mat
          .setExtension('KHR_materials_emissive_strength', emissiveExt.createEmissiveStrength().setEmissiveStrength(def.emissiveStrength ?? 1))
          .setEmissiveStrength?.(def.emissiveStrength ?? 1);
      }
      materials.set(key, mat);
    }

    const root = doc.createNode('wenyucheng_b_cabinetry').setTranslation([-CENTER.x, 0, -CENTER.z]);
    const scene = doc.createScene('文誉城 130㎡ B 户型 · 全屋柜体').addChild(root);
    doc.getRoot().setDefaultScene(scene);

    for (const bucket of this.groups.values()) {
      const node = doc.createNode(bucket.name).setExtras(bucket.extras || {});
      const primitives = [];
      for (const [matKey, geos] of bucket.mats) {
        const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
        if (!merged) throw new Error(`Failed to merge geometry in ${bucket.name}/${matKey}`);
        const posArr = merged.attributes.position.array;
        const nrmArr = merged.attributes.normal.array;
        const uvArr = merged.attributes.uv.array;
        const idxArr = merged.index.array;
        const pos = doc.createAccessor().setType('VEC3').setArray(new Float32Array(posArr)).setBuffer(buffer);
        const nrm = doc.createAccessor().setType('VEC3').setArray(new Float32Array(nrmArr)).setBuffer(buffer);
        const uv = doc.createAccessor().setType('VEC2').setArray(new Float32Array(uvArr)).setBuffer(buffer);
        const indices = doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(idxArr)).setBuffer(buffer);
        const prim = doc
          .createPrimitive()
          .setAttribute('POSITION', pos)
          .setAttribute('NORMAL', nrm)
          .setAttribute('TEXCOORD_0', uv)
          .setIndices(indices)
          .setMaterial(materials.get(matKey));
        primitives.push(prim);
        this.stats.primitives++;
        this.stats.vertices += posArr.length / 3;
        this.stats.triangles += idxArr.length / 3;
      }
      const mesh = doc.createMesh(bucket.name);
      for (const prim of primitives) mesh.addPrimitive(prim);
      node.setMesh(mesh);
      root.addChild(node);
    }

    const io = new NodeIO().registerExtensions(KHRONOS_EXTENSIONS);
    const glb = await io.writeBinary(doc);
    return { glb: Buffer.from(glb), stats: this.stats };
  }
}

/** Axis-aligned world-space wall helper (plan coordinates). */
export function wallX(b, z, x1, x2, thick, y0, y1) {
  return b.frame(0, 0, 0).box('wall', x2 - x1, y1 - y0, thick, (x1 + x2) / 2, (y0 + y1) / 2, z);
}
export function wallZ(b, x, z1, z2, thick, y0, y1) {
  return b.frame(0, 0, 0).box('wall', thick, y1 - y0, Math.abs(z2 - z1), x, (y0 + y1) / 2, (z1 + z2) / 2);
}
