import * as THREE from 'three';
import { FLOOR, wallX, wallZ } from './builder.mjs';

/** Exterior footprint in plan coordinates [x, z], south at z=0. */
const FOOTPRINT = [
  [0, 0],
  [12.7, 0],
  [12.7, -6.15],
  [9.55, -6.15],
  [9.55, -10.4],
  [5.55, -10.4],
  [5.55, -9.35],
  [0.8, -9.35],
  [0.8, -6.15],
  [0, -6.15],
];

/** Same outline offset outwards by 0.27m for the display plinth. */
const PLINTH = [
  [-0.27, 0.27],
  [12.97, 0.27],
  [12.97, -5.88],
  [9.82, -5.88],
  [9.82, -10.67],
  [5.28, -10.67],
  [5.28, -9.62],
  [0.53, -9.62],
  [0.53, -5.88],
  [-0.27, -5.88],
];

function planShape(points) {
  const shape = new THREE.Shape();
  points.forEach(([x, z], i) => {
    if (i === 0) shape.moveTo(x, -z);
    else shape.lineTo(x, -z);
  });
  shape.closePath();
  return shape;
}

function addFloorTileUV(geo, tile, offU = 0, offV = 0) {
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) / tile + offU, pos.getZ(i) / tile + offV);
  }
  uv.needsUpdate = true;
}

function openingFrameX(b, z, x1, x2, thick = 0.12) {
  const t = 0.038;
  const top = 2.16;
  b.frame(0, 0, 0);
  b.box('bronze', t, top - FLOOR, thick + 0.03, x1 - t / 2 + 0.004, (top + FLOOR) / 2, z, { r: 0.004 });
  b.box('bronze', t, top - FLOOR, thick + 0.03, x2 + t / 2 - 0.004, (top + FLOOR) / 2, z, { r: 0.004 });
  b.box('bronze', x2 - x1 + t, 0.055, thick + 0.03, (x1 + x2) / 2, top + 0.0275, z, { r: 0.004 });
}

function openingFrameZ(b, x, z1, z2, thick = 0.12) {
  const t = 0.038;
  const top = 2.16;
  b.frame(0, 0, 0);
  b.box('bronze', thick + 0.03, top - FLOOR, t, x, (top + FLOOR) / 2, z1 - t / 2 + 0.004, { r: 0.004 });
  b.box('bronze', thick + 0.03, top - FLOOR, t, x, (top + FLOOR) / 2, z2 + t / 2 - 0.004, { r: 0.004 });
  b.box('bronze', thick + 0.03, 0.055, Math.abs(z2 - z1) + t, x, top + 0.0275, (z1 + z2) / 2, { r: 0.004 });
}

/**
 * Reeded-glass sliding door along X. The panels are shown slid open and parked
 * over the adjacent wall so the entry to the kitchen / balcony stays clear.
 */
function slidingDoorX(b, z, x1, x2, y0, y1, parked = 'left') {
  const panels = 2;
  const pw = Math.min(0.56, (x2 - x1) * 0.4);
  const parkStart = parked === 'left' ? x1 - 0.1 - pw * 2 : x2 + 0.08;
  const parkEnd = parkStart + pw * 2 + 0.045;
  const trackA = Math.min(x1 - 0.06, parkStart - 0.04);
  const trackB = Math.max(x2 + 0.06, parkEnd + 0.04);
  b.frame(0, 0, 0);
  // top & bottom tracks
  b.box('bronze', trackB - trackA, 0.035, 0.09, (trackA + trackB) / 2, y1 + 0.0175, z);
  b.box('bronze', trackB - trackA, 0.016, 0.09, (trackA + trackB) / 2, y0 + 0.012, z);
  for (let i = 0; i < panels; i++) {
    const track = z + (i % 2 === 0 ? -0.022 : 0.022);
    const px = parkStart + i * 0.045;
    b.flutedGlass(px, y0 + 0.022, pw, y1 - y0 - 0.028, track + 0.014, {
      cols: 1,
      frameW: 0.024,
      frameMat: 'bronze',
      depth: 0.032,
      ribStep: 0.036,
    });
    b.handle('brass', px + 0.048, y0 + (y1 - y0) * 0.48, track + 0.03, 0.3, false, { radius: 0.007, offset: 0.03 });
  }
}

export function buildStructure(b) {
  b.group('structure', {
    kind: 'structure',
    label: '建筑壳体',
    note: '剖切墙体（高 1.06m）与 800×800 亮光砖地面，按户型净尺寸示意搭建',
  });
  b.frame(0, 0, 0);

  // --- display plinth -------------------------------------------------------
  const plinthGeo = new THREE.ExtrudeGeometry(planShape(PLINTH), {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 3,
    curveSegments: 2,
  });
  plinthGeo.rotateX(-Math.PI / 2);
  plinthGeo.translate(0, -0.17, 0);
  const puv = plinthGeo.attributes.uv;
  const ppos = plinthGeo.attributes.position;
  for (let i = 0; i < ppos.count; i++) {
    puv.setXY(i, ppos.getX(i) / 3.2 + ppos.getZ(i) / 9.0, ppos.getY(i) / 3.2 + ppos.getZ(i) / 3.8);
  }
  b.raw('smokedOak', plinthGeo);

  // hairline shadow reveal around the plinth in dark metal
  const sub = new THREE.ExtrudeGeometry(planShape(PLINTH), { depth: 0.035, bevelEnabled: false });
  sub.rotateX(-Math.PI / 2);
  sub.translate(0, -0.235, 0);
  b.raw('blackMetal', sub);

  // --- tiled floor slab ------------------------------------------------------
  const floorGeo = new THREE.ExtrudeGeometry(planShape(FOOTPRINT), { depth: 0.034, bevelEnabled: false });
  floorGeo.rotateX(-Math.PI / 2);
  addFloorTileUV(floorGeo, 1.6, 0.53, 0.31);
  b.raw('floorCream', floorGeo);

  // wet-area 400x800 tiles (one texture block = 0.8m x 0.8m)
  const wet = [
    ['floorGrey', 5.63, 9.47, -10.32, -8.38],
    ['floorGrey', 0.08, 3.69, -6.08, -4.12],
    ['floorGrey', 3.82, 5.49, -9.28, -6.16],
    ['floorGrey', 9.68, 12.55, -1.45, -0.08],
  ];
  for (const [mat, x1, x2, z1, z2] of wet) {
    const w = x2 - x1;
    const d = Math.abs(z2 - z1);
    b.box(mat, w, 0.005, d, (x1 + x2) / 2, 0.0325, (z1 + z2) / 2, { uv: [w / 0.8, d / 0.8], seg: 1 });
  }

  // --- cut-away walls (1.06m high) ------------------------------------------
  const W0 = FLOOR;
  const W1 = FLOOR + 1.06;
  const EXT = 0.16;
  const INT = 0.12;
  // exterior shell
  wallX(b, 0, -0.08, 12.78, EXT, W0, W1);
  wallZ(b, 0, -6.23, 0.08, EXT, W0, W1);
  wallX(b, -6.15, -0.08, 0.88, EXT, W0, W1);
  wallZ(b, 0.8, -9.43, -6.15, EXT, W0, W1);
  wallX(b, -9.35, 0.72, 5.63, EXT, W0, W1);
  wallZ(b, 5.55, -10.48, -9.35, EXT, W0, W1);
  wallX(b, -10.4, 5.47, 9.63, EXT, W0, W1);
  wallZ(b, 9.55, -10.48, -6.15, EXT, W0, W1);
  wallX(b, -6.15, 9.55, 12.78, EXT, W0, W1);
  wallZ(b, 12.7, -4.72, 0.08, EXT, W0, W1);
  wallZ(b, 12.7, -6.23, -5.62, EXT, W0, W1);

  // interior partitions
  // west spine x=3.75 with three door openings
  for (const [z1, z2] of [
    [-9.35, -6.95],
    [-6.15, -5.25],
    [-4.45, -3.35],
    [-2.55, 0.02],
  ]) {
    wallZ(b, 3.75, z1, z2, INT, W0, W1);
  }
  wallX(b, -6.15, 0.08, 3.81, INT, W0, W1);
  wallX(b, -4.11, 0.08, 3.81, INT, W0, W1);
  wallX(b, -6.15, 3.69, 5.61, INT, W0, W1);
  // guest bath east wall x=5.55 with door gap
  wallZ(b, 5.55, -9.35, -7.45, INT, W0, W1);
  wallZ(b, 5.55, -6.65, -6.15, INT, W0, W1);
  // kitchen / dining partition z=-8.32 with sliding-door opening
  wallX(b, -8.32, 5.49, 6.7, INT, W0, W1);
  wallX(b, -8.32, 8.35, 9.63, INT, W0, W1);
  // east wing: entry opens to dining; south bedroom has a door from living
  wallZ(b, 9.63, -4.62, -4.35, INT, W0, W1);
  wallZ(b, 9.63, -3.55, 0.02, INT, W0, W1);
  wallX(b, -4.62, 9.57, 12.62, INT, W0, W1);
  // south bedroom / balcony wall with sliding door
  wallX(b, -1.5, 9.57, 10.15, INT, W0, W1);
  wallX(b, -1.5, 11.35, 12.62, INT, W0, W1);

  // bronze portal frames around openings
  openingFrameZ(b, 3.75, -6.95, -6.15, INT); // 北次卧
  openingFrameZ(b, 3.75, -5.25, -4.45, INT); // 主卫
  openingFrameZ(b, 3.75, -3.35, -2.55, INT); // 主卧
  openingFrameZ(b, 5.55, -7.45, -6.65, INT); // 客卫
  openingFrameZ(b, 9.63, -4.35, -3.55, INT); // 南次卧
  openingFrameZ(b, 12.7, -5.62, -4.72, EXT); // 入户门

  // sliding doors
  slidingDoorX(b, -8.32, 6.7, 8.35, FLOOR + 0.012, 2.25, 'left');
  slidingDoorX(b, -1.5, 10.15, 11.35, FLOOR + 0.012, 2.24, 'right');

  // recessed bronze threshold strips at the open kitchen / living thresholds
  b.frame(0, 0, 0);
  b.box('bronze', 3.8, 0.006, 0.035, 7.6, FLOOR + 0.001, -8.32);
  b.box('bronze', 3.8, 0.006, 0.025, 7.6, FLOOR + 0.001, -6.14);
  b.box('bronze', 0.03, 0.006, 1.3, 9.63, FLOOR + 0.001, -5.38);
}
