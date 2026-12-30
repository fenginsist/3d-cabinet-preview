import sharp from 'sharp';

/** Small deterministic PRNG so every build of the GLB has identical materials. */
function makeRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise(seed) {
  const rand = makeRng(seed);
  const perm = new Uint8Array(512);
  const vals = new Float32Array(256);
  for (let i = 0; i < 256; i++) {
    perm[i] = i;
    vals[i] = rand();
  }
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  for (let i = 0; i < 256; i++) perm[i + 256] = perm[i];
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + (b - a) * t;
  const at = (x, y) => vals[perm[(perm[x & 255] + y) & 255]];
  const noise2 = (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = fade(xf);
    const v = fade(yf);
    return lerp(lerp(at(xi, yi), at(xi + 1, yi), u), lerp(at(xi, yi + 1), at(xi + 1, yi + 1), u), v);
  };
  const fbm = (x, y, oct = 4, gain = 0.5, lac = 2) => {
    let amp = 0.5;
    let sum = 0;
    let norm = 0;
    for (let i = 0; i < oct; i++) {
      sum += amp * noise2(x, y);
      norm += amp;
      x = x * lac + 17.13;
      y = y * lac + 9.71;
      amp *= gain;
    }
    return sum / norm;
  };
  return { noise2, fbm };
}

/** Fine vertical grain, used for walnut / oak cabinet fronts. */
async function woodTexture({ seed, base, contrast = 0.26, pores = 0.1, size = 512 }) {
  const { noise2, fbm } = makeNoise(seed);
  const buf = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = x / size;
      const ny = y / size;
      const drift = fbm(nx * 2.2, ny * 1.1, 3) - 0.5;
      const band = fbm(nx * 9 + drift * 1.8, ny * 1.6, 4);
      const ring = Math.sin((nx * 34 + drift * 5.2 + Math.sin(ny * 2.6 + seed) * 0.8) * Math.PI * 2);
      const fine = noise2(nx * 190 + drift * 30, ny * 9) - 0.5;
      const poreMask = Math.pow(Math.max(0, noise2(nx * 120 + drift * 18, ny * 5.5) - 0.64) / 0.36, 1.5);
      let t = (band - 0.5) * 1.2 + ring * 0.34 + fine * 0.5;
      t = t * contrast + 0.5 - poreMask * pores * (0.45 + 0.55 * Math.abs(Math.sin((nx * 120 + drift * 11) * Math.PI)));
      t = Math.max(0, Math.min(1, t));
      const shade = 0.76 + t * 0.46;
      const warm = 0.97 + 0.06 * (band - 0.5);
      const i = (y * size + x) * 4;
      buf[i] = Math.max(0, Math.min(255, base[0] * shade * warm));
      buf[i + 1] = Math.max(0, Math.min(255, base[1] * shade));
      buf[i + 2] = Math.max(0, Math.min(255, base[2] * shade * (2 - warm)));
      buf[i + 3] = 255;
    }
  }
  return sharp(buf, { raw: { width: size, height: size, channels: 4 } })
    .jpeg({ quality: 90, mozjpeg: true })
    .toBuffer();
}

/** Porcelain floor tile, 512px = tilesX x tilesY tiles. UVs repeat once per tile block. */
async function floorTileTexture({
  seed,
  base,
  grout,
  tilesX = 2,
  tilesY = 2,
  mottle = 0.05,
  grainAmt = 0.04,
  size = 512,
  groutW = 3,
}) {
  const { fbm, noise2 } = makeNoise(seed);
  const buf = Buffer.alloc(size * size * 4);
  const axisDist = (n, tiles) => {
    const dist = new Float32Array(n);
    const period = n / tiles;
    for (let p = 0; p < n; p++) {
      const local = ((p + 0.5) % period + period) % period;
      dist[p] = Math.min(local, period - local);
    }
    return dist;
  };
  const distX = axisDist(size, tilesX);
  const distY = axisDist(size, tilesY);
  const shadeTile = [];
  for (let ty = 0; ty < tilesY; ty++) {
    for (let tx = 0; tx < tilesX; tx++) {
      shadeTile.push(
        1 + ((tx * 7 + ty * 13) % 5 - 2) * 0.007 + (makeRng(seed + tx * 31 + ty * 17)() - 0.5) * 0.012,
      );
    }
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = x / size;
      const ny = y / size;
      const cloud = fbm(nx * 3.1 + 3, ny * 3.1 + 1, 5) - 0.5;
      const vein = Math.pow(Math.abs(fbm(nx * 5 + 4, ny * 2.4 + 8, 4) - 0.5) * 4, 3) - 0.25;
      const grain = noise2(nx * 210, ny * 210) - 0.5;
      const tx = Math.min(tilesX - 1, Math.floor(nx * tilesX));
      const ty = Math.min(tilesY - 1, Math.floor(ny * tilesY));
      const shade = (1 + cloud * 2 * mottle + vein * 0.04 + grain * grainAmt * 2) * shadeTile[ty * tilesX + tx];
      let r = base[0] * shade;
      let g = base[1] * shade;
      let b = base[2] * shade;
      const d = Math.min(distX[x], distY[y]);
      const joint = Math.max(0, 1 - d / (groutW * 0.5 + 0.4));
      const jitter = 0.92 + noise2(x * 0.7, y * 0.7) * 0.16;
      const k = joint * 0.8;
      r = r * (1 - k) + grout[0] * k * jitter;
      g = g * (1 - k) + grout[1] * k * jitter;
      b = b * (1 - k) + grout[2] * k * jitter;
      const i = (y * size + x) * 4;
      buf[i] = Math.max(0, Math.min(255, r));
      buf[i + 1] = Math.max(0, Math.min(255, g));
      buf[i + 2] = Math.max(0, Math.min(255, b));
      buf[i + 3] = 255;
    }
  }
  return sharp(buf, { raw: { width: size, height: size, channels: 4 } })
    .jpeg({ quality: 90, mozjpeg: true })
    .toBuffer();
}

/** Calacatta-style slab: warm field with branching, softly feathered veins. */
async function marbleTexture({ seed, base, vein, vein2, dark = false, size = 512 }) {
  const rand = makeRng(seed);
  const paths = [];
  const makeVein = (x, y, len, width, opacity, angle) => {
    let d = `M ${x.toFixed(1)} ${y.toFixed(1)}`;
    let a = angle;
    for (let i = 0; i < len; i++) {
      a += (rand() - 0.5) * 1.25;
      const step = 26 + rand() * 50;
      x += Math.cos(a) * step;
      y += Math.sin(a) * step;
      const cx = x + Math.cos(a + 1.2) * (rand() * 24);
      const cy = y + Math.sin(a + 1.2) * (rand() * 24);
      d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
      if (rand() < 0.4) {
        makeVein(x, y, Math.max(2, len - i - 2), width * 0.55, opacity * 0.72, a + (rand() < 0.5 ? 1 : -1) * (0.7 + rand()));
      }
    }
    paths.push(
      `<path d="${d}" fill="none" stroke="${vein}" stroke-width="${width.toFixed(2)}" stroke-opacity="${opacity.toFixed(2)}" stroke-linecap="round"/>`,
    );
  };
  const count = dark ? 6 : 8;
  for (let i = 0; i < count; i++) {
    makeVein(
      rand() * size,
      rand() * size * 0.35,
      8 + Math.floor(rand() * 6),
      (dark ? 1.4 : 1.2) + rand() * 2.4,
      0.16 + rand() * 0.26,
      Math.PI * 0.25 + (rand() - 0.5) * 1.2,
    );
  }
  for (let i = 0; i < (dark ? 5 : 8); i++) {
    makeVein(rand() * size, rand() * size, 3 + Math.floor(rand() * 3), 0.8 + rand() * 1.4, 0.1 + rand() * 0.14, rand() * Math.PI * 2);
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <defs>
      <filter id="baseNoise" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.006 0.012" numOctaves="4" seed="${seed % 97}" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.48  0 0 0 0 0.44  0 0 0 0.5 0"/>
        <feComposite in2="SourceGraphic" operator="in"/>
      </filter>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2"/></filter>
      <filter id="soft2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.55"/></filter>
    </defs>
    <rect width="${size}" height="${size}" fill="${base}"/>
    <rect width="${size}" height="${size}" filter="url(#baseNoise)" opacity="${dark ? 0.3 : 0.38}"/>
    <g filter="url(#soft)" opacity="${dark ? 0.95 : 0.8}">${paths.join('')}</g>
    <g filter="url(#soft2)" opacity="${dark ? 0.5 : 0.6}">${paths.map((p) => p.replace(vein, vein2)).join('')}</g>
  </svg>`;
  return sharp(Buffer.from(svg)).jpeg({ quality: 90, mozjpeg: true }).toBuffer();
}

/** Woven linen / bouclé for bench cushions and soft styling props. */
async function linenTexture({ seed, base, size = 256 }) {
  const { noise2 } = makeNoise(seed);
  const buf = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const weave = (Math.sin(x * 1.55) * 0.5 + Math.sin(y * 1.55) * 0.5) * 0.05;
      const slub = noise2(x * 0.08 + y * 0.01, y * 0.06) - 0.5;
      const grain = noise2(x * 0.6, y * 0.6) - 0.5;
      const shade = 1 + weave + slub * 0.12 + grain * 0.1;
      const i = (y * size + x) * 4;
      buf[i] = Math.max(0, Math.min(255, base[0] * shade));
      buf[i + 1] = Math.max(0, Math.min(255, base[1] * shade));
      buf[i + 2] = Math.max(0, Math.min(255, base[2] * shade));
      buf[i + 3] = 255;
    }
  }
  return sharp(buf, { raw: { width: size, height: size, channels: 4 } })
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();
}

export async function createTextures() {
  return {
    walnut: await woodTexture({ seed: 11, base: [96, 63, 43], contrast: 0.25, pores: 0.13 }),
    oak: await woodTexture({ seed: 29, base: [173, 139, 102], contrast: 0.2, pores: 0.08 }),
    smokedOak: await woodTexture({ seed: 43, base: [58, 44, 35], contrast: 0.18, pores: 0.06 }),
    floorCream: await floorTileTexture({
      seed: 5,
      base: [221, 212, 198],
      grout: [184, 174, 158],
      tilesX: 2,
      tilesY: 2,
      mottle: 0.045,
      grainAmt: 0.028,
    }),
    floorGrey: await floorTileTexture({
      seed: 17,
      base: [157, 154, 147],
      grout: [117, 113, 106],
      tilesX: 2,
      tilesY: 1,
      mottle: 0.065,
      grainAmt: 0.05,
    }),
    marbleWhite: await marbleTexture({
      seed: 101,
      base: '#e7e3db',
      vein: '#9b948a',
      vein2: '#bfb2a0',
    }),
    marbleDark: await marbleTexture({
      seed: 77,
      base: '#2b2c2d',
      vein: '#d8d4ca',
      vein2: '#8f8a80',
      dark: true,
    }),
    linen: await linenTexture({ seed: 7, base: [186, 173, 153] }),
    linenLight: await linenTexture({ seed: 9, base: [222, 213, 199] }),
  };
}
