# 拓森官网终修候选包（2026-12-22）

本分支 `feat/final-polish-20261222` 为 NEON 与 Astra 对齐口径后、由 SOL（Codex）生成 20 款 35 张候选精修图的审阅分支。**尚未合并 `main`，也未改动现网。**

## 重要基线提醒
- GitHub `Hahasky-afk/tuosen` 的 `origin/main` 仍停留在 2026-12-20（PR #29，旧 2 位数款号）。
- 现网 `https://www.tuosenapparel.com/`（`v=261222p`）为 2026-12-22 直接部署到 Cloudflare Pages 的 62 款新版。
- **批准后合入时，请务必以 12/22 现网源码为基线，只替换 K.Young 批准的 `/studio/*.webp` 与本分支补丁，切勿直接用 `origin/main` 覆盖 Cloudflare Pages。**

## 包含内容
1. `public/studio/`：20 款 35 张候选 WebP（1086×1448）及 `manifest_20261222.json`。
   - P0 结构硬伤（3 款 6 张）：`TS-063`（01/02）、`TS-060`（01/03/04，待核样）、`TS-010`（白色 04，待核样）
   - P1 双方重叠款（3 款 10 张）：`TS-023`、`TS-045`、`TS-020`
   - P1 主图 AI 感精修（7 款 7 张）：`TS-029`、`TS-007`、`TS-003`、`TS-008`、`TS-009`、`TS-078`、`TS-075`
   - P1 局部特写去人物（7 款 12 张）：`TS-006`、`TS-030`、`TS-014`、`TS-025`、`TS-031`、`TS-039`、`TS-043`
2. `public/polish-patch-20261222.js`：询价草稿 `localStorage` 防丢、`/catalog/` 返回状态与滚动恢复补丁。
3. 待在 12/22 现网源码同步落地的文案与 SEO 项：
   - `TS-033` / `TS-034` 随颜色切换联动门襟/条纹工艺说明
   - 修正 `/collections/shorts/` 等 4 个分类页标称款数与实际展示不一致
   - 普通营销文案统一 `Guangdong, China`（保留真实工厂地址与登记信息，不动首屏）
   - 3 个英文核心专题（`heavyweight-tshirts`、`polyester-spandex-tshirts`、`heavyweight-hoodies`）及重点款 SEO 补强，372 个非英文款页维持 `noindex`
