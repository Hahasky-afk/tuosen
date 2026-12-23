# 拓森官网终修候选包（2026-12-22）

本分支 `feat/final-polish-20261222` 为 NEON 与 Astra 对齐口径后、由 SOL（Codex）生成 20 款 35 张候选精修图的审阅分支。**尚未合并 `main`，也未改动现网。**

## 重要基线提醒
- GitHub `Hahasky-afk/tuosen` 的 `origin/main` 仍停留在 2026-12-20（PR #29，旧 2 位数款号）。
- 现网 `https://www.tuosenapparel.com/`（`v=261222p`）为 2026-12-22 直接部署到 Cloudflare Pages 的 62 款新版。
- **批准后合入时，请务必以 12/22 现网源码为基线，只替换 K.Young 批准的 `/studio/*.webp` 与本分支补丁，切勿直接用 `origin/main` 覆盖 Cloudflare Pages。**

## 包含内容
1. 12 月 23 日审阅结果见 `review-20261223.json`。仅按 `public/studio/manifest_20261222.json` 的 28 张图片（18 款）替换，禁止整目录覆盖。保留原图 11、14、24、25、34。TS-010、TS-060 的视觉选择已确定，实物工艺核对独立保留。
   - 15、16 对应同一款 TS-020 女款拼花衬衫。新版目录应整款移除，含各语言详情页、推荐、分类、搜索、询价选款及站点地图。62 款调整为 61 款。原始素材保留。切勿删除旧站两位数 TS-20。
   - 本分支只提供图片差异和移除清单，不含 12 月 22 日新版站点源码。
2. `public/polish-patch-20261222.js`：询价草稿 `localStorage` 防丢、`/catalog/` 返回状态与滚动恢复补丁。
3. 待在 12/22 现网源码同步落地的文案与 SEO 项：
   - `TS-033` / `TS-034` 随颜色切换联动门襟/条纹工艺说明
   - 修正 `/collections/shorts/` 等 4 个分类页标称款数与实际展示不一致
   - 普通营销文案统一 `Guangdong, China`（保留真实工厂地址与登记信息，不动首屏）
   - 3 个英文核心专题（`heavyweight-tshirts`、`polyester-spandex-tshirts`、`heavyweight-hoodies`）及重点款 SEO 补强，372 个非英文款页维持 `noindex`
