# 文誉城 B 户型 · 全屋柜体 3D 预览

一个基于 **Vite + Three.js** 的现代全屋柜体 3D 预览页面：构建产物是**单个自包含的 `site/index.html`**（JS、CSS、GLB 模型全部内联，零外部依赖），可直接用 GitHub Pages 托管分享。

- 在线预览（开启 Pages 后生效）：<https://fenginsist.github.io/3d-cabinet-preview/>
- 交付物：`site/index.html`（约 6.5 MB，gzip 后约 1.67 MB，可离线双击打开）
- 项目文档：`document/`（含 [GitHub Pages 详解与开启指南](document/github-pages-guide.md)）

## 预览内容

依据 `00-文誉城-户型图相关资料` 中的《文誉城 A2 面积数据总表》（预测建筑面积 132.43 ㎡、套内 106.86 ㎡、三室两厅两卫、层高 3.05 m）与户型图 / CAD 图，按净尺寸示意搭建了 10 组通顶柜体：

| # | 柜体 | 空间 | 规格（示意） |
|---|------|------|--------------|
| 01 | 玄关柜 | 入户玄关 | 2.68 × 0.40 × 2.70 m，通顶烤漆双门 + 悬浮换鞋凳 + 胡桃木格栅壁龛 + 长虹玻璃展示塔 |
| 02 | 餐边柜 | 餐厅 | 1.82 × 0.42 × 2.70 m，玻璃塔 + 胡桃木地柜 + 鱼肚白岩板 + 橡木格栅 + 3 扇长虹玻璃吊柜 |
| 03 | 厨房橱柜 | 厨房 | L 形 3.78 + 1.26 m，灶台烟机、水槽龙头、玻璃吊柜、嵌入式冰箱与蒸烤箱高柜 |
| 04 | 客厅电视墙 | 客厅 | 3.70 × 0.48 × 2.70 m，92 根胡桃木格栅 + 悬浮四抽地柜 + 劳伦黑金岩板 + 展示立柜 |
| 05 | 主卧衣柜 · 飘窗柜 · 梳妆台 | 主卧 | 衣柜 2.36 m 五门 / 飘窗柜 3.14 m 亚麻软垫 / 悬浮梳妆台 1.42 m + 圆镜 |
| 06 | 北次卧衣柜 · 书桌 | 北次卧 | 衣柜 2.55 m / 书桌 2.02 m + 格栅背板 + 吊柜 |
| 07 | 南次卧衣柜 · 书桌 | 南次卧 | 衣柜 2.60 m 奶油白 + 橡木拼色带玻璃柱 / 书桌 1.84 m |
| 08 | 阳台洗衣柜 | 生活阳台 | 1.28 × 0.62 × 2.70 m，滚筒洗衣机 + 水槽龙头 + 吊柜 |
| 09 | 主卫浴室柜 | 主卫 | 灰杏色高柜 + 胡桃木悬浮双抽 + 台上盆 + 背光圆镜 |
| 10 | 客卫浴室柜 | 客卫 | 橡木悬浮双抽 1.3 m + 台上盆 + 到顶镜柜（底部灯带） |

## 交互说明

| 操作 | 效果 |
|------|------|
| 鼠标左键拖拽 / 单指拖动 | 环绕旋转视角（带阻尼） |
| 滚轮 / 双指捏合 | 缩放（朝鼠标位置缩放） |
| 鼠标右键拖拽 / 双指拖动 | 平移画面 |
| 点击柜体（或右侧清单项） | 相机飞近该柜体，左下角弹出尺寸、占地、饰面与亮点说明 |
| 底部视角条 | 9 个预设视角：全景、客厅、餐厨、主卧、北次卧、南次卧、阳台、玄关、卫浴 |
| 右侧清单 | 按空间筛选（客厅 / 餐厨 / 卧室 / 玄关 / 卫浴 / 阳台），非该分类柜体自动隐藏 |
| 自动巡游 | 模型缓慢自转，拖拽或滚轮随时接管 |
| 操作指引 | 三栏手势说明弹窗 |
| `Esc` | 依次关闭指引 → 取消选中 → 收起清单 |
| 触屏设备 | 单指旋转、双指缩放与平移；清单变为抽屉，详情卡变为底部浮层 |

## 技术实现

- **渲染**：Three.js 0.188（`OrbitControls`、`GLTFLoader`、`RoomEnvironment` + `PMREMGenerator` 本地生成 IBL、`ACESFilmicToneMapping`、`PCFShadowMap`、`Raycaster` 拾取、`camera.setViewOffset` 为桌面端侧栏让出视线）。
- **单文件**：`vite-plugin-singlefile` 内联 JS/CSS，`assetsInlineLimit` 设为超大值把 GLB 以 data URL 内联进包内，`build.outDir: 'site'`，产物只有 `site/index.html` 一个文件。
- **模型**：`scripts/build-cabinet-model.mjs` 用 Node 程序化生成 GLB——`sharp` 生成胡桃木 / 橡木 / 烟熏橡木 / 亮光砖 / 厨卫砖 / 岩板 / 亚麻等 9 套 PBR 贴图，`three` 几何体（`BoxGeometry`、`RoundedBoxGeometry`、`CylinderGeometry`、`TorusGeometry`、`LatheGeometry`、`ExtrudeGeometry`）按「节点分组 × 材质」合并，再经 `@gltf-transform/core` + `KHRONOS_EXTENSIONS`（含 `KHR_materials_emissive_strength` 灯带自发光）输出 GLB。当前模型 4.13 MB、80,340 三角面、96,474 顶点、198 primitives。
- **页面**：原生 JS + CSS（无前端框架），暖色杂志风界面，毛玻璃面板，响应式适配桌面、平板与手机，支持 `prefers-reduced-motion`。

## 本地运行

```bash
npm install        # 安装依赖
npm run model      # 可选：重新生成 GLB 与柜体元数据（约 3 秒）
npm run dev        # 开发预览 http://127.0.0.1:5173
npm run build      # 构建单文件产物 site/index.html
npm run preview    # 本地预览构建产物 http://127.0.0.1:4173
```

> 说明：`npm run model` 会重新写入 `src/assets/wenyucheng-cabinet.glb` 和 `src/generated/cabinets.json`，需先执行 `npm install` 安装 `sharp`、`@gltf-transform/*` 等依赖。仅修改界面或交互时不需要重新生成模型。

## 目录结构

```
.
├── site/
│   └── index.html               # 构建产物：单文件、自包含，GitHub Pages 发布目录
├── document/
│   ├── github-pages-guide.md    # GitHub Pages 详解与开启指南
│   └── images/                  # 指南配图
├── index.html                   # Vite 入口页面
├── src/
│   ├── main.js                  # 场景、灯光、加载、拾取、视角、清单与信息卡逻辑
│   ├── style.css                # 界面样式与响应式
│   ├── assets/wenyucheng-cabinet.glb   # 程序化生成的全屋柜体模型
│   └── generated/cabinets.json  # 模型元数据（柜体清单、视角预设、统计数据）
├── scripts/
│   ├── build-cabinet-model.mjs  # 模型生成入口：npm run model
│   ├── textures.mjs             # 程序化 PBR 贴图
│   └── model/
│       ├── builder.mjs          # 几何 / 材质构建器与 glTF 导出
│       ├── structure.mjs        # 展示底座、地砖、剖切墙体、门套与移门
│       └── cabinets.mjs         # 10 组柜体的建模函数与元数据
├── vite.config.js
└── package.json
```

## 发布到 GitHub Pages

首次发布：

```bash
git init
git add .
git commit -m "feat: 文誉城 B 户型全屋柜体 3D 预览（Vite + Three.js 单文件构建）"
git branch -M main
git remote add origin https://github.com/fenginsist/3d-cabinet-preview.git
git push -u origin main
```

然后在 GitHub 仓库页面开启 Pages：

1. 打开 <https://github.com/fenginsist/3d-cabinet-preview> → **Settings** → 左侧 **Pages**；
2. **Build and deployment** → **Source** 选 `Deploy from a branch`；
3. **Branch** 选 `main`，目录选 `/site`，点击 **Save**；
4. 等待约 1–2 分钟，访问 <https://fenginsist.github.io/3d-cabinet-preview/>。

> 也可以不手动设置：仓库里自带 `.github/workflows/deploy-pages.yml`，每次推送到 `main` 都会自动把 `site/` 发布到 GitHub Pages（首次运行会自动开启 Pages）。更详细的原理、配额与排错见 [`document/github-pages-guide.md`](document/github-pages-guide.md)。两种方式二选一即可——如果已经用过手动 `Deploy from a branch`，工作流的 `configure-pages` 步骤会跳过；若工作流因排队或权限原因没有完成，手动分支方式不受影响（工作流那次运行失败可直接忽略或取消）。

后续更新只需：

```bash
npm run build
git add site src scripts
git commit -m "update: 调整柜体或界面"
git push
```

推送后约 1 分钟自动重新部署；若走手动分支方式，则是仓库分支更新后 Pages 自动重新发布，无需其它操作。

## 口径说明与免责声明

- 模型依据《文誉城 A2 面积数据总表》与户型图按净尺寸示意搭建：层高 3.05 m，柜体按 2.70 m 通顶示意；为展示内部，墙体做 1.06 m 高剖切处理，移门按开启停靠状态呈现。
- **三维模型为设计示意，柜体尺寸与饰面以交房复尺及最终下单图纸为准。**
- 原始资料目录 `00-文誉城-户型图相关资料/` 含个人合同 / 图纸 PDF，已通过 `.gitignore` 排除，不会随仓库公开。
