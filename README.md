# 张罗莎作品集

使用 Figma 设计、本地代码实现，Vite + 原生 JavaScript，Node.js + SQLite 留言服务。

线上访问：http://47.238.183.48/ 。已部署到阿里云香港 ECS，Nginx 转发到 Node 服务，由 systemd 保持后台运行。已确认手机移动流量可访问；个人域名和 HTTPS 暂未配置。本地预览：http://127.0.0.1:5173/ 。

已实现：首页加载进度与树叶从上到下揭示、中间向两侧开幕、圆形→圆线→标题→旋转组件的入场顺序、半圆衔接、独立作品悬停变紫、滚动图文显现、音符指针、照片墙与大图、关于我翻书、三个作品详情、接住了影片播放、真实留言保存和审核后展示。电脑和手机响应式。

入口：index.html / about.html / visual.html / film.html / social.html。作品详情的介绍、过程、图片和唱片旋转以 Figma Page 1 当前设计为准。设计原始代码、动效参数、素材来源保存在 reference；运行页面只使用已下载到 public/assets 的本地资源。

开发：npm run dev，同时启动 Vite 5173 和留言 API 3001。检查：npm run check；测试：npm test；正式构建：npm run build；完整正式预览：npm start（3001）。本机在 PowerShell 可将 npm 替换为 ./npm.cmd。

审核、备份、ECS 部署说明和视频来源见 [OPERATIONS.md](./OPERATIONS.md)。数据保存在 data/guestbook.sqlite 并忽略 Git。线上正式目录为 /srv/portfolio，服务名称为 portfolio；审核时请在正式目录运行，避免误读 /root 下首次试运行的旧数据目录。

## 从 GitHub 源码恢复本地项目

184.5 MB 的成片由 ECS 独立托管，不作为普通文件存入 GitHub。源码中的图片、字体和设计参考均已保留。先将本人原始文件《接住了.mp4》复制到 `public/assets/projects/caught-it.mp4`；也可在服务器可访问期间，使用下列命令从本站恢复相同的视频资源：

```powershell
curl.exe -fL http://47.238.183.48/assets/projects/caught-it.mp4 -o public/assets/projects/caught-it.mp4
npm install
npm run check
npm run dev
```

以上 `curl.exe` 用于 Windows；Linux/macOS 使用 `curl`。补齐视频后即可检查全部资源、开发和生产构建。不要将数据库、凭据、node_modules 或部署 ZIP 提交到 GitHub。

影片已连接用户确认的《接住了.mp4》；美妆三支内容按 Figma 连接抖音账号，并保留小红书主页入口，尚未取得这三支视频的本地文件位置。

验证：留言保存、服务重启后读取、审核过滤、重复请求、字数校验、限频、视频分段读取测试通过；浏览器确认留言真实提交、影片播放、包装大图和手机作品布局。功能测试留言保留为隐藏状态，不作为公开访客评价。
