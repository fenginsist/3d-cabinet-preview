import { mkdir, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createTextures } from './textures.mjs';
import { SceneBuilder } from './model/builder.mjs';
import { buildStructure } from './model/structure.mjs';
import { buildCabinets, CABINETS } from './model/cabinets.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outGlb = path.join(root, 'src/assets/wenyucheng-cabinet.glb');
const outJson = path.join(root, 'src/generated/cabinets.json');

const t0 = Date.now();
console.log('▸ generating procedural PBR textures…');
const textures = await createTextures();
console.log(`  ${Object.keys(textures).length} textures in ${Date.now() - t0}ms`);

console.log('▸ building cabinetry geometry…');
const builder = new SceneBuilder(textures);
buildStructure(builder);
buildCabinets(builder);
const { glb, stats } = await builder.build();

await mkdir(path.dirname(outGlb), { recursive: true });
await mkdir(path.dirname(outJson), { recursive: true });
await writeFile(outGlb, glb);

const meta = {
  title: '文誉城 130㎡ B 户型 · 全屋柜体',
  project: '文誉城（文誉府）18#楼 1 单元 6 层 1-602',
  footprint: '约 12.70m × 10.40m（按户型净尺寸示意搭建）',
  storeys: '3.05m 层高 · 柜体按 2.70m 通顶示意',
  disclaimer: '三维模型为设计示意，柜体尺寸与饰面以交房复尺及最终下单图纸为准。',
  file: 'wenyucheng-cabinet.glb',
  bytes: glb.length,
  stats: {
    triangles: Math.round(stats.triangles),
    vertices: Math.round(stats.vertices),
    primitives: stats.primitives,
    boxes: stats.boxes,
    textures: Object.keys(textures).length,
    materials: builder.groups ? undefined : undefined,
  },
  views: [
    { id: 'overview', label: '全景', pos: [10.6, 11.4, 12.4], target: [0.1, 0.55, -0.1] },
    { id: 'living', label: '客厅', pos: [4.55, 3.15, 7.4], target: [-2.25, 1.25, 1.8] },
    { id: 'kitchen', label: '餐厨', pos: [2.65, 2.8, 0.6], target: [0.8, 1.05, -4.6] },
    { id: 'master', label: '主卧', pos: [-1.45, 3.8, 6.5], target: [-4.9, 1.05, 3.0] },
    { id: 'north-bedroom', label: '北次卧', pos: [-1.6, 3.4, -0.45], target: [-4.3, 1.0, -3.2] },
    { id: 'south-bedroom', label: '南次卧', pos: [5.25, 2.8, 0.7], target: [4.15, 0.9, 2.75] },
    { id: 'balcony', label: '阳台', pos: [3.85, 2.75, 6.7], target: [5.65, 1.15, 4.25] },
    { id: 'entry', label: '玄关', pos: [4.25, 3.65, 5.2], target: [4.7, 1.2, -0.75] },
    { id: 'bath', label: '卫浴', pos: [-3.2, 2.4, 0.05], target: [-6.0, 1.2, -0.05] },
  ],
  categories: ['全部', '客厅', '餐厨', '卧室', '玄关', '卫浴', '阳台'],
  cabinets: CABINETS.map((c) => ({
    id: c.id,
    slug: c.slug,
    category: c.category,
    name: c.name,
    room: c.room,
    tagline: c.tagline,
    size: c.size,
    area: c.area,
    finish: c.finish,
    features: c.features,
    view: c.view,
  })),
};
await writeFile(outJson, JSON.stringify(meta, null, 2));

console.log(`✓ ${path.relative(root, outGlb)}  ${(glb.length / 1024 / 1024).toFixed(2)} MB`);
console.log(`  triangles ${meta.stats.triangles.toLocaleString()} · vertices ${meta.stats.vertices.toLocaleString()} · primitives ${meta.stats.primitives} · boxes ${meta.stats.boxes}`);
console.log(`  build time ${((Date.now() - t0) / 1000).toFixed(1)}s`);
