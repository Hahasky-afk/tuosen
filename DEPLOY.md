# Tuosen Apparel — Astro SSG + Cloudflare Pages 部署与复刻指南

本项目已升级为 **Astro 静态生成（SSG）+ Sharp 自动 WebP + Cloudflare Pages Functions** 架构，可直接作为对外复刻交付的“标准工厂母版”。

## 1. Cloudflare Pages 构建设置（首次切换需配置，约 10 秒）
进入 Cloudflare Dashboard → **Workers & Pages** → 选中 `tuosen` 项目 → **Settings → Builds & deployments**：
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Node version**: 环境变量加 `NODE_VERSION = 22`（或保持 Cloudflare 默认 Node 20+）

保存后，每次 `git push` 会自动执行：
1. `scripts/optimize-images.mjs`：生成选款缩略图、工厂相册手机和桌面版 WebP 及首屏 WebP 封面；
2. `astro build`：全量预渲染 7 语种首页 + **581 个款式详情页**（83 款 × 7 语种，全带 `Product` JSON-LD）+ 5 个专题页 + 英文博客列表与文章，自动生成 `sitemap.xml` 和 `robots.txt`；
3. `scripts/postbuild.mjs`：自动计算并注入全站严格 `Content-Security-Policy` SHA-256 哈希；
4. Cloudflare 自动部署 `functions/api/inquiry.js` 为 `/api/inquiry` 无服务器接口。

## 2. 选配增强（全部 0 代码修改，填环境变量即生效）
在 Cloudflare Pages → **Settings → Environment variables** 中按需添加：

| 环境变量 | 用途 | 未配置时的默认行为 |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | Resend 企业级发信（免费 3,000 封/月） | 自动无缝降级转发至 `formsubmit.co`，零断线 |
| `INQUIRY_TO_EMAIL` | 接收询盘的目标邮箱 | 默认 `yang@tuosenapparel.com` |
| `INQUIRY_FROM_EMAIL` | Resend 验证过的发件人（如 `inquiry@tuosenapparel.com`） | 默认 `onboarding@resend.dev` |
| `PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile 隐形防机器人验证（完全免费） | 默认关闭，仅启用蜜罐防垃圾 |
| `PUBLIC_MEDIA_BASE_URL` | Cloudflare R2 视频加速域名（如 `https://media.tuosenapparel.com`） | 默认从本站 `/video/*` 与 `/film.mp4` 加载 |
| `PUBLIC_CF_BEACON_TOKEN` / `PUBLIC_GA_MEASUREMENT_ID` | Cloudflare Web Analytics / GA4 转化追踪 | 默认关闭 |

## 3. 复刻给新工厂客户（1 天交付）
只需替换 `src/data/` 下的数据文件与 `public/selection/`、`public/img/` 素材：
- `src/data/site.json`：厂名、域名、邮箱、WhatsApp、地址、MOQ、品牌短名
- `src/data/products.json`：产品款号、分类、色块
- `src/data/locales/*.json`：多语种文案与 FAQ
- `src/data/collections.json`：品类 SEO/GEO 专题页

## 4. 博客与产品资料
在 `src/content/blog/en/` 新建英文短横线文件名的 Markdown，参考示例文章。文件开头的两行 `---` 之间填写 `title`、`description` 和 `date`（YYYY-MM-DD）。正文用二、三级标题生成目录。构建后可访问 `/blog/文件名去掉扩展名/`。示例参与索引，正式发布前请确认保留或替换。

`src/data/products.json` 每个主款可填数字 `moq` 覆盖全站起订量。仅确认有货的款式填写 `inStock: true`，光板外观标签不代表库存。修改公开环境变量后需要重新构建。
