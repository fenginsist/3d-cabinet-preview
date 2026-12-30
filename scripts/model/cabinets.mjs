import { FLOOR, TOE, CAB_H } from './builder.mjs';

const F = FLOOR;
const T = F + CAB_H; // top of full-height cabinetry (2.734m)
const BT = F + TOE; // top of recessed toe kick
const PI = Math.PI;

export const CABINETS = [
  {
    id: 'cab_01_entry',
    slug: 'entry',
    category: '玄关',
    name: '玄关柜',
    room: '玄关 · 入户',
    tagline: '悬浮换鞋凳 + 通顶收纳 + 长虹玻璃展示塔',
    size: '2.68m 宽 × 0.40m 深 × 2.70m 高',
    area: '占地约 1.07 ㎡',
    finish: '暖胡桃木 · 奶油白哑光烤漆 · 古铜金属 · 长虹玻璃',
    features: ['悬浮换鞋凳，底部留空可放常穿鞋', '开放格内嵌 3000K 灯带，可放香氛与钥匙托盘', '通顶高柜 + 长虹玻璃展示塔，收纳与展示兼顾'],
    view: 'entry',
  },
  {
    id: 'cab_02_sideboard',
    slug: 'sideboard',
    category: '餐厨',
    name: '餐边柜',
    room: '餐厅',
    tagline: '岩板台面 + 发光开放格 + 长虹玻璃吊柜',
    size: '1.82m 宽 × 0.42m 深 × 2.70m 高',
    area: '占地约 0.76 ㎡',
    finish: '暖胡桃木 · 鱼肚白岩板 · 橡木格栅 · 长虹玻璃',
    features: ['鱼肚白岩板台面，可作咖啡 / 水吧操作台', '中部开放格配灯带，小家电即插即用', '上柜长虹玻璃门，杯具器皿透光不透影'],
    view: 'kitchen',
  },
  {
    id: 'cab_03_kitchen',
    slug: 'kitchen',
    category: '餐厨',
    name: '厨房橱柜',
    room: '厨房',
    tagline: 'L 形动线 + 嵌入式冰箱 + 蒸烤高柜',
    size: 'L 形：3.78m + 1.26m，深 0.60–0.64m，高 2.70m',
    area: '占地约 3.10 ㎡',
    finish: '奶油白哑光烤漆 · 暖胡桃木 · 鱼肚白岩板 · 古铜金属',
    features: ['洗—切—炒 L 形动线：西侧水槽、北侧灶台', '烟机嵌入吊柜，吊柜底与烟机下均设灯带', '嵌入式冰箱 + 蒸烤一体高柜，立面完整统一'],
    view: 'kitchen',
  },
  {
    id: 'cab_04_tv_wall',
    slug: 'tv-wall',
    category: '客厅',
    name: '客厅电视墙',
    room: '客厅',
    tagline: '胡桃木格栅 + 悬浮岩板地柜 + 展示立柜',
    size: '3.70m 宽 × 0.48m 深 × 2.70m 高',
    area: '占地约 1.78 ㎡',
    finish: '暖胡桃木格栅 · 劳伦黑金岩板 · 古铜金属 · 长虹玻璃',
    features: ['通顶胡桃木格栅打底，隐形灯带洗墙', '悬浮地柜四抽 + 岩板台面，扫地机器人可进', '左开放格、右长虹玻璃展示柜，不对称构图'],
    view: 'living',
  },
  {
    id: 'cab_05_master',
    slug: 'master',
    category: '卧室',
    name: '主卧衣柜 · 飘窗柜 · 梳妆台',
    room: '主卧',
    tagline: '一门到顶衣柜 + 南向飘窗软垫柜 + 悬浮梳妆台',
    size: '衣柜 2.36m / 飘窗柜 3.14m / 梳妆台 1.42m，高 2.70m',
    area: '柜体投影约 3.55 ㎡',
    finish: '奶油白烤漆 · 暖胡桃木 · 米白亚麻 · 古铜金属',
    features: ['五门通顶衣柜，中部一扇长虹玻璃展示门', '南向飘窗柜做抽屉 + 亚麻软垫，兼得收纳与休闲', '悬浮梳妆台配圆镜背光，不占地面、易打理'],
    view: 'master',
  },
  {
    id: 'cab_06_north_bedroom',
    slug: 'north-bedroom',
    category: '卧室',
    name: '北次卧衣柜 · 书桌',
    room: '北次卧',
    tagline: '衣柜 + 书桌 + 吊柜一体化',
    size: '衣柜 2.55m / 书桌 2.06m，高 2.70m',
    area: '柜体投影约 2.65 ㎡',
    finish: '自然橡木 · 奶油白烤漆 · 烟熏橡木 · 长虹玻璃',
    features: ['衣柜与书桌围合出安静的学习角', '书桌上方木格栅背板 + 吊柜底灯带', '吊柜左玻璃门、右烤漆门，藏露有度'],
    view: 'north-bedroom',
  },
  {
    id: 'cab_07_south_bedroom',
    slug: 'south-bedroom',
    category: '卧室',
    name: '南次卧衣柜 · 书桌',
    room: '南次卧',
    tagline: '奶油白 + 橡木拼色衣柜，悬浮书桌靠窗采光',
    size: '衣柜 2.60m / 书桌 1.84m，高 2.70m',
    area: '柜体投影约 2.60 ㎡',
    finish: '奶油白烤漆 · 自然橡木 · 鱼肚白岩板 · 古铜金属',
    features: ['衣柜五门到顶，橡木与奶油白跳色 + 一扇玻璃门', '悬浮书桌左设抽屉柜，腿部空间更宽裕', '吊柜三色门板延续衣柜语言，整体感强'],
    view: 'south-bedroom',
  },
  {
    id: 'cab_08_balcony',
    slug: 'balcony',
    category: '阳台',
    name: '阳台洗衣柜',
    room: '南次卧生活阳台',
    tagline: '洗衣机 + 洗手池 + 通顶吊柜',
    size: '1.28m 宽 × 0.62m 深 × 2.70m 高',
    area: '占地约 0.79 ㎡',
    finish: '奶油白烤漆 · 鱼肚白岩板 · 古铜金属 · 拉丝不锈钢',
    features: ['洗衣机位与洗手池并排，上方岩板台面连成一体', '通顶吊柜收纳洗衣液、清洁工具与囤货', '柜底灯带 + 岩板背板，暗角也不显压抑'],
    view: 'balcony',
  },
  {
    id: 'cab_09_master_bath',
    slug: 'master-bath',
    category: '卫浴',
    name: '主卫浴室柜',
    room: '主卫',
    tagline: '悬浮双抽浴室柜 + 台上盆 + 背光圆镜',
    size: '1.50m 宽 × 0.52m 深，高柜 2.70m',
    area: '占地约 0.78 ㎡',
    finish: '暖胡桃木 · 鱼肚白岩板 · 釉面白陶 · 拉丝香槟金',
    features: ['悬浮柜体离地 0.38m，底部灯带 + 防潮好清洁', '双抽屉 + 岩板台面，台上盆与墙排龙头', '一侧通顶高柜收纳浴巾与囤货，圆镜带背光'],
    view: 'bath',
  },
  {
    id: 'cab_10_guest_bath',
    slug: 'guest-bath',
    category: '卫浴',
    name: '客卫浴室柜',
    room: '客卫',
    tagline: '橡木悬浮浴室柜 + 镜柜',
    size: '1.35m 宽 × 0.48m 深 × 2.70m 高（镜柜到顶 2.06m）',
    area: '占地约 0.65 ㎡',
    finish: '自然橡木 · 鱼肚白岩板 · 灰杏色饰面 · 银镜',
    features: ['悬浮双抽 + 台上盆，墙排龙头释放台面', '镜柜到顶，瓶罐全部收进镜后', '底部灯带 + 台下留空，小卫生间也显轻盈'],
    view: 'bath',
  },
];

// ---------------------------------------------------------------------------
// shared joinery helpers (all coordinates local: u along wall, y absolute, v out)
// ---------------------------------------------------------------------------

function toe(b, u0, W, vBack, vFront) {
  b.box('blackMetal', W, TOE, vFront - vBack, u0 + W / 2, F + TOE / 2, (vBack + vFront) / 2);
}

function shadow(b, u0, W, y0, y1, vFront) {
  b.box('blackMetal', W, y1 - y0, 0.006, u0 + W / 2, (y0 + y1) / 2, vFront - 0.026);
}

/** Cabinet carcass box sitting 10mm off the wall and behind the door fronts. */
function carcass(b, mat, u0, W, y0, y1, vFront, opt = {}) {
  const back = opt.back ?? 0.012;
  const frontGap = opt.frontGap ?? 0.028;
  const depth = vFront - back - frontGap;
  b.box(mat, W, y1 - y0, depth, u0 + W / 2, (y0 + y1) / 2, back + depth / 2, { r: opt.r ?? 0, uv: opt.uv });
}

function door(b, mat, u0, y0, w, h, vFront, opt = {}) {
  const t = opt.t ?? 0.022;
  b.box(mat, w, h, t, u0 + w / 2, y0 + h / 2, vFront - t / 2, { r: opt.r ?? 0.0035, seg: 2, uv: opt.uv, ou: opt.ou, ov: opt.ov });
  if (opt.handle) {
    const hd = opt.handle;
    const sideOffset = hd.side === 'left' ? -(w / 2 - 0.052) : hd.side === 'right' ? w / 2 - 0.052 : 0;
    b.handle(hd.mat ?? 'brass', u0 + w / 2 + sideOffset, y0 + h / 2 + (hd.dy ?? 0), vFront, hd.len ?? Math.min(0.34, h * 0.42), false, {
      radius: hd.radius ?? 0.0075,
      offset: hd.offset ?? 0.032,
    });
  }
}

function knob(b, u, y, vFront, mat = 'brass') {
  b.cyl(mat, 0.005, 0.005, 0.024, u, y, vFront + 0.012, { rx: PI / 2, seg: 10 });
  b.cyl(mat, 0.013, 0.011, 0.012, u, y, vFront + 0.026, { rx: PI / 2, seg: 16 });
}

function drawerFront(b, mat, u0, y0, w, h, vFront, opt = {}) {
  const t = opt.t ?? 0.022;
  b.box(mat, w, h, t, u0 + w / 2, y0 + h / 2, vFront - t / 2, { r: opt.r ?? 0.0035, seg: 2, uv: opt.uv });
  if (opt.handle !== false) {
    const hd = opt.handle || {};
    b.handle(hd.mat ?? 'brass', u0 + w / 2 + (hd.du ?? 0), y0 + h / 2 + (hd.dy ?? h / 2 - 0.055), vFront, hd.len ?? Math.min(0.32, w * 0.6), true, {
      radius: hd.radius ?? 0.0075,
      offset: hd.offset ?? 0.032,
    });
  }
}

function drawerStack(b, mat, u0, y0, W, H, n, vFront, opt = {}) {
  const gap = 0.006;
  const edge = 0.004;
  const h = (H - edge * 2 - (n - 1) * gap) / n;
  for (let i = 0; i < n; i++) {
    drawerFront(b, mat, u0, y0 + edge + i * (h + gap), W, h, vFront, opt);
  }
}

/** Slim aluminium-framed LED shelf light under a shelf. */
function shelfLed(b, u, y, v, len) {
  b.led(u, y, v, len, { t: 0.016 });
}

// ---------------------------------------------------------------------------
// 01 · 玄关柜
// ---------------------------------------------------------------------------
function entryCabinet(b) {
  b.group('cab_01_entry', { cabinetId: 'cab_01_entry', slug: 'entry', label: '玄关柜' });
  b.frame(9.78, -6.07, 0); // faces south; u runs west -> east
  const W = 2.68;
  const D = 0.4;
  const a = 0; // tall storage
  const A = 0.9;
  const c0 = 0.9; // bench + niche
  const C = 0.9;
  const c1 = 1.8; // display tower
  const C2 = 0.88;

  // toe kick
  b.box('blackMetal', W, TOE, D - 0.09, W / 2, F + TOE / 2, 0.055 + (D - 0.09) / 2);
  // thin plinth reveal at the base of the tall units
  b.box('bronze', W, 0.012, 0.012, W / 2, F + TOE + 0.004, D - 0.058);

  // --- A: handleless tall storage, two cream doors ---------------------------
  carcass(b, 'cream', a, A, BT, T, D);
  shadow(b, a, A, BT + 0.004, T - 0.004, D);
  const aw = (A - 0.006) / 2;
  const ah = T - BT - 0.008;
  door(b, 'cream', a, BT + 0.004, aw, ah, D, {
    handle: { side: 'right', dy: 0.58, len: 0.82 },
  });
  door(b, 'cream', a + aw + 0.006, BT + 0.004, aw, ah, D, {
    handle: { side: 'left', dy: 0.58, len: 0.82 },
  });
  // fine bronze inlay on the outer edge
  b.box('brass', 0.012, ah - 0.2, 0.006, a + 0.03, BT + 0.004 + ah / 2, D + 0.002, { r: 0.002 });

  // --- C: display tower ------------------------------------------------------
  const cx = c1 + C2 / 2;
  const cH = T - BT;
  // interior shell
  b.box('smokedOak', C2, cH, 0.022, cx, BT + cH / 2, 0.038, { uv: [1.5, 1.0] });
  b.box('cream', 0.022, cH, D - 0.06, c1 + 0.011, BT + cH / 2, 0.06 + (D - 0.06) / 2);
  b.box('cream', 0.022, cH, D - 0.06, c1 + C2 - 0.011, BT + cH / 2, 0.06 + (D - 0.06) / 2);
  b.box('cream', C2 - 0.044, 0.022, D - 0.07, cx, BT + 0.011, 0.06 + (D - 0.07) / 2);
  b.box('cream', C2 - 0.044, 0.022, D - 0.08, cx, T - 0.011, 0.06 + (D - 0.08) / 2);
  const shelfC = [0.72, 1.3, 1.88, 2.44];
  for (const sy of shelfC) {
    b.box('walnut', C2 - 0.05, 0.03, D - 0.12, cx, sy, 0.065 + (D - 0.12) / 2, { r: 0.004, uv: [1.4, 0.35] });
    shelfLed(b, cx, sy - 0.021, D - 0.105, C2 - 0.14);
  }
  shelfLed(b, cx, T - 0.036, D - 0.1, C2 - 0.14);
  // glass doors
  const gw = (C2 - 0.006) / 2;
  const gy0 = BT + 0.006;
  const gh = T - gy0 - 0.006;
  b.flutedGlass(c1 + 0.002, gy0, gw, gh, D, { cols: 1, frameW: 0.014, depth: 0.028, ribStep: 0.03 });
  b.flutedGlass(c1 + 0.004 + gw, gy0, gw, gh, D, { cols: 1, frameW: 0.014, depth: 0.028, ribStep: 0.03 });
  b.handle('brass', c1 + 0.002 + gw - 0.046, F + 1.24, D, 0.62, false, { radius: 0.008, offset: 0.036 });
  b.handle('brass', c1 + 0.004 + gw + 0.046, F + 1.24, D, 0.62, false, { radius: 0.008, offset: 0.036 });
  // objects inside the tower
  b.vase('ceramic', [
    [0.045, 0],
    [0.06, 0.02],
    [0.072, 0.09],
    [0.052, 0.17],
    [0.035, 0.215],
    [0.043, 0.235],
  ], cx - 0.14, shelfC[0] + 0.015, 0.2, { thickness: 0.009 });
  b.books(cx + 0.14, shelfC[0] + 0.015, 0.2, 2, { w: 0.2, d: 0.15, rot: 0.2 });
  b.vase('ceramicTaupe', [
    [0.05, 0],
    [0.082, 0.04],
    [0.09, 0.1],
    [0.045, 0.2],
    [0.032, 0.27],
    [0.036, 0.29],
  ], cx - 0.05, shelfC[1] + 0.015, 0.2, { thickness: 0.01 });
  b.vase('ceramicGreen', [
    [0.04, 0],
    [0.075, 0.035],
    [0.08, 0.08],
    [0.05, 0.13],
    [0.034, 0.15],
  ], cx + 0.16, shelfC[2] + 0.015, 0.2, { thickness: 0.009 });
  b.books(cx - 0.12, shelfC[2] + 0.015, 0.2, 2, { w: 0.2, d: 0.15, rot: -0.15 });

  // --- B: bench / niche zone -------------------------------------------------
  const midU = c0 + C / 2;
  const bodyV = 0.24;
  // base drawer carcass
  carcass(b, 'walnut', c0 + 0.002, C - 0.004, BT, F + 0.46, D - 0.02);
  shadow(b, c0 + 0.002, C - 0.004, BT + 0.004, F + 0.456, D - 0.02);
  // two walnut push-open drawers under the bench
  const dw = (C - 0.004 - 0.006) / 2;
  const dy0 = BT + 0.006;
  const dH = F + 0.46 - dy0 - 0.008;
  drawerFront(b, 'walnut', c0 + 0.002, dy0 + 0.004, dw, dH, D - 0.02, { handle: false, uv: [1.1, 0.35] });
  drawerFront(b, 'walnut', c0 + 0.002 + dw + 0.006, dy0 + 0.004, dw, dH, D - 0.02, { handle: false, uv: [1.1, 0.35] });
  // finger-pull grooves under the bench slab
  b.box('bronze', C - 0.08, 0.008, 0.012, midU, F + 0.462, D - 0.008);

  // bench slab + linen seat pad
  b.box('walnut', C + 0.004, 0.04, D + 0.012, midU, F + 0.48, (D + 0.012) / 2, { r: 0.01, seg: 2, uv: [1.8, 0.3] });
  b.box('linenLight', C - 0.1, 0.082, 0.34, midU, F + 0.5 + 0.041, 0.215, { r: 0.03, seg: 3, uv: [2.2, 0.7] });
  // a single oatmeal scatter cushion leaning on the tower
  b.box('linen', 0.36, 0.32, 0.1, c0 + C - 0.27, F + 0.5 + 0.082 + 0.135, 0.16, { r: 0.048, seg: 3, rx: -0.24, ry: -0.12, uv: [1.2, 1.0] });

  // full-height slatted walnut niche back
  const nb0 = F + 0.58;
  const nbTop = 2.02;
  b.box('smokedOak', C - 0.01, nbTop - nb0, 0.02, midU, (nb0 + nbTop) / 2, 0.028, { uv: [1.5, 0.8] });
  const slatN = Math.floor((C - 0.06) / 0.042);
  const sStep = (C - 0.06) / slatN;
  for (let i = 0; i < slatN; i++) {
    b.box('walnut', sStep * 0.64, nbTop - nb0 - 0.02, 0.016, c0 + 0.03 + (i + 0.5) * sStep, (nb0 + nbTop) / 2, 0.044, {
      r: 0.005,
      seg: 1,
      ou: (i * 0.173) % 0.7,
      uv: [0.32, 1.0],
    });
  }
  // floating shelf in the niche
  const shelfY = 1.36;
  b.box('walnut', C - 0.04, 0.032, 0.3, midU, shelfY, 0.05 + 0.15, { r: 0.007, seg: 2, uv: [1.8, 0.3] });
  shelfLed(b, midU, shelfY - 0.022, 0.315, C - 0.12);
  // upper cabinets with under-cabinet LED
  carcass(b, 'cream', c0 + 0.003, C - 0.006, nbTop, T, D);
  shadow(b, c0 + 0.003, C - 0.006, nbTop + 0.002, T - 0.004, D);
  const uw = (C - 0.006 - 0.006) / 2;
  const uh = T - nbTop - 0.008;
  door(b, 'cream', c0 + 0.003, nbTop + 0.004, uw, uh, D);
  door(b, 'cream', c0 + 0.003 + uw + 0.006, nbTop + 0.004, uw, uh, D);
  b.handle('brass', c0 + 0.003 + uw / 2, nbTop + 0.078, D, 0.2, true, { radius: 0.007, offset: 0.03 });
  b.handle('brass', c0 + 0.003 + uw + 0.006 + uw / 2, nbTop + 0.078, D, 0.2, true, { radius: 0.007, offset: 0.03 });
  shelfLed(b, midU, nbTop - 0.018, 0.305, C - 0.12);

  // styling: branch vase + books + bowl on the niche shelf
  b.vase('ceramic', [
    [0.05, 0],
    [0.07, 0.025],
    [0.085, 0.1],
    [0.06, 0.18],
    [0.038, 0.215],
    [0.046, 0.24],
  ], c0 + 0.23, shelfY + 0.016, 0.17, { thickness: 0.008 });
  b.branches(c0 + 0.23, shelfY + 0.016 + 0.24, 0.17, { count: 5, height: 0.34 });
  b.books(c0 + 0.54, shelfY + 0.016, 0.18, 2, { w: 0.22, d: 0.16, rot: 0.12 });
  b.vessel('ceramicGreen', [
    [0.035, 0],
    [0.07, 0.03],
    [0.078, 0.06],
    [0.07, 0.075],
  ], c0 + 0.72, shelfY + 0.016, 0.2, { thickness: 0.012, seg: 28 });
  // tiny tray + keys on the bench
  b.box('stoneGrey', 0.24, 0.012, 0.15, c0 + 0.22, F + 0.5 + 0.082 + 0.006, 0.28, { r: 0.005 });
}

// ---------------------------------------------------------------------------
// 02 · 餐边柜
// ---------------------------------------------------------------------------
function sideboard(b) {
  b.group('cab_02_sideboard', { cabinetId: 'cab_02_sideboard', slug: 'sideboard', label: '餐边柜' });
  b.frame(9.48, -8.0, -PI / 2); // east wall of dining, faces west; u runs north -> south
  const W = 1.82;
  const D = 0.42;
  const A = 0.6; // glass tower
  const B = W - A; // sideboard run 1.22
  const FRONT = 0.4; // base cabinet fronts recessed behind the stone top

  // toe kick
  b.box('blackMetal', W, TOE, D - 0.1, W / 2, F + TOE / 2, 0.06 + (D - 0.1) / 2);
  b.box('bronze', W, 0.01, 0.01, W / 2, F + TOE + 0.003, D - 0.07);

  // --- tall display tower ----------------------------------------------------
  const backP = 0.036;
  b.box('smokedOak', A, T - BT, 0.022, A / 2, BT + (T - BT) / 2, backP, { uv: [1.2, 1.0] });
  b.box('walnut', 0.022, T - BT, D - 0.06, 0.011, BT + (T - BT) / 2, 0.06 + (D - 0.06) / 2);
  b.box('walnut', 0.022, T - BT, D - 0.06, A - 0.011, BT + (T - BT) / 2, 0.06 + (D - 0.06) / 2);
  b.box('walnut', A - 0.044, 0.024, D - 0.07, A / 2, BT + 0.012, 0.06 + (D - 0.07) / 2);
  b.box('walnut', A - 0.044, 0.024, D - 0.08, A / 2, T - 0.012, 0.06 + (D - 0.08) / 2);
  const shelves = [0.68, 1.26, 1.84, 2.42];
  for (const sy of shelves) {
    b.box('walnut', A - 0.05, 0.03, D - 0.11, A / 2, sy, 0.065 + (D - 0.11) / 2, { r: 0.004, uv: [1.3, 0.35] });
    shelfLed(b, A / 2, sy - 0.021, D - 0.095, A - 0.13);
  }
  shelfLed(b, A / 2, T - 0.036, D - 0.1, A - 0.13);
  b.flutedGlass(0.004, BT + 0.006, A - 0.008, T - BT - 0.012, D, { cols: 1, frameW: 0.016, depth: 0.028, ribStep: 0.03 });
  b.handle('brass', A - 0.052, F + 1.2, D, 0.52, false, { radius: 0.008, offset: 0.036 });
  // tower contents
  b.vase('ceramicTaupe', [
    [0.05, 0],
    [0.075, 0.03],
    [0.085, 0.1],
    [0.05, 0.2],
    [0.032, 0.255],
    [0.038, 0.275],
  ], A / 2, shelves[0] + 0.015, 0.18, { thickness: 0.009 });
  b.books(A / 2 - 0.02, shelves[1] + 0.015, 0.18, 3, { w: 0.2, d: 0.14, rot: 0.18 });
  b.vase('ceramic', [
    [0.035, 0],
    [0.062, 0.03],
    [0.062, 0.045],
    [0.05, 0.06],
  ], A / 2 + 0.02, shelves[2] + 0.015, 0.18, { thickness: 0.009 });
  b.vase('ceramicGreen', [
    [0.04, 0],
    [0.07, 0.03],
    [0.062, 0.07],
    [0.032, 0.1],
  ], A / 2, shelves[3] + 0.015, 0.18, { thickness: 0.008 });

  // --- base sideboard --------------------------------------------------------
  carcass(b, 'walnut', A + 0.002, B - 0.004, BT, F + 0.86, FRONT);
  shadow(b, A + 0.002, B - 0.004, BT + 0.004, F + 0.856, FRONT);
  const bw = (B - 0.004 - 0.006) / 2;
  const by0 = BT + 0.008;
  const bh = F + 0.86 - by0 - 0.008;
  door(b, 'walnut', A + 0.002, by0, bw, bh, FRONT, { handle: { side: 'right', dy: -0.06, len: 0.32 }, uv: [1.0, 0.7] });
  door(b, 'walnut', A + 0.002 + bw + 0.006, by0, bw, bh, FRONT, { handle: { side: 'left', dy: -0.06, len: 0.32 }, uv: [1.0, 0.7] });

  // stone top (top at F+0.90 = 0.90m absolute? keep 0.90 above finished floor -> y=0.934)
  const topY = F + 0.9;
  b.box('marbleWhite', B + 0.035, 0.04, D + 0.035, A + B / 2, topY - 0.02, (D + 0.035) / 2, { r: 0.012, seg: 2 });
  // white stone upstand / niche back
  b.box('marbleWhite', B - 0.004, 0.62, 0.02, A + B / 2, topY + 0.31, 0.024);

  // fluted oak niche backing above the stone upstand
  const nbY0 = topY + 0.0;
  const ubY = 1.56; // underside of upper cabinets (absolute-ish; relative to finished floor 1.526)
  // upper carcass shell (interior visible through glass)
  b.box('smokedOak', B - 0.008, T - ubY, 0.022, A + B / 2, ulerp(ubY, T), 0.036, { uv: [1.5, 0.7] });
  b.box('walnut', 0.02, T - ubY, D - 0.1, A + 0.012, ulerp(ubY, T), 0.06 + (D - 0.1) / 2);
  b.box('walnut', 0.02, T - ubY, D - 0.1, W - 0.012, ulerp(ubY, T), 0.06 + (D - 0.1) / 2);
  b.box('cream', B - 0.03, 0.02, D - 0.11, A + B / 2, T - 0.01, 0.06 + (D - 0.11) / 2);
  b.box('walnut', B - 0.03, 0.024, D - 0.13, A + B / 2, ubY + 0.012, 0.06 + (D - 0.13) / 2);
  const ushelf = 2.14;
  b.box('walnut', B - 0.05, 0.028, D - 0.16, A + B / 2, ushelf, 0.07 + (D - 0.16) / 2, { r: 0.004, uv: [1.2, 0.3] });
  shelfLed(b, A + B / 2, ushelf - 0.02, 0.31, B - 0.14);
  shelfLed(b, A + B / 2, T - 0.034, 0.31, B - 0.14);
  // three reeded glass doors
  const gu0 = A + 0.002;
  const gW = (B - 0.006) / 3;
  const gy0 = ubY + 0.004;
  const gh = T - gy0 - 0.006;
  for (let i = 0; i < 3; i++) {
    b.flutedGlass(gu0 + i * (gW + 0.001), gy0, gW - 0.001, gh, D, { cols: 1, frameW: 0.014, depth: 0.026, ribStep: 0.028 });
    knob(b, gu0 + i * (gW + 0.001) + 0.07, gy0 + 0.095, D);
  }
  shelfLed(b, A + B / 2, ubY - 0.014, 0.325, B - 0.16);
  // a couple of glass-ready objects
  b.vessel('ceramic', [
    [0.04, 0],
    [0.06, 0.03],
    [0.056, 0.075],
    [0.036, 0.1],
    [0.044, 0.115],
  ], A + 0.3, ushelf + 0.014, 0.19, { thickness: 0.008 });
  b.books(A + 0.78, ushelf + 0.014, 0.2, 2, { w: 0.18, d: 0.13, rot: -0.2 });

  // --- niche styling on the stone top ---------------------------------------
  const ctY = topY; // top of stone
  b.vase('ceramic', [
    [0.055, 0],
    [0.075, 0.025],
    [0.095, 0.11],
    [0.065, 0.2],
    [0.042, 0.24],
    [0.05, 0.265],
  ], A + 0.24, ctY, 0.2, { thickness: 0.009 });
  b.branches(A + 0.24, ctY + 0.265, 0.2, { count: 5, height: 0.42 });
  b.books(A + 0.76, ctY, 0.21, 3, { w: 0.23, d: 0.16, rot: 0.15 });
  b.vessel('ceramicDark', [
    [0.04, 0],
    [0.08, 0.025],
    [0.095, 0.055],
    [0.09, 0.075],
  ], A + 1.04, ctY, 0.23, { thickness: 0.012, seg: 30 });
  b.box('stoneGrey', 0.3, 0.012, 0.17, A + 0.68, ctY + 0.006, 0.16, { r: 0.005, ry: 0.12 });
}

function ulerp(a, b) {
  return (a + b) / 2;
}

// ---------------------------------------------------------------------------
// 03 · 厨房橱柜 (north run + west sink return)
// ---------------------------------------------------------------------------
function kitchen(b) {
  b.group('cab_03_kitchen', { cabinetId: 'cab_03_kitchen', slug: 'kitchen', label: '厨房橱柜' });

  // ===== north run =========================================================
  b.frame(5.66, -10.32, 0); // backs onto kitchen north wall, faces south
  const FRONT = 0.6; // base door plane
  const UPF = 0.4; // wall-cabinet door plane
  const COUNTER = F + 0.886; // top of countertop (0.92m above finished floor)
  const CTOP = 0.88; // underside of stone slab
  const UP0 = 1.56; // underside of wall cabinets
  const BASE_END = 2.54;
  const FY0 = F + 0.092;
  const FY1 = F + 0.846;
  const FH = FY1 - FY0;

  toe(b, 0, BASE_END, 0.06, FRONT - 0.01);
  // base carcass
  carcass(b, 'cream', 0, BASE_END, BT, CTOP, FRONT);
  shadow(b, 0, BASE_END, FY0, FY1, FRONT);

  // module A: 3 drawers
  drawerStack(b, 'cream', 0.004, FY0, 0.584, FH, 3, FRONT);
  // module B: door
  {
    const u0 = 0.594;
    const w = 0.474;
    const gap = 0.005;
    door(b, 'cream', u0, FY0 + 0.004, w, FH - 0.008, FRONT, {
      handle: { side: 'left', dy: FH / 2 - 0.145, len: 0.2 },
    });
  }
  // module C: 2 deep drawers under the hob
  drawerStack(b, 'cream', 1.074, FY0, 0.804, FH, 2, FRONT, { handle: { len: 0.4 } });
  // module D: two doors
  {
    const u0 = 1.884;
    const gap = 0.006;
    const w = (0.658 - gap) / 2;
    door(b, 'cream', u0, FY0 + 0.004, w, FH - 0.008, FRONT, {
      handle: { side: 'right', dy: FH / 2 - 0.14, len: 0.2 },
    });
    door(b, 'cream', u0 + w + gap, FY0 + 0.004, w, FH - 0.008, FRONT, {
      handle: { side: 'left', dy: FH / 2 - 0.14, len: 0.2 },
    });
  }

  // stone countertop (top = COUNTER)
  b.box('marbleWhite', BASE_END + 0.04, 0.04, 0.65, BASE_END / 2 + 0.01, CTOP + 0.02, 0.315, { r: 0.008, seg: 2 });
  // marble backsplash
  b.box('marbleWhite', BASE_END, UP0 - COUNTER, 0.022, BASE_END / 2, (UP0 + COUNTER) / 2, 0.014);

  // hob
  b.box('blackGlass', 0.74, 0.012, 0.46, 1.476, COUNTER + 0.006, 0.34, { r: 0.008, seg: 2 });
  for (const [ru, rv, rr] of [
    [1.3, 0.25, 0.072],
    [1.3, 0.43, 0.06],
    [1.64, 0.25, 0.06],
    [1.64, 0.43, 0.082],
  ]) {
    b.torus('steel', rr, 0.004, ru, COUNTER + 0.0135, rv, { rx: PI / 2, radialSeg: 6, tubularSeg: 28 });
  }
  // cast-iron pot on the hob
  {
    const pu = 1.64;
    const pv = 0.36;
    const py = COUNTER + 0.012;
    b.cyl('blackMetal', 0.105, 0.095, 0.085, pu, py + 0.0425, pv, { seg: 28 });
    b.cyl('blackMetal', 0.11, 0.108, 0.012, pu, py + 0.09, pv, { seg: 28 });
    b.sphere('blackMetal', 0.018, pu, py + 0.112, pv, { seg: 14, seg2: 8 });
    for (const s of [-1, 1]) {
      b.box('blackMetal', 0.05, 0.014, 0.024, pu + s * 0.125, py + 0.072, pv, { r: 0.006, seg: 1 });
    }
  }

  // wall cabinets left (cream)
  const UPW = T - UP0;
  carcass(b, 'cream', 0, 1.06, UP0, T, UPF);
  shadow(b, 0, 1.06, UP0 + 0.003, T - 0.003, UPF);
  {
    const w = (1.06 - 0.006) / 2;
    door(b, 'cream', 0.003, UP0 + 0.004, w, UPW - 0.008, UPF, {
      handle: { side: 'right', dy: -(UPW / 2) + 0.13, len: 0.22 },
    });
    door(b, 'cream', 0.003 + w + 0.006, UP0 + 0.004, w, UPW - 0.008, UPF, {
      handle: { side: 'left', dy: -(UPW / 2) + 0.13, len: 0.22 },
    });
  }
  shelfLed(b, 0.53, UP0 - 0.012, 0.33, 0.98);

  // hood + chimney
  b.box('blackMetal', 0.8, 0.1, 0.5, 1.46, 1.73, 0.25, { r: 0.008, seg: 2 });
  b.box('brass', 0.804, 0.012, 0.012, 1.46, 1.69, 0.502);
  b.box('bronze', 0.3, T - 1.78, 0.3, 1.46, (T + 1.78) / 2, 0.15, { r: 0.006, seg: 2 });
  b.led(1.46, 1.672, 0.43, 0.64, { t: 0.016 });

  // wall cabinets right (fluted glass, interior visible)
  {
    const u0 = 1.86;
    const W = 0.68;
    b.box('smokedOak', W, UPW, 0.022, u0 + W / 2, UP0 + UPW / 2, 0.034, { uv: [1.0, 0.8] });
    b.box('cream', 0.022, UPW, UPF - 0.075, u0 + 0.011, UP0 + UPW / 2, 0.06 + (UPF - 0.075) / 2);
    b.box('cream', 0.022, UPW, UPF - 0.075, u0 + W - 0.011, UP0 + UPW / 2, 0.06 + (UPF - 0.075) / 2);
    b.box('cream', W - 0.03, 0.022, UPF - 0.09, u0 + W / 2, T - 0.011, 0.06 + (UPF - 0.09) / 2);
    b.box('cream', W - 0.03, 0.022, UPF - 0.09, u0 + W / 2, UP0 + 0.011, 0.06 + (UPF - 0.09) / 2);
    const sy = 2.16;
    b.box('oak', W - 0.045, 0.028, UPF - 0.12, u0 + W / 2, sy, 0.06 + (UPF - 0.12) / 2, { r: 0.004, uv: [1.2, 0.3] });
    shelfLed(b, u0 + W / 2, sy - 0.02, UPF - 0.06, W - 0.14);
    shelfLed(b, u0 + W / 2, T - 0.036, 0.27, W - 0.14);
    const gw = (W - 0.004) / 2;
    const gy0 = UP0 + 0.004;
    const gh = UPW - 0.01;
    b.flutedGlass(u0 + 0.002, gy0, gw, gh, UPF, { cols: 1, frameW: 0.014, depth: 0.026, ribStep: 0.028 });
    b.flutedGlass(u0 + 0.002 + gw, gy0, gw, gh, UPF, { cols: 1, frameW: 0.014, depth: 0.026, ribStep: 0.028 });
    knob(b, u0 + 0.002 + gw - 0.07, gy0 + 0.085, UPF);
    knob(b, u0 + 0.002 + gw + 0.07, gy0 + 0.085, UPF);
    // cups / jars behind the glass
    b.vase('ceramic', [
      [0.035, 0],
      [0.05, 0.025],
      [0.05, 0.1],
      [0.04, 0.105],
    ], u0 + 0.2, sy + 0.014, 0.19, { thickness: 0.007 });
    b.vase('ceramicTaupe', [
      [0.035, 0],
      [0.05, 0.025],
      [0.05, 0.1],
      [0.04, 0.105],
    ], u0 + 0.49, sy + 0.014, 0.19, { thickness: 0.007 });
    shelfLed(b, u0 + W / 2, UP0 - 0.012, 0.33, W - 0.12);
  }

  // tall units: integrated fridge + oven tower
  // fridge column 2.54..3.24
  carcass(b, 'walnut', 2.54, 0.7, BT, T, FRONT, { frontGap: 0.03 });
  shadow(b, 2.54, 0.7, BT + 0.006, T - 0.006, FRONT);
  door(b, 'walnut', 2.544, BT + 0.006, 0.692, T - BT - 0.012, FRONT, {
    handle: { side: 'left', dy: 0.26, len: 1.0, radius: 0.0085, offset: 0.036 },
    uv: [1.25, 1.0],
  });
  // subtle integrated-fridge door split
  b.box('blackMetal', 0.68, 0.004, 0.008, 2.89, T - 0.72, FRONT + 0.001);

  // oven tower 3.24..3.78
  const T0 = 3.24;
  const TW = 0.54;
  const TF = 0.626;
  carcass(b, 'cream', T0, TW, BT, T, TF);
  shadow(b, T0, TW, BT + 0.004, T - 0.004, TF);
  // bottom drawers
  drawerStack(b, 'cream', T0 + 0.003, FY0, TW - 0.006, 0.734, 2, TF, { handle: { len: 0.28 } });
  // oven + combi oven fronts
  const ovenW = TW - 0.014;
  b.box('blackGlass', ovenW, 0.57, 0.03, T0 + TW / 2, 1.165, TF - 0.004, { r: 0.008, seg: 2 });
  b.handle('steel', T0 + TW / 2, 1.39, TF + 0.011, 0.44, true, { radius: 0.009, offset: 0.05 });
  b.box('steel', ovenW - 0.05, 0.008, 0.004, T0 + TW / 2, 1.2, TF + 0.013);
  b.box('led', 0.05, 0.01, 0.004, T0 + TW - 0.105, 1.42, TF + 0.013);
  b.box('blackGlass', ovenW, 0.3, 0.03, T0 + TW / 2, 1.615, TF - 0.004, { r: 0.008, seg: 2 });
  b.handle('steel', T0 + TW / 2, 1.71, TF + 0.011, 0.4, true, { radius: 0.008, offset: 0.046 });
  b.box('steel', ovenW - 0.08, 0.008, 0.004, T0 + TW / 2, 1.55, TF + 0.013);
  // top door
  {
    const u0 = T0 + 0.004;
    const uw = TW - 0.008;
    const topY0 = 1.782;
    door(b, 'cream', u0, topY0, uw, T - topY0 - 0.006, TF, {
      handle: { side: 'left', dy: -0.28, len: 0.22 },
    });
  }
  // fillers / end panel to dining wall
  b.box('cream', 0.02, T - F, FRONT - 0.01, 3.773, F + (T - F) / 2, (FRONT - 0.01) / 2);

  // countertop styling (cutting board + bowl of lemons + bottles)
  // cutting board leaning on the back splash at far left
  b.box('oak', 0.26, 0.34, 0.024, 0.2, COUNTER + 0.17, 0.085, { r: 0.015, seg: 2, rx: -0.13, uv: [0.7, 0.7] });
  b.cyl('blackMetal', 0.022, 0.022, 0.026, 0.2, COUNTER + 0.322, 0.052, { rx: PI / 2, seg: 16 });
  // oil bottle & salt jar
  b.vase('soap', [
    [0.035, 0],
    [0.037, 0.01],
    [0.037, 0.1],
    [0.018, 0.14],
    [0.018, 0.18],
  ], 0.42, COUNTER, 0.1, { thickness: 0.004, seg: 20 });
  b.cyl('brass', 0.02, 0.02, 0.02, 0.42, COUNTER + 0.19, 0.1, { seg: 16 });
  // bowl of lemons on module B
  b.vessel('ceramic', [
    [0.045, 0],
    [0.11, 0.025],
    [0.15, 0.06],
    [0.155, 0.085],
  ], 0.8, COUNTER, 0.3, { thickness: 0.012, seg: 32 });
  for (const [lu, lv, ly] of [
    [0.76, 0.28, 0.075],
    [0.84, 0.31, 0.07],
    [0.8, 0.36, 0.068],
    [0.8, 0.28, 0.125],
    [0.84, 0.35, 0.12],
    [0.77, 0.34, 0.12],
  ]) {
    b.sphere('lemon', 0.036, lu, COUNTER + ly, lv, { sx: 1.12, sy: 0.92, sz: 0.92, ry: lu * 7, seg: 14, seg2: 10 });
  }

  // ===== west sink return ====================================================
  b.frame(5.66, -8.44, PI / 2); // west wall, faces east; u runs south -> north
  const WW = 1.26;
  const WF = 0.6;
  toe(b, 0, WW, 0.06, WF - 0.01);
  carcass(b, 'cream', 0, WW, BT, CTOP, WF);
  shadow(b, 0, WW, FY0, FY1, WF);
  {
    const gap = 0.006;
    const w = (WW - gap) / 2;
    door(b, 'cream', 0.002, FY0 + 0.004, w - 0.002, FH - 0.008, WF, {
      handle: { side: 'right', dy: FH / 2 - 0.15, len: 0.22 },
    });
    door(b, 'cream', 0.002 + w + gap - 0.002, FY0 + 0.004, w - 0.002, FH - 0.008, WF, {
      handle: { side: 'left', dy: FH / 2 - 0.15, len: 0.22 },
    });
  }
  b.box('marbleWhite', WW + 0.035, 0.04, 0.65, WW / 2 + 0.005, CTOP + 0.02, 0.315, { r: 0.008, seg: 2 });
  b.box('marbleWhite', WW, UP0 - COUNTER, 0.022, WW / 2, (UP0 + COUNTER) / 2, 0.014);
  // undermount sink: rim + basin
  const su = 0.63;
  const sv = 0.33;
  const sw = 0.56;
  const sd = 0.42;
  b.box('basin', sw, 0.008, sd, su, COUNTER + 0.001, sv);
  b.box('blackMetal', sw - 0.055, 0.004, sd - 0.055, su, COUNTER + 0.006, sv);
  for (const s of [-1, 1]) {
    b.box('steel', 0.018, 0.008, sd + 0.018, su + s * (sw / 2 + 0.009), COUNTER + 0.005, sv, { r: 0.003 });
    b.box('steel', sw + 0.018, 0.008, 0.018, su, COUNTER + 0.005, sv + s * (sd / 2 + 0.009), { r: 0.003 });
  }
  // gooseneck brass tap
  {
    const riserU = su + 0.1;
    const tv = 0.1;
    b.cyl('brass', 0.016, 0.022, 0.04, riserU, COUNTER + 0.02, tv, { seg: 20 });
    b.cyl('brass', 0.013, 0.013, 0.25, riserU, COUNTER + 0.145, tv, { seg: 20 });
    b.torus('brass', 0.1, 0.013, su, COUNTER + 0.27, tv, { arc: PI, radialSeg: 10, tubularSeg: 30 });
    b.cyl('brass', 0.013, 0.013, 0.06, su - 0.1, COUNTER + 0.24, tv, { seg: 20 });
    b.cyl('brass', 0.016, 0.016, 0.02, su - 0.1, COUNTER + 0.205, tv, { seg: 20 });
    // mixer lever
    b.cyl('brass', 0.01, 0.01, 0.05, riserU, COUNTER + 0.085, tv + 0.035, { rx: PI / 2, seg: 14 });
    b.box('brass', 0.022, 0.012, 0.085, riserU + 0.03, COUNTER + 0.1, tv + 0.085, { r: 0.005, seg: 1, rz: 0.35 });
  }
  // dish soap + sponge on the sink return
  b.vase('soap', [
    [0.032, 0],
    [0.034, 0.008],
    [0.034, 0.07],
    [0.016, 0.1],
    [0.016, 0.13],
  ], 0.16, COUNTER, 0.14, { thickness: 0.004, seg: 18 });
  b.cyl('blackMetal', 0.018, 0.018, 0.018, 0.16, COUNTER + 0.138, 0.14, { seg: 14 });
}

// ---------------------------------------------------------------------------
// 04 · 客厅电视墙
// ---------------------------------------------------------------------------
function tvWall(b) {
  b.group('cab_04_tv_wall', { cabinetId: 'cab_04_tv_wall', slug: 'tv-wall', label: '客厅电视墙' });
  b.frame(3.82, -1.45, PI / 2); // living west wall, faces east; u runs south -> north
  const W = 3.7;
  const T0 = F + 0.02;
  const T1 = T;

  // slatted walnut feature wall
  b.box('smokedOak', W, T1 - T0, 0.02, W / 2, (T0 + T1) / 2, 0.017, { uv: [2.4, 1.0] });
  const n = 92;
  const step = W / n;
  for (let i = 0; i < n; i++) {
    b.box('walnut', step * 0.68, T1 - T0 - 0.012, 0.024, (i + 0.5) * step, (T0 + T1) / 2, 0.036, {
      r: 0.006,
      seg: 1,
      uv: [0.36, 1.0],
      ou: (i * 0.137) % 0.72,
    });
  }
  // top cove light
  shelfLed(b, 1.86, T1 - 0.035, 0.058, 2.44);

  // --- left open shelving ----------------------------------------------------
  const LU = 0.54;
  const LD = 0.34;
  const LO = 0.37; // outer v of side panels
  b.box('walnut', 0.03, T1 - T0, LD, 0.015, (T0 + T1) / 2, 0.048 + LD / 2, { r: 0.004, uv: [0.3, 1.0] });
  b.box('walnut', 0.03, T1 - T0, LD, LU - 0.015, (T0 + T1) / 2, 0.048 + LD / 2, { r: 0.004, uv: [0.3, 1.0] });
  b.box('walnut', LU - 0.036, 0.04, LD, LU / 2, T0 + 0.02, 0.048 + LD / 2, { r: 0.005, seg: 2, uv: [1.2, 0.25] });
  b.box('walnut', LU - 0.036, 0.04, LD, LU / 2, T1 - 0.02, 0.048 + LD / 2, { r: 0.005, seg: 2, uv: [1.2, 0.25] });
  const lShelves = [0.5, 0.95, 1.4, 1.85, 2.3].map((v) => F + v);
  for (const sy of lShelves) {
    b.box('walnut', LU - 0.036, 0.032, LD - 0.02, LU / 2, sy, 0.048 + (LD - 0.02) / 2, { r: 0.004, seg: 2, uv: [1.2, 0.25] });
    shelfLed(b, LU / 2, sy - 0.022, 0.355, LU - 0.14);
  }
  shelfLed(b, LU / 2, T1 - 0.055, 0.355, LU - 0.14);
  // shelf styling
  {
    const s0 = lShelves[0] + 0.016;
    b.books(0.25, s0, 0.2, 3, { w: 0.23, d: 0.16, rot: 0.1 });
    const s1 = lShelves[1] + 0.016;
    b.vase('ceramicTaupe', [
      [0.04, 0],
      [0.07, 0.03],
      [0.078, 0.09],
      [0.05, 0.17],
      [0.034, 0.21],
      [0.04, 0.23],
    ], 0.25, s1, 0.2, { thickness: 0.008 });
    const s2 = lShelves[2] + 0.016;
    b.vessel('ceramicGreen', [
      [0.035, 0],
      [0.075, 0.025],
      [0.083, 0.055],
      [0.075, 0.07],
    ], 0.27, s2, 0.21, { thickness: 0.012, seg: 28 });
    const s3 = lShelves[3] + 0.016;
    b.books(0.23, s3, 0.2, 2, { w: 0.21, d: 0.15, rot: -0.2 });
    b.books(0.25, s3 + 0.086, 0.2, 1, { w: 0.18, d: 0.14, rot: 0.25 });
    const s4 = lShelves[4] + 0.016;
    b.vase('ceramic', [
      [0.045, 0],
      [0.065, 0.03],
      [0.085, 0.1],
      [0.055, 0.18],
      [0.036, 0.205],
    ], 0.26, s4, 0.2, { thickness: 0.008 });
  }

  // --- floating console ------------------------------------------------------
  const CU0 = 0.6;
  const CU1 = 3.04;
  const CW = CU1 - CU0;
  const CB0 = F + 0.22;
  const CB1 = F + 0.6;
  // body + drawers
  b.box('smokedOak', CW, CB1 - CB0, 0.42, (CU0 + CU1) / 2, (CB0 + CB1) / 2, 0.05 + 0.21, { r: 0.008, seg: 2, uv: [1.8, 0.5] });
  shadow(b, CU0 + 0.01, CW - 0.02, CB0 + 0.008, CB1 - 0.012, 0.48);
  const dn = 4;
  const dw = (CW - 0.02 - (dn - 1) * 0.006) / dn;
  for (let i = 0; i < dn; i++) {
    drawerFront(b, 'walnut', CU0 + 0.01 + i * (dw + 0.006), CB0 + 0.012, dw, CB1 - CB0 - 0.03, 0.48, {
      handle: { dy: (CB1 - CB0 - 0.03) / 2 - 0.055, len: 0.28, radius: 0.007, offset: 0.03 },
      uv: [1.0, 0.35],
    });
  }
  // dark stone top
  b.box('marbleDark', CW + 0.06, 0.04, 0.48, (CU0 + CU1) / 2, CB1 + 0.02, 0.05 + 0.24, { r: 0.012, seg: 2 });
  shelfLed(b, (CU0 + CU1) / 2, CB0 - 0.014, 0.115, CW - 0.12, { t: 0.014 });

  // TV
  const tvU = 1.82;
  const tvY = 1.62;
  b.box('blackMetal', 1.8, 1.02, 0.036, tvU, tvY, 0.072, { r: 0.012, seg: 2 });
  b.box('tv', 1.748, 0.966, 0.006, tvU, tvY, 0.093);
  // small bronze logo bar under the screen
  b.box('bronze', 0.24, 0.018, 0.03, tvU, tvY - 0.535, 0.075, { r: 0.006, seg: 1 });

  // console styling
  const ctY = CB1 + 0.04;
  b.vase('ceramic', [
    [0.055, 0],
    [0.08, 0.03],
    [0.095, 0.12],
    [0.065, 0.22],
    [0.042, 0.26],
    [0.05, 0.285],
  ], 0.94, ctY, 0.25, { thickness: 0.009 });
  b.branches(0.94, ctY + 0.285, 0.25, { count: 5, height: 0.46 });
  b.books(1.38, ctY, 0.25, 3, { w: 0.26, d: 0.18, rot: 0.14 });
  b.vessel('ceramicDark', [
    [0.04, 0],
    [0.085, 0.025],
    [0.1, 0.06],
    [0.095, 0.08],
  ], 2.68, ctY, 0.24, { thickness: 0.012, seg: 30 });
  b.sphere('brass', 0.055, 2.3, ctY + 0.055, 0.22, { seg: 24, seg2: 16 });

  // --- right display cabinet -------------------------------------------------
  const RU = 3.1;
  const RW = 0.6;
  const RD = 0.4;
  const R0 = T0;
  b.box('smokedOak', RW, T1 - R0, 0.022, RU + RW / 2, (T1 + R0) / 2, 0.058, { uv: [1.1, 1.0] });
  b.box('walnut', 0.024, T1 - R0, RD - 0.06, RU + 0.012, (T1 + R0) / 2, 0.06 + (RD - 0.06) / 2, { r: 0.004, uv: [0.3, 1.0] });
  b.box('walnut', 0.024, T1 - R0, RD - 0.06, RU + RW - 0.012, (T1 + R0) / 2, 0.06 + (RD - 0.06) / 2, { r: 0.004, uv: [0.3, 1.0] });
  b.box('walnut', RW - 0.05, 0.024, RD - 0.075, RU + RW / 2, R0 + 0.012, 0.06 + (RD - 0.075) / 2);
  b.box('walnut', RW - 0.05, 0.024, RD - 0.075, RU + RW / 2, T1 - 0.012, 0.06 + (RD - 0.075) / 2);
  const rShelves = [0.55, 1.05, 1.55, 2.05, 2.5].map((v) => F + v);
  for (const sy of rShelves) {
    b.box('walnut', RW - 0.06, 0.03, RD - 0.12, RU + RW / 2, sy, 0.065 + (RD - 0.12) / 2, { r: 0.004, uv: [1.2, 0.3] });
    shelfLed(b, RU + RW / 2, sy - 0.021, 0.43, RW - 0.14);
  }
  shelfLed(b, RU + RW / 2, T1 - 0.036, 0.43, RW - 0.14);
  const rf = 0.445;
  const rgw = (RW - 0.008) / 2;
  for (let i = 0; i < 2; i++) {
    b.flutedGlass(RU + 0.004 + i * rgw, R0 + 0.008, rgw, T1 - R0 - 0.014, rf, { cols: 1, frameW: 0.014, depth: 0.026, ribStep: 0.028 });
  }
  b.handle('brass', RU + 0.004 + rgw - 0.045, F + 1.25, rf, 0.42, false, { radius: 0.007, offset: 0.032 });
  b.handle('brass', RU + 0.004 + rgw + 0.045, F + 1.25, rf, 0.42, false, { radius: 0.007, offset: 0.032 });
  // display objects
  {
    const y0 = rShelves[0] + 0.015;
    b.vase('ceramic', [
      [0.035, 0],
      [0.06, 0.03],
      [0.07, 0.09],
      [0.045, 0.16],
      [0.03, 0.18],
    ], RU + 0.25, y0, 0.22, { thickness: 0.007 });
    b.books(RU + 0.3, rShelves[1] + 0.015, 0.22, 3, { w: 0.2, d: 0.14, rot: 0.15 });
    b.vessel('ceramicGreen', [
      [0.035, 0],
      [0.065, 0.028],
      [0.07, 0.055],
      [0.062, 0.07],
    ], RU + 0.28, rShelves[2] + 0.015, 0.22, { thickness: 0.01, seg: 26 });
    b.vase('ceramicTaupe', [
      [0.035, 0],
      [0.055, 0.04],
      [0.05, 0.1],
      [0.03, 0.13],
    ], RU + 0.28, rShelves[3] + 0.015, 0.22, { thickness: 0.008 });
    b.vessel('ceramicDark', [
      [0.045, 0],
      [0.08, 0.025],
      [0.088, 0.05],
      [0.08, 0.06],
    ], RU + 0.3, rShelves[4] + 0.015, 0.22, { thickness: 0.01, seg: 26 });
  }
  // thin walnut side trim between slat panel and cabinet
  b.box('walnut', 0.03, T1 - T0, 0.44, RU - 0.03, (T1 + T0) / 2, 0.05 + 0.22, { r: 0.005, uv: [0.3, 1.0] });
}

// ---------------------------------------------------------------------------
// 05 · 主卧衣柜 + 飘窗柜 + 梳妆台
// ---------------------------------------------------------------------------
function masterBedroom(b) {
  b.group('cab_05_master', { cabinetId: 'cab_05_master', slug: 'master', label: '主卧衣柜·飘窗柜·梳妆台' });

  // ===== wardrobe along west wall ===========================================
  b.frame(0.11, -1.28, PI / 2); // faces east, u runs south -> north
  const W = 2.36;
  const D = 0.6;
  const cols = 5;
  const gap = 0.006;
  const cw = (W - (cols - 1) * gap) / cols;
  const cu = (i) => i * (cw + gap);
  const gy0 = BT + 0.006;
  const gh = T - gy0 - 0.006;

  toe(b, 0, W, 0.05, D - 0.04);
  b.box('bronze', W, 0.01, 0.01, W / 2, F + TOE + 0.003, D - 0.065);

  // two full carcass blocks, with an open display bay at column 2
  const glassU = cu(2);
  carcass(b, 'cream', 0.002, glassU - 0.002, BT, T, D);
  shadow(b, 0.002, glassU - 0.006, BT + 0.004, T - 0.004, D);
  const rightU = glassU + cw + gap;
  carcass(b, 'cream', rightU, W - rightU - 0.002, BT, T, D);
  shadow(b, rightU + 0.002, W - rightU - 0.006, BT + 0.004, T - 0.004, D);

  // cream doors 0,1
  door(b, 'cream', cu(0), gy0, cw, gh, D, { handle: { side: 'right', dy: 0.6, len: 0.78, radius: 0.008, offset: 0.036 } });
  door(b, 'cream', cu(1), gy0, cw, gh, D, { handle: { side: 'left', dy: 0.6, len: 0.78, radius: 0.008, offset: 0.036 } });
  // cream doors 3,4 (right of glass)
  door(b, 'cream', cu(3), gy0, cw, gh, D, { handle: { side: 'right', dy: 0.6, len: 0.78, radius: 0.008, offset: 0.036 } });
  door(b, 'cream', cu(4), gy0, cw, gh, D, { handle: { side: 'left', dy: 0.6, len: 0.78, radius: 0.008, offset: 0.036 } });

  // open display bay (column 2) with walnut interior
  {
    const u0 = glassU;
    const cx = u0 + cw / 2;
    b.box('smokedOak', cw, gh, 0.022, cx, gy0 + gh / 2, 0.036, { uv: [1.0, 1.0] });
    b.box('cream', 0.02, gh, D - 0.07, u0 + 0.01, gy0 + gh / 2, 0.06 + (D - 0.07) / 2);
    b.box('cream', 0.02, gh, D - 0.07, u0 + cw - 0.01, gy0 + gh / 2, 0.06 + (D - 0.07) / 2);
    b.box('cream', cw - 0.04, 0.02, D - 0.085, cx, gy0 + 0.01, 0.06 + (D - 0.085) / 2);
    b.box('cream', cw - 0.04, 0.02, D - 0.085, cx, gy0 + gh - 0.01, 0.06 + (D - 0.085) / 2);
    const sy = [F + 0.55, F + 1.15, F + 1.75, F + 2.35];
    for (const s of sy) {
      b.box('walnut', cw - 0.045, 0.03, D - 0.12, cx, s, 0.06 + (D - 0.12) / 2, { r: 0.004, uv: [1.2, 0.3] });
      shelfLed(b, cx, s - 0.021, D - 0.085, cw - 0.14);
    }
    shelfLed(b, cx, gy0 + gh - 0.035, D - 0.1, cw - 0.14);
    b.flutedGlass(u0 + 0.003, gy0, cw - 0.006, gh, D, { cols: 1, frameW: 0.016, depth: 0.028, ribStep: 0.028 });
    b.handle('brass', u0 + 0.052, F + 1.26, D, 0.66, false, { radius: 0.008, offset: 0.036 });
    // folded knitwear + storage boxes inside the bay
    const boxMats = ['linenLight', 'linen'];
    for (let i = 0; i < 3; i++) {
      b.box(boxMats[i % 2], 0.32, 0.1, 0.32, cx, sy[0] + 0.015 + 0.05 + i * 0.104, 0.27, { r: 0.028, seg: 2, uv: [1, 1] });
    }
    b.vase('ceramicTaupe', [
      [0.04, 0],
      [0.07, 0.03],
      [0.08, 0.09],
      [0.05, 0.18],
      [0.033, 0.215],
      [0.04, 0.235],
    ], cx, sy[1] + 0.015, 0.25, { thickness: 0.008 });
    b.branches(cx, sy[1] + 0.015 + 0.235, 0.25, { count: 4, height: 0.3 });
    b.books(cx, sy[2] + 0.015, 0.25, 3, { w: 0.24, d: 0.17, rot: 0.1 });
    b.box('linenLight', 0.32, 0.11, 0.34, cx, sy[3] + 0.015 + 0.055, 0.27, { r: 0.03, seg: 2, uv: [1, 1] });
    b.box('linen', 0.32, 0.1, 0.34, cx, sy[3] + 0.015 + 0.11 + 0.058, 0.27, { r: 0.03, seg: 2, uv: [1, 1] });
  }

  // ===== bay window bench along south wall ====================================
  b.frame(3.55, -0.1, PI); // south wall, faces north; u runs east -> west
  const BW = 3.12;
  const BTF = 0.46;
  const BB0 = F + 0.17;
  const BB1 = F + 0.46;
  // floating drawer body
  b.box('walnut', BW, BB1 - BB0 + 0.02, 0.41, BW / 2, (BB0 + BB1) / 2 + 0.01, 0.035 + 0.205, { r: 0.01, seg: 2, uv: [1.8, 0.4] });
  shadow(b, 0.005, BW - 0.01, BB0 + 0.004, BB1 - 0.006, BTF);
  {
    const n = 4;
    const dw = (BW - 0.01 - (n - 1) * 0.006) / n;
    const dy0 = BB0 + 0.01;
    const dh = BB1 - BB0 - 0.022;
    for (let i = 0; i < n; i++) {
      drawerFront(b, 'walnut', 0.005 + i * (dw + 0.006), dy0, dw, dh, BTF, {
        handle: { dy: dh / 2 - 0.05, len: 0.3, radius: 0.007, offset: 0.03 },
        uv: [1.0, 0.3],
      });
    }
  }
  shelfLed(b, BW / 2, BB0 - 0.014, 0.41, BW - 0.25, { t: 0.014 });
  // walnut top + two linen seat pads
  b.box('walnut', BW + 0.03, 0.045, 0.47, BW / 2, F + 0.4825, 0.035 + 0.235, { r: 0.012, seg: 2, uv: [2.0, 0.3] });
  const padY = F + 0.505 + 0.041;
  b.box('linenLight', 1.5, 0.082, 0.38, 0.79, padY, 0.235, { r: 0.03, seg: 3, uv: [2.0, 0.7] });
  b.box('linenLight', 1.5, 0.082, 0.38, 2.33, padY, 0.235, { r: 0.03, seg: 3, uv: [2.0, 0.7] });
  b.box('linen', 0.42, 0.3, 0.11, 2.68, padY + 0.04 + 0.135, 0.37, { r: 0.05, seg: 3, rx: -0.26, ry: 0.1, uv: [1.3, 1.0] });
  b.box('linen', 0.38, 0.28, 0.1, 2.3, padY + 0.04 + 0.125, 0.4, { r: 0.05, seg: 3, rx: -0.3, ry: -0.12, uv: [1.3, 1.0] });

  // ===== floating vanity on north wall =======================================
  b.frame(0.82, -4.04, 0); // faces south
  const VW = 1.38;
  const VF = 0.46;
  const VB0 = F + 0.57;
  const VB1 = F + 0.74;
  // floating walnut body
  b.box('walnut', VW, VB1 - VB0, 0.43, VW / 2, (VB0 + VB1) / 2, 0.03 + 0.215, { r: 0.012, seg: 2, uv: [1.6, 0.35] });
  shadow(b, 0.004, VW - 0.008, VB0 + 0.006, VB1 - 0.006, VF);
  {
    const dw = (VW - 0.008 - 0.006) / 2;
    drawerFront(b, 'walnut', 0.004, VB0 + 0.012, dw, VB1 - VB0 - 0.024, VF, {
      handle: { dy: (VB1 - VB0 - 0.024) / 2 - 0.048, len: 0.28, radius: 0.007, offset: 0.03 },
      uv: [1.0, 0.3],
    });
    drawerFront(b, 'walnut', 0.004 + dw + 0.006, VB0 + 0.012, dw, VB1 - VB0 - 0.024, VF, {
      handle: { dy: (VB1 - VB0 - 0.024) / 2 - 0.048, len: 0.28, radius: 0.007, offset: 0.03 },
      uv: [1.0, 0.3],
    });
  }
  shelfLed(b, VW / 2, VB0 - 0.012, 0.08, VW - 0.16, { axis: 'u', t: 0.014 });
  // white stone top
  b.box('marbleWhite', VW + 0.04, 0.042, 0.49, VW / 2 + 0.005, VB1 + 0.021, 0.02 + 0.245, { r: 0.012, seg: 2 });
  // round backlit mirror
  b.mirrorRound(VW / 2, F + 1.52, 0.05, 0.34);
  // vanity styling: small vase, tray with perfume bottles
  const vtY = VB1 + 0.042;
  b.vase('ceramic', [
    [0.04, 0],
    [0.06, 0.03],
    [0.065, 0.09],
    [0.042, 0.16],
    [0.03, 0.185],
  ], 0.22, vtY, 0.16, { thickness: 0.008 });
  b.branches(0.22, vtY + 0.185, 0.16, { count: 4, height: 0.27 });
  b.box('stoneGrey', 0.3, 0.012, 0.19, 1.05, vtY + 0.006, 0.23, { r: 0.006 });
  b.cyl('soap', 0.022, 0.026, 0.09, 0.98, vtY + 0.058, 0.22, { seg: 18 });
  b.cyl('brass', 0.017, 0.017, 0.022, 0.98, vtY + 0.115, 0.22, { seg: 16 });
  b.cyl('white', 0.024, 0.028, 0.055, 1.1, vtY + 0.042, 0.25, { seg: 18 });
  b.cyl('brass', 0.014, 0.014, 0.018, 1.1, vtY + 0.077, 0.25, { seg: 16 });
}

// ---------------------------------------------------------------------------
// 06 · 北次卧衣柜 + 书桌
// ---------------------------------------------------------------------------
function northBedroom(b) {
  b.group('cab_06_north_bedroom', { cabinetId: 'cab_06_north_bedroom', slug: 'north-bedroom', label: '北次卧衣柜·书桌' });

  // ===== wardrobe along west wall ===========================================
  b.frame(0.91, -6.55, PI / 2); // faces east; u runs south -> north
  const W = 2.55;
  const D = 0.58;
  const cols = 5;
  const gap = 0.005;
  const cw = (W - (cols - 1) * gap) / cols;
  const cu = (i) => i * (cw + gap);
  const gy0 = BT + 0.006;
  const gh = T - gy0 - 0.006;
  const glassU = cu(3);

  toe(b, 0, W, 0.05, D - 0.04);
  // carcass left block (cols 0-2) + right block (col 4 oak)
  carcass(b, 'cream', 0.002, glassU - 0.002, BT, T, D);
  shadow(b, 0.002, glassU - 0.006, BT + 0.004, T - 0.004, D);
  const rightU = glassU + cw + gap;
  carcass(b, 'cream', rightU, W - rightU - 0.002, BT, T, D);
  shadow(b, rightU + 0.002, W - rightU - 0.006, BT + 0.004, T - 0.004, D);

  door(b, 'cream', cu(0), gy0, cw, gh, D, { handle: { side: 'right', dy: 0.6, len: 0.72, radius: 0.008, offset: 0.036 } });
  door(b, 'cream', cu(1), gy0, cw, gh, D, { handle: { side: 'left', dy: 0.6, len: 0.72, radius: 0.008, offset: 0.036 } });
  door(b, 'cream', cu(2), gy0, cw, gh, D, { handle: { side: 'right', dy: 0.6, len: 0.72, radius: 0.008, offset: 0.036 } });
  door(b, 'oak', cu(4), gy0, cw, gh, D, { handle: { side: 'right', dy: 0.6, len: 0.72, radius: 0.008, offset: 0.036 }, uv: [1.0, 1.0] });

  // glass bay (col 3)
  {
    const u0 = glassU;
    const cx = u0 + cw / 2;
    b.box('smokedOak', cw, gh, 0.022, cx, gy0 + gh / 2, 0.036, { uv: [1.0, 1.0] });
    b.box('cream', 0.02, gh, D - 0.07, u0 + 0.01, gy0 + gh / 2, 0.06 + (D - 0.07) / 2);
    b.box('cream', 0.02, gh, D - 0.07, u0 + cw - 0.01, gy0 + gh / 2, 0.06 + (D - 0.07) / 2);
    b.box('cream', cw - 0.04, 0.02, D - 0.085, cx, gy0 + 0.01, 0.06 + (D - 0.085) / 2);
    b.box('cream', cw - 0.04, 0.02, D - 0.085, cx, gy0 + gh - 0.01, 0.06 + (D - 0.085) / 2);
    const sy = [F + 0.55, F + 1.15, F + 1.75, F + 2.35];
    for (const s of sy) {
      b.box('walnut', cw - 0.045, 0.03, D - 0.12, cx, s, 0.06 + (D - 0.12) / 2, { r: 0.004, uv: [1.2, 0.3] });
      shelfLed(b, cx, s - 0.021, D - 0.085, cw - 0.14);
    }
    shelfLed(b, cx, gy0 + gh - 0.035, D - 0.085, cw - 0.14);
    b.flutedGlass(u0 + 0.003, gy0, cw - 0.006, gh, D, { cols: 1, frameW: 0.016, depth: 0.028, ribStep: 0.028 });
    b.handle('brass', u0 + cw - 0.05, F + 1.25, D, 0.62, false, { radius: 0.008, offset: 0.036 });
    // storage boxes and books
    b.box('linenLight', 0.31, 0.1, 0.3, cx, sy[0] + 0.015 + 0.05, 0.26, { r: 0.028, seg: 2, uv: [1, 1] });
    b.box('linen', 0.31, 0.1, 0.3, cx, sy[0] + 0.015 + 0.05 + 0.104, 0.26, { r: 0.028, seg: 2, uv: [1, 1] });
    b.books(cx, sy[1] + 0.015, 0.25, 3, { w: 0.22, d: 0.16, rot: 0.1 });
    b.box('linenLight', 0.31, 0.11, 0.32, cx, sy[2] + 0.015 + 0.055, 0.26, { r: 0.03, seg: 2, uv: [1, 1] });
    b.vase('ceramicGreen', [
      [0.035, 0],
      [0.06, 0.03],
      [0.065, 0.075],
      [0.042, 0.13],
      [0.03, 0.155],
    ], cx, sy[3] + 0.015, 0.25, { thickness: 0.008 });
  }

  // ===== desk + overhead cabinets on north wall ==============================
  b.frame(1.6, -9.23, 0); // faces south
  const DW = 2.02;
  const DH = F + 0.76; // desk top height
  const DTOP = 0.045;
  const DVD = 0.55;

  // oak top
  b.box('oak', DW + 0.04, DTOP, DVD + 0.02, DW / 2 + 0.01, DH - DTOP / 2, DVD / 2, { r: 0.012, seg: 2, uv: [2.2, 0.4] });

  // right drawer pedestal
  const PU = 1.34;
  const PW = 0.66;
  const PDF = 0.54;
  toe(b, PU + 0.01, PW - 0.01, 0.03, PDF - 0.02);
  carcass(b, 'cream', PU, PW, BT, DH - DTOP, PDF);
  shadow(b, PU + 0.002, PW - 0.004, BT + 0.006, DH - DTOP - 0.006, PDF);
  {
    const d0 = BT + 0.008;
    const dH = DH - DTOP - 0.008 - d0 - 0.006;
    drawerStack(b, 'cream', PU + 0.003, d0, PW - 0.006, dH + 0.006, 2, PDF, { handle: { len: 0.3 } });
  }
  // slim black metal legs at the left end
  for (const lv of [0.075, PDF - 0.075]) {
    b.box('blackMetal', 0.03, DH - DTOP - F, 0.03, 0.055, (DH - DTOP + F) / 2, lv, { r: 0.004, seg: 1 });
  }
  b.box('blackMetal', 0.03, 0.03, PDF - 0.15, 0.055, F + 0.08, PDF / 2 - 0.01);
  // apron rail under top at the left
  b.box('oak', 1.28, 0.07, 0.025, 0.69, DH - DTOP - 0.035, 0.49, { uv: [1.8, 0.2] });

  // slatted oak backsplash panel
  const UP0 = 1.58;
  const UPH = T - UP0;
  const UPF = 0.35;
  const P0 = DH + 0.03;
  const P1 = UP0 - 0.015;
  b.box('smokedOak', DW, P1 - P0, 0.016, DW / 2, (P0 + P1) / 2, 0.028, { uv: [2.0, 0.5] });
  const pn = Math.floor(DW / 0.048);
  for (let i = 0; i < pn; i++) {
    b.box('oak', 0.03, P1 - P0 - 0.02, 0.018, (i + 0.5) * (DW / pn), (P0 + P1) / 2, 0.046, {
      r: 0.006,
      seg: 1,
      uv: [0.28, 0.5],
      ou: (i * 0.19) % 0.7,
    });
  }

  // overhead cabinets: left fluted glass (1.04), right cream doors (0.96)
  // left shell
  const L0 = 0.0;
  const LW = 1.04;
  b.box('smokedOak', LW, UPH - 0.004, 0.02, L0 + LW / 2, UP0 + UPH / 2, 0.032, { uv: [1.6, 0.8] });
  b.box('cream', 0.022, UPH, UPF - 0.075, L0 + 0.011, UP0 + UPH / 2, 0.06 + (UPF - 0.075) / 2);
  b.box('cream', 0.022, UPH, UPF - 0.075, L0 + LW - 0.011, UP0 + UPH / 2, 0.06 + (UPF - 0.075) / 2);
  b.box('cream', LW - 0.03, 0.022, UPF - 0.09, L0 + LW / 2, T - 0.011, 0.06 + (UPF - 0.09) / 2);
  b.box('cream', LW - 0.03, 0.02, UPF - 0.09, L0 + LW / 2, UP0 + 0.01, 0.06 + (UPF - 0.09) / 2);
  const lsy = 2.14;
  b.box('oak', LW - 0.045, 0.028, UPF - 0.12, L0 + LW / 2, lsy, 0.06 + (UPF - 0.12) / 2, { r: 0.004, uv: [1.4, 0.3] });
  shelfLed(b, L0 + LW / 2, lsy - 0.02, UPF - 0.07, LW - 0.14);
  shelfLed(b, L0 + LW / 2, T - 0.036, 0.26, LW - 0.14);
  {
    const gw = (LW - 0.006) / 2;
    for (let i = 0; i < 2; i++) {
      b.flutedGlass(L0 + 0.003 + i * (gw + 0.001), UP0 + 0.004, gw, UPH - 0.01, UPF, { cols: 1, frameW: 0.014, depth: 0.026, ribStep: 0.028 });
      knob(b, L0 + 0.003 + i * (gw + 0.001) + gw - 0.065, UP0 + 0.085, UPF);
    }
    b.box('linenLight', 0.3, 0.1, 0.25, L0 + 0.25, lsy + 0.015 + 0.05, 0.19, { r: 0.028, seg: 2, uv: [1, 1] });
    b.vase('ceramic', [
      [0.035, 0],
      [0.055, 0.03],
      [0.062, 0.08],
      [0.04, 0.14],
      [0.028, 0.165],
    ], L0 + 0.75, lsy + 0.015, 0.19, { thickness: 0.008 });
    b.books(L0 + 0.72, UP0 + 0.024, 0.19, 2, { w: 0.2, d: 0.14, rot: 0.15 });
  }
  shelfLed(b, 0.52, UP0 - 0.012, 0.29, 0.94);

  // right cream cabinets
  const R0 = 1.06;
  const RW = DW - R0;
  carcass(b, 'cream', R0, RW, UP0, T, UPF);
  shadow(b, R0 + 0.002, RW - 0.004, UP0 + 0.003, T - 0.003, UPF);
  {
    const w = (RW - 0.006) / 2;
    door(b, 'cream', R0 + 0.002, UP0 + 0.004, w, UPH - 0.008, UPF, {
      handle: { side: 'right', dy: -(UPH / 2) + 0.13, len: 0.2 },
    });
    door(b, 'cream', R0 + 0.002 + w + 0.006, UP0 + 0.004, w, UPH - 0.008, UPF, {
      handle: { side: 'left', dy: -(UPH / 2) + 0.13, len: 0.2 },
    });
  }
  shelfLed(b, R0 + RW / 2, UP0 - 0.012, 0.29, RW - 0.12);

  // desk styling: lamp, books, pencil cup
  const deskY = DH;
  b.books(0.72, deskY, 0.34, 2, { w: 0.24, d: 0.17, rot: -0.12 });
  b.cyl('ceramicTaupe', 0.036, 0.032, 0.095, 1.86, deskY + 0.0475, 0.17, { seg: 22 });
  for (const [dx, dz, lean] of [
    [-0.012, 0.005, 0.12],
    [0.008, -0.008, -0.1],
    [0.004, 0.014, 0.04],
  ]) {
    b.cyl('blackMetal', 0.0035, 0.0035, 0.17, 1.86 + dx, deskY + 0.15, 0.17 + dz, { rz: lean, rx: dz * 12, seg: 8 });
  }
  // simple articulated desk lamp at the left end
  deskLamp(b, 0.24, deskY, 0.2, 1.0);
}

function deskLamp(b, u, y, v, scale = 1) {
  const s = scale;
  b.cyl('blackMetal', 0.068 * s, 0.075 * s, 0.022 * s, u, y + 0.011 * s, v, { seg: 28 });
  b.cyl('brass', 0.009 * s, 0.009 * s, 0.3 * s, u, y + 0.17 * s, v, { seg: 14, rz: 0.12 });
  b.cyl('brass', 0.008 * s, 0.008 * s, 0.24 * s, u + 0.065 * s, y + 0.345 * s, v + 0.01 * s, { seg: 14, rz: 1.12 });
  // conical shade opening downward
  b.cyl('blackMetal', 0.032 * s, 0.082 * s, 0.105 * s, u + 0.16 * s, y + 0.36 * s, v + 0.01 * s, { seg: 28 });
  b.cyl('led', 0.058 * s, 0.058 * s, 0.006 * s, u + 0.16 * s, y + 0.305 * s, v + 0.01 * s, { seg: 24 });
}

export function buildCabinets(b) {
  entryCabinet(b);
  sideboard(b);
  kitchen(b);
  tvWall(b);
  masterBedroom(b);
  northBedroom(b);
  southBedroom(b);
  balconyCabinet(b);
  masterBath(b);
  guestBath(b);
}

// ---------------------------------------------------------------------------
// 07 · 南次卧衣柜 + 书桌
// ---------------------------------------------------------------------------
function southBedroom(b) {
  b.group('cab_07_south_bedroom', { cabinetId: 'cab_07_south_bedroom', slug: 'south-bedroom', label: '南次卧衣柜·书桌' });

  // ===== wardrobe along east wall ============================================
  b.frame(12.53, -4.46, -PI / 2); // faces west; u runs north -> south
  const W = 2.6;
  const D = 0.6;
  const cols = 5;
  const gap = 0.005;
  const cw = (W - (cols - 1) * gap) / cols;
  const cu = (i) => i * (cw + gap);
  const gy0 = BT + 0.006;
  const gh = T - gy0 - 0.006;
  const glassU = cu(4);
  const solidEnd = glassU - 0.002;

  toe(b, 0, W, 0.05, D - 0.04);
  b.box('bronze', W, 0.01, 0.01, W / 2, F + TOE + 0.003, D - 0.065);
  carcass(b, 'cream', 0.002, solidEnd - 0.002, BT, T, D);
  shadow(b, 0.002, solidEnd - 0.006, BT + 0.004, T - 0.004, D);

  const handleCfg = (side) => ({ side, dy: 0.6, len: 0.74, radius: 0.008, offset: 0.036 });
  door(b, 'oak', cu(0), gy0, cw, gh, D, { handle: handleCfg('right'), uv: [1.0, 1.0] });
  door(b, 'cream', cu(1), gy0, cw, gh, D, { handle: handleCfg('left') });
  door(b, 'cream', cu(2), gy0, cw, gh, D, { handle: handleCfg('left') });
  door(b, 'oak', cu(3), gy0, cw, gh, D, { handle: handleCfg('right'), uv: [1.0, 1.0] });

  // glass bay (col 4)
  {
    const u0 = glassU;
    const cx = u0 + cw / 2;
    b.box('smokedOak', cw, gh, 0.022, cx, gy0 + gh / 2, 0.036, { uv: [1.0, 1.0] });
    b.box('cream', 0.02, gh, D - 0.07, u0 + 0.01, gy0 + gh / 2, 0.06 + (D - 0.07) / 2);
    b.box('cream', 0.02, gh, D - 0.07, u0 + cw - 0.01, gy0 + gh / 2, 0.06 + (D - 0.07) / 2);
    b.box('cream', cw - 0.04, 0.02, D - 0.085, cx, gy0 + 0.01, 0.06 + (D - 0.085) / 2);
    b.box('cream', cw - 0.04, 0.02, D - 0.085, cx, gy0 + gh - 0.01, 0.06 + (D - 0.085) / 2);
    const sy = [F + 0.55, F + 1.15, F + 1.75, F + 2.35];
    for (const s of sy) {
      b.box('walnut', cw - 0.045, 0.03, D - 0.12, cx, s, 0.06 + (D - 0.12) / 2, { r: 0.004, uv: [1.2, 0.3] });
      shelfLed(b, cx, s - 0.021, D - 0.085, cw - 0.14);
    }
    shelfLed(b, cx, gy0 + gh - 0.035, D - 0.085, cw - 0.14);
    b.flutedGlass(u0 + 0.003, gy0, cw - 0.006, gh, D, { cols: 1, frameW: 0.016, depth: 0.028, ribStep: 0.028 });
    b.handle('brass', u0 + cw - 0.052, F + 1.26, D, 0.64, false, { radius: 0.008, offset: 0.036 });
    b.box('linenLight', 0.31, 0.11, 0.31, cx, sy[0] + 0.015 + 0.055, 0.26, { r: 0.03, seg: 2, uv: [1, 1] });
    b.books(cx, sy[1] + 0.015, 0.25, 3, { w: 0.22, d: 0.16, rot: 0.1 });
    b.vase('ceramicTaupe', [
      [0.04, 0],
      [0.065, 0.03],
      [0.075, 0.09],
      [0.05, 0.17],
      [0.033, 0.2],
      [0.04, 0.22],
    ], cx, sy[2] + 0.015, 0.25, { thickness: 0.008 });
    b.box('linen', 0.31, 0.1, 0.31, cx, sy[3] + 0.015 + 0.05, 0.26, { r: 0.03, seg: 2, uv: [1, 1] });
  }

  // ===== desk + overhead cabinets on west wall ===============================
  // West wall keeps the north wall (shared with the entry) clear, so the entry
  // cabinet stays visible from above and the desk gets softer side light.
  b.frame(9.7, -1.66, PI / 2); // west wall of south bedroom, faces east; u runs south -> north
  const DW = 1.8;
  const DH = F + 0.76;
  const DTOP = 0.045;
  const DVD = 0.54;
  b.box('oak', DW + 0.04, DTOP, DVD + 0.02, DW / 2 + 0.01, DH - DTOP / 2, DVD / 2, { r: 0.012, seg: 2, uv: [2.2, 0.4] });
  // drawer pedestal at the north end
  const PU = 1.16;
  const PW = 0.64;
  const PDF = 0.53;
  toe(b, PU, PW, 0.03, PDF - 0.02);
  carcass(b, 'cream', PU, PW, BT, DH - DTOP, PDF);
  shadow(b, PU + 0.002, PW - 0.004, BT + 0.006, DH - DTOP - 0.006, PDF);
  {
    const d0 = BT + 0.008;
    const dH = DH - DTOP - 0.008 - d0 - 0.006;
    drawerStack(b, 'cream', PU + 0.003, d0, PW - 0.006, dH + 0.006, 2, PDF, { handle: { len: 0.28 } });
  }
  // slim black metal legs at the south end
  for (const lv of [0.07, PDF - 0.07]) {
    b.box('blackMetal', 0.03, DH - DTOP - F, 0.03, 0.04, (DH - DTOP + F) / 2, lv, { r: 0.004, seg: 1 });
  }
  b.box('blackMetal', 0.03, 0.03, PDF - 0.14, 0.04, F + 0.08, PDF / 2 - 0.01);

  // slatted oak backsplash
  const UP0 = 1.6;
  const UPH = T - UP0;
  const UPF = 0.36;
  const P0 = DH + 0.03;
  const P1 = UP0 - 0.02;
  b.box('smokedOak', DW, P1 - P0, 0.016, DW / 2, (P0 + P1) / 2, 0.028, { uv: [2.0, 0.5] });
  const pn = Math.floor(DW / 0.048);
  for (let i = 0; i < pn; i++) {
    b.box('oak', 0.03, P1 - P0 - 0.02, 0.018, (i + 0.5) * (DW / pn), (P0 + P1) / 2, 0.046, {
      r: 0.006,
      seg: 1,
      uv: [0.28, 0.5],
      ou: (i * 0.23) % 0.7,
    });
  }

  // overhead: 3 doors — cream, oak, fluted glass, each 0.596 wide
  const n3 = 3;
  const g3 = 0.006;
  const w3 = (DW - (n3 - 1) * g3) / n3;
  // block 1: cols 0-1 (cream + oak)
  const B1W = w3 * 2 + g3;
  carcass(b, 'cream', 0, B1W, UP0, T, UPF);
  shadow(b, 0, B1W, UP0 + 0.003, T - 0.003, UPF);
  door(b, 'cream', 0.002, UP0 + 0.004, w3 - 0.002, UPH - 0.008, UPF, {
    handle: { side: 'right', dy: -(UPH / 2) + 0.13, len: 0.2 },
  });
  door(b, 'oak', w3 + g3 - 0.001, UP0 + 0.004, w3 - 0.002, UPH - 0.008, UPF, {
    handle: { side: 'left', dy: -(UPH / 2) + 0.13, len: 0.2 },
  });
  shelfLed(b, B1W / 2, UP0 - 0.012, 0.3, B1W - 0.12);

  // block 2: glass bay
  const G0 = B1W + g3;
  const GW = w3 - 0.002;
  b.box('smokedOak', GW, UPH - 0.004, 0.02, G0 + GW / 2, UP0 + UPH / 2, 0.032, { uv: [1.0, 0.8] });
  b.box('cream', 0.022, UPH, UPF - 0.075, G0 + 0.011, UP0 + UPH / 2, 0.06 + (UPF - 0.075) / 2);
  b.box('cream', 0.022, UPH, UPF - 0.075, G0 + GW - 0.011, UP0 + UPH / 2, 0.06 + (UPF - 0.075) / 2);
  b.box('cream', GW - 0.03, 0.022, UPF - 0.09, G0 + GW / 2, T - 0.011, 0.06 + (UPF - 0.09) / 2);
  b.box('cream', GW - 0.03, 0.02, UPF - 0.09, G0 + GW / 2, UP0 + 0.01, 0.06 + (UPF - 0.09) / 2);
  const gsy = 2.15;
  b.box('oak', GW - 0.045, 0.028, UPF - 0.12, G0 + GW / 2, gsy, 0.06 + (UPF - 0.12) / 2, { r: 0.004, uv: [1.2, 0.3] });
  shelfLed(b, G0 + GW / 2, gsy - 0.02, UPF - 0.07, GW - 0.14);
  shelfLed(b, G0 + GW / 2, T - 0.036, 0.26, GW - 0.14);
  b.flutedGlass(G0 + 0.001, UP0 + 0.004, GW - 0.002, UPH - 0.01, UPF, { cols: 1, frameW: 0.014, depth: 0.026, ribStep: 0.028 });
  knob(b, G0 + GW - 0.068, UP0 + 0.085, UPF);
  b.vase('ceramicGreen', [
    [0.035, 0],
    [0.055, 0.03],
    [0.06, 0.07],
    [0.04, 0.12],
    [0.03, 0.145],
  ], G0 + 0.28, gsy + 0.015, 0.19, { thickness: 0.008 });
  b.books(G0 + 0.2, UP0 + 0.024, 0.19, 2, { w: 0.2, d: 0.14, rot: -0.1 });
  shelfLed(b, G0 + GW / 2, UP0 - 0.012, 0.29, GW - 0.08);

  // desk styling: laptop, books, cup, small vase
  const deskY = DH;
  b.box('screen', 0.34, 0.022, 0.235, 0.72, deskY + 0.011, 0.3, { r: 0.01, seg: 2, ry: 0.08 });
  b.box('steel', 0.34, 0.004, 0.235, 0.72, deskY + 0.023, 0.3, { r: 0.005, seg: 1, ry: 0.08 });
  b.books(0.42, deskY, 0.36, 2, { w: 0.22, d: 0.16, rot: 0.18 });
  b.cyl('ceramic', 0.037, 0.033, 0.095, 0.98, deskY + 0.0475, 0.14, { seg: 22 });
  b.vase('ceramic', [
    [0.035, 0],
    [0.055, 0.03],
    [0.06, 0.08],
    [0.04, 0.14],
    [0.028, 0.165],
  ], 0.25, deskY, 0.4, { thickness: 0.008 });
  b.branches(0.25, deskY + 0.165, 0.4, { count: 4, height: 0.3 });
}

// ---------------------------------------------------------------------------
// 08 · 阳台洗衣柜
// ---------------------------------------------------------------------------
function balconyCabinet(b) {
  b.group('cab_08_balcony', { cabinetId: 'cab_08_balcony', slug: 'balcony', label: '阳台洗衣柜' });
  b.frame(12.52, -1.38, -PI / 2); // east wall of balcony, faces west; u runs north -> south
  const W = 1.28;
  const D = 0.62;
  const FRONT = 0.6;
  const COUNTER = F + 0.886;
  const CTOP = 0.88;
  const UP0 = 1.46;
  const UPF = 0.4;
  const FY0 = F + 0.092;
  const FY1 = FY0 + 0.754;
  const FH = FY1 - FY0;

  toe(b, 0, W, 0.06, FRONT - 0.02);
  // base carcass only over the sink half and as a thin divider
  carcass(b, 'cream', 0, 0.64, BT, CTOP, FRONT);
  // sink door
  door(b, 'cream', 0.004, FY0 + 0.004, 0.624, FH - 0.008, FRONT, {
    handle: { side: 'right', dy: FH / 2 - 0.12, len: 0.22 },
  });
  // side panel between washer and sink
  b.box('cream', 0.02, CTOP - F, FRONT - 0.015, 0.65, (CTOP + F) / 2, (FRONT - 0.015) / 2, { r: 0.003, seg: 1 });

  // washing machine (front-loading)
  const WU0 = 0.66;
  const WW = 0.6;
  const WH = 0.85;
  const wc = WU0 + WW / 2;
  b.box('white', WW, WH, 0.58, wc, F + 0.012 + WH / 2, 0.03 + 0.29, { r: 0.018, seg: 2 });
  // control strip
  b.box('blackGlass', WW - 0.035, 0.085, 0.014, wc, F + 0.012 + WH - 0.058, 0.612, { r: 0.006, seg: 1 });
  b.cyl('steel', 0.026, 0.03, 0.02, WU0 + 0.095, F + 0.012 + WH - 0.058, 0.624, { rx: PI / 2, seg: 20 });
  b.box('led', 0.055, 0.014, 0.004, WU0 + WW - 0.1, F + 0.012 + WH - 0.058, 0.6215);
  // porthole door
  const pu = wc;
  const py = F + 0.012 + 0.395;
  b.torus('steel', 0.208, 0.024, pu, py, 0.618, { radialSeg: 12, tubularSeg: 48 });
  b.torus('blackMetal', 0.185, 0.009, pu, py, 0.63, { radialSeg: 8, tubularSeg: 44 });
  b.cyl('blackGlass', 0.18, 0.18, 0.022, pu, py, 0.607, { rx: PI / 2, seg: 44 });
  b.cyl('steel', 0.028, 0.028, 0.02, pu + 0.208, py, 0.64, { rx: PI / 2, seg: 18 });
  // detergent drawer seam
  b.box('blackMetal', 0.2, 0.006, 0.006, WU0 + 0.14, F + 0.012 + WH - 0.115, 0.612);

  // stone top
  b.box('marbleWhite', W + 0.035, 0.04, D + 0.035, W / 2 + 0.005, CTOP + 0.02, (D + 0.035) / 2, { r: 0.01, seg: 2 });
  // marble backsplash up to wall cabinets
  b.box('marbleWhite', W, UP0 - COUNTER, 0.022, W / 2, (UP0 + COUNTER) / 2, 0.014);

  // sink (left side of run)
  const su = 0.31;
  const sv = 0.3;
  const sw = 0.48;
  const sd = 0.38;
  b.box('basin', sw, 0.008, sd, su, COUNTER + 0.001, sv);
  b.box('blackMetal', sw - 0.05, 0.004, sd - 0.05, su, COUNTER + 0.006, sv);
  for (const s of [-1, 1]) {
    b.box('steel', 0.016, 0.008, sd + 0.016, su + s * (sw / 2 + 0.008), COUNTER + 0.005, sv, { r: 0.003 });
    b.box('steel', sw + 0.016, 0.008, 0.016, su, COUNTER + 0.005, sv + s * (sd / 2 + 0.008), { r: 0.003 });
  }
  {
    const riserU = su + 0.085;
    const tv = 0.085;
    b.cyl('brass', 0.014, 0.02, 0.036, riserU, COUNTER + 0.018, tv, { seg: 20 });
    b.cyl('brass', 0.012, 0.012, 0.22, riserU, COUNTER + 0.13, tv, { seg: 20 });
    b.torus('brass', 0.085, 0.012, su, COUNTER + 0.24, tv, { arc: PI, radialSeg: 10, tubularSeg: 28 });
    b.cyl('brass', 0.012, 0.012, 0.05, su - 0.085, COUNTER + 0.215, tv, { seg: 20 });
    b.cyl('brass', 0.015, 0.015, 0.018, su - 0.085, COUNTER + 0.183, tv, { seg: 20 });
  }

  // wall cabinets (full width, 3 doors: cream, greige, greige)
  const UPH = T - UP0;
  // carcass block across run
  carcass(b, 'cream', 0, W, UP0, T, UPF);
  shadow(b, 0, W, UP0 + 0.003, T - 0.003, UPF);
  {
    const w0 = 0.62;
    door(b, 'cream', 0.004, UP0 + 0.004, w0, UPH - 0.008, UPF, {
      handle: { side: 'right', dy: -(UPH / 2) + 0.3, len: 0.24 },
    });
    const rem = W - 0.004 - w0 - 0.006;
    const w1 = (rem - 0.006) / 2;
    door(b, 'greige', 0.004 + w0 + 0.006, UP0 + 0.004, w1, UPH - 0.008, UPF, {
      handle: { side: 'right', dy: -(UPH / 2) + 0.3, len: 0.24 },
    });
    door(b, 'greige', 0.004 + w0 + 0.006 + w1 + 0.006, UP0 + 0.004, w1, UPH - 0.008, UPF, {
      handle: { side: 'left', dy: -(UPH / 2) + 0.3, len: 0.24 },
    });
  }
  shelfLed(b, W / 2, UP0 - 0.014, 0.33, W - 0.14);
  // open cubby between the two door groups? keep the elevation calm.

  // countertop styling: folded towels + soap + small plant
  const ctY = CTOP + 0.04;
  b.box('linenLight', 0.3, 0.045, 0.21, 1.03, ctY + 0.023, 0.25, { r: 0.018, seg: 2, uv: [1.2, 0.7] });
  b.box('linen', 0.3, 0.045, 0.21, 1.03, ctY + 0.07, 0.25, { r: 0.018, seg: 2, uv: [1.2, 0.7] });
  b.vase('soap', [
    [0.032, 0],
    [0.034, 0.006],
    [0.034, 0.075],
    [0.016, 0.1],
    [0.016, 0.125],
  ], 0.51, ctY, 0.1, { thickness: 0.004, seg: 18 });
  b.cyl('blackMetal', 0.019, 0.019, 0.018, 0.51, ctY + 0.134, 0.1, { seg: 14 });
  // potted greenery on the sink side
  b.vase('terracotta', [
    [0.045, 0],
    [0.06, 0.02],
    [0.07, 0.09],
    [0.064, 0.1],
    [0.052, 0.1],
  ], 0.14, ctY, 0.44, { thickness: 0.01, seg: 24 });
  for (let i = 0; i < 7; i++) {
    const a = i * 2.2;
    const r = 0.02 + (i % 3) * 0.022;
    b.sphere('greens', 1, 0.14 + Math.cos(a) * r, ctY + 0.13 + (i % 4) * 0.035, 0.44 + Math.sin(a) * r, {
      sx: 0.055,
      sy: 0.02,
      sz: 0.038,
      ry: a,
      rz: 0.35 * Math.cos(a),
      rx: 0.35 * Math.sin(a),
      seg: 12,
      seg2: 7,
    });
  }
}

// ---------------------------------------------------------------------------
// 09 · 主卫浴室柜
// ---------------------------------------------------------------------------
function masterBath(b) {
  b.group('cab_09_master_bath', { cabinetId: 'cab_09_master_bath', slug: 'master-bath', label: '主卫浴室柜' });
  b.frame(0.11, -4.32, PI / 2); // west wall, faces east; u runs south -> north
  const D = 0.52;

  // tall linen column (south end)
  const TU = 0.0;
  const TW = 0.36;
  const TF = 0.4;
  toe(b, TU, TW, 0.04, TF - 0.03);
  carcass(b, 'greige', TU, TW, BT, T, TF);
  shadow(b, TU + 0.002, TW - 0.004, BT + 0.005, T - 0.005, TF);
  door(b, 'greige', TU + 0.003, BT + 0.007, TW - 0.006, T - BT - 0.014, TF, {
    handle: { side: 'right', dy: 0.15, len: 0.42, radius: 0.008, offset: 0.036 },
  });
  b.box('brass', 0.008, T - BT - 0.4, 0.006, TU + 0.034, BT + (T - BT) / 2, TF + 0.002);

  // floating walnut vanity
  const VU = 0.4;
  const VW = 1.1;
  const VF = 0.5;
  const VB0 = 0.38;
  const VB1 = 0.82;
  b.box('walnut', VW, VB1 - VB0, 0.47, VU + VW / 2, (VB0 + VB1) / 2, 0.03 + 0.235, { r: 0.012, seg: 2, uv: [1.5, 0.4] });
  shadow(b, VU + 0.004, VW - 0.008, VB0 + 0.006, VB1 - 0.008, VF);
  {
    const gap = 0.006;
    const h = (VB1 - VB0 - 0.014 - gap) / 2;
    drawerFront(b, 'walnut', VU + 0.004, VB0 + 0.008, VW - 0.008, h, VF, {
      handle: { dy: h / 2 - 0.045, len: 0.34, radius: 0.007, offset: 0.03 },
      uv: [1.0, 0.3],
    });
    drawerFront(b, 'walnut', VU + 0.004, VB0 + 0.008 + h + gap, VW - 0.008, h, VF, {
      handle: { dy: h / 2 - 0.045, len: 0.34, radius: 0.007, offset: 0.03 },
      uv: [1.0, 0.3],
    });
  }
  shelfLed(b, VU + VW / 2, VB0 - 0.014, 0.45, VW - 0.14);
  // stone top
  const CT = VB1 + 0.045;
  b.box('marbleWhite', VW + 0.036, 0.045, D + 0.025, VU + VW / 2 + 0.005, VB1 + 0.0225, (D + 0.025) / 2, { r: 0.012, seg: 2 });
  // low upstand
  b.box('marbleWhite', VW + 0.03, 0.14, 0.02, VU + VW / 2, CT + 0.07, 0.02, { r: 0.004 });

  // vessel basin + wall-mounted brass tap
  const bu = VU + VW / 2 + 0.07;
  const bv = 0.29;
  b.vessel('white', [
    [0.085, 0],
    [0.15, 0.022],
    [0.198, 0.075],
    [0.203, 0.12],
    [0.196, 0.135],
  ], bu, CT, bv, { thickness: 0.016, seg: 40, sy: 1.0 });
  // make basin slightly oval
  b.cyl('brass', 0.034, 0.034, 0.018, bu, CT + 0.135, 0.025, { rx: PI / 2, seg: 24 });
  b.cyl('brass', 0.012, 0.012, 0.26, bu, CT + 0.135, 0.15, { rx: PI / 2, seg: 20 });
  b.cyl('brass', 0.012, 0.012, 0.062, bu, CT + 0.106, 0.272, { seg: 20 });
  b.cyl('brass', 0.015, 0.015, 0.016, bu, CT + 0.076, 0.272, { seg: 20 });
  b.cyl('brass', 0.01, 0.01, 0.085, bu, CT + 0.155, 0.09, { seg: 16 });
  b.box('brass', 0.05, 0.013, 0.085, bu + 0.035, CT + 0.2, 0.11, { r: 0.005, seg: 1, rz: 0.25 });
  // round backlit mirror
  b.mirrorRound(VU + VW / 2 + 0.05, 1.54, 0.05, 0.36);

  // styling: folded towels, soap, small vase
  b.box('linenLight', 0.27, 0.045, 0.19, VU + 0.16, CT + 0.023, 0.28, { r: 0.018, seg: 2, ry: 0.05, uv: [1.2, 0.7] });
  b.box('linen', 0.27, 0.045, 0.19, VU + 0.16, CT + 0.069, 0.28, { r: 0.018, seg: 2, ry: 0.08, uv: [1.2, 0.7] });
  b.box('linenLight', 0.27, 0.045, 0.19, VU + 0.155, CT + 0.115, 0.285, { r: 0.018, seg: 2, ry: 0.03, uv: [1.2, 0.7] });
  b.vase('soap', [
    [0.032, 0],
    [0.034, 0.008],
    [0.034, 0.075],
    [0.016, 0.1],
    [0.016, 0.125],
  ], VU + 1.0, CT, 0.13, { thickness: 0.004, seg: 18 });
  b.cyl('brass', 0.019, 0.019, 0.018, VU + 1.0, CT + 0.134, 0.13, { seg: 14 });
  b.cyl('brass', 0.006, 0.006, 0.075, VU + 1.0, CT + 0.166, 0.13, { seg: 10, rz: 0.6 });
  // small ceramic tray with ring dish + eucalyptus
  b.vessel('ceramicGreen', [
    [0.032, 0],
    [0.05, 0.025],
    [0.055, 0.075],
    [0.038, 0.12],
    [0.028, 0.145],
  ], VU + 0.95, CT, 0.36, { thickness: 0.007 });
  b.branches(VU + 0.95, CT + 0.145, 0.36, { count: 4, height: 0.26 });
}

// ---------------------------------------------------------------------------
// 10 · 客卫浴室柜
// ---------------------------------------------------------------------------
function guestBath(b) {
  b.group('cab_10_guest_bath', { cabinetId: 'cab_10_guest_bath', slug: 'guest-bath', label: '客卫浴室柜' });
  b.frame(3.85, -6.4, PI / 2); // west wall of guest bath, faces east; u runs south -> north
  const VW = 1.3;
  const VU = 0.02;
  const VF = 0.46;
  const VB0 = 0.38;
  const VB1 = 0.82;
  const D = 0.48;

  // floating oak vanity
  b.box('oak', VW, VB1 - VB0, 0.43, VU + VW / 2, (VB0 + VB1) / 2, 0.03 + 0.215, { r: 0.012, seg: 2, uv: [1.6, 0.4] });
  shadow(b, VU + 0.004, VW - 0.008, VB0 + 0.006, VB1 - 0.008, VF);
  {
    const gap = 0.006;
    const h = (VB1 - VB0 - 0.014 - gap) / 2;
    drawerFront(b, 'oak', VU + 0.004, VB0 + 0.008, VW - 0.008, h, VF, {
      handle: { dy: h / 2 - 0.045, len: 0.32, radius: 0.007, offset: 0.03 },
      uv: [1.0, 0.3],
    });
    drawerFront(b, 'oak', VU + 0.004, VB0 + 0.008 + h + gap, VW - 0.008, h, VF, {
      handle: { dy: h / 2 - 0.045, len: 0.32, radius: 0.007, offset: 0.03 },
      uv: [1.0, 0.3],
    });
  }
  shelfLed(b, VU + VW / 2, VB0 - 0.014, 0.415, VW - 0.14);
  const CT = VB1 + 0.04;
  b.box('marbleWhite', VW + 0.045, 0.04, D + 0.02, VU + VW / 2, VB1 + 0.02, (D + 0.02) / 2, { r: 0.012, seg: 2 });
  b.box('marbleWhite', VW + 0.03, 0.12, 0.02, VU + VW / 2, CT + 0.06, 0.02, { r: 0.004 });

  // basin + wall tap
  const bu = VU + VW / 2;
  const bv = 0.27;
  b.vessel('white', [
    [0.078, 0],
    [0.14, 0.022],
    [0.182, 0.072],
    [0.188, 0.112],
    [0.182, 0.125],
  ], bu, CT, bv, { thickness: 0.015, seg: 40 });
  b.cyl('brass', 0.03, 0.03, 0.016, bu, CT + 0.126, 0.024, { rx: PI / 2, seg: 22 });
  b.cyl('brass', 0.011, 0.011, 0.23, bu, CT + 0.126, 0.136, { rx: PI / 2, seg: 20 });
  b.cyl('brass', 0.011, 0.011, 0.055, bu, CT + 0.1, 0.248, { seg: 20 });
  b.cyl('brass', 0.014, 0.014, 0.014, bu, CT + 0.072, 0.248, { seg: 20 });
  b.cyl('brass', 0.009, 0.009, 0.075, bu, CT + 0.143, 0.085, { seg: 16 });
  b.box('brass', 0.046, 0.012, 0.075, bu + 0.03, CT + 0.183, 0.1, { r: 0.005, seg: 1, rz: 0.25 });

  // mirror cabinet with LED underlight
  const MC0 = 1.04;
  const MC1 = 2.08;
  const MCW = 1.21;
  const MCU = VU + (VW - MCW) / 2;
  const MCD = 0.16;
  b.box('greige', MCW, MC1 - MC0, MCD - 0.02, MCU + MCW / 2, (MC0 + MC1) / 2, 0.012 + (MCD - 0.02) / 2, { r: 0.006, seg: 2 });
  // two mirrored doors
  {
    const gap = 0.008;
    const w = (MCW - gap) / 2;
    b.box('mirror', w - 0.012, MC1 - MC0 - 0.02, 0.018, MCU + w / 2, (MC0 + MC1) / 2, MCD - 0.004, { r: 0.005, seg: 2 });
    b.box('mirror', w - 0.012, MC1 - MC0 - 0.02, 0.018, MCU + w + gap + w / 2, (MC0 + MC1) / 2, MCD - 0.004, { r: 0.005, seg: 2 });
    b.box('bronze', 0.014, MC1 - MC0 - 0.01, 0.024, MCU + w + gap / 2, (MC0 + MC1) / 2, MCD - 0.002, { r: 0.003 });
    b.box('bronze', 0.014, MC1 - MC0 - 0.006, 0.024, MCU + 0.007, (MC0 + MC1) / 2, MCD - 0.002, { r: 0.003 });
    b.box('bronze', 0.014, MC1 - MC0 - 0.006, 0.024, MCU + MCW - 0.007, (MC0 + MC1) / 2, MCD - 0.002, { r: 0.003 });
  }
  shelfLed(b, MCU + MCW / 2, MC0 - 0.012, MCD - 0.05, MCW - 0.12);
  // concealed LED glow line under mirror top
  b.led(MCU + MCW / 2, MC0 - 0.024, MCD - 0.1, MCW - 0.3, { t: 0.02 });

  // styling: towels, soap, cup
  b.box('linenLight', 0.25, 0.042, 0.18, VU + 0.17, CT + 0.021, 0.26, { r: 0.018, seg: 2, uv: [1.2, 0.7] });
  b.box('linen', 0.25, 0.042, 0.18, VU + 0.17, CT + 0.065, 0.26, { r: 0.018, seg: 2, ry: 0.1, uv: [1.2, 0.7] });
  b.vase('soap', [
    [0.03, 0],
    [0.032, 0.006],
    [0.032, 0.07],
    [0.015, 0.095],
    [0.015, 0.118],
  ], VU + 1.12, CT, 0.12, { thickness: 0.004, seg: 18 });
  b.cyl('blackMetal', 0.018, 0.018, 0.016, VU + 1.12, CT + 0.126, 0.12, { seg: 14 });
  b.vase('ceramic', [
    [0.033, 0],
    [0.05, 0.025],
    [0.055, 0.072],
    [0.038, 0.115],
    [0.028, 0.14],
  ], VU + 1.13, CT, 0.34, { thickness: 0.007 });
  b.branches(VU + 1.13, CT + 0.14, 0.34, { count: 3, height: 0.24 });
}
