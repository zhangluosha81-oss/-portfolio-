# 本地运行和留言审核

要求 Node.js 24 LTS。当前机器可用项目里的 `npm.cmd`；其他电脑使用正常安装的 `npm`。

## 开发

在本目录执行 `npm run dev`（PowerShell 当前机器：`./npm.cmd run dev`）。一次启动 Vite 5173 和留言服务 3001。预览地址 http://127.0.0.1:5173/ 。数据库自动创建在 `data/guestbook.sqlite`，不在公开目录里；重启开发服务不会清空留言。

`npm run check` 检查脚本和资源，`npm test` 在独立临时数据库测试保存、重启读取、审核、重复提交、校验、限频、视频分段读取。测试不会向真实网站灌入公开留言。

## 正式构建和运行

1. `npm run build`
2. `npm start`
3. 打开 http://127.0.0.1:3001/

正式 Node 服务同时提供 `dist/` 页面和 `/api/comments` 接口，支持 MP4 Range 请求及拖动进度条。`npm run preview` 只预览静态构建，不提供留言保存，应使用 `npm start` 检查完整网站。

## 留言审核

在服务器项目目录执行以下命令；本机可将 `npm` 换为 `./npm.cmd`。

```powershell
npm run comments -- list
npm run comments -- approve 2
npm run comments -- reject 2
```

`list` 列出待审核留言。把 `2` 替换成实际留言编号。通过后刷新首页即可看到；`reject` 隐藏留言且保留记录。审核工具仅在服务器命令行运行，没有公开的审核接口或默认管理员密码。真实数据库中编号 1 是本次浏览器提交的功能测试，已标记为隐藏，不能当成访客留言公开。

服务端验证昵称1—20字、留言1—500字；每个来源每分钟一次、每天最多10次，重复请求不会重复保存。公开接口仅返回已审核留言的昵称、正文、时间和编号。网页以纯文字展示访客输入。

## ECS 部署准备

已按本流程部署到阿里云香港 ECS，公网地址 http://47.238.183.48/ ，手机移动流量已确认可访问。个人域名和 HTTPS 暂未配置。GitHub 用于保存源码，视频资源独立保留在 ECS。

线上目录为 `/srv/portfolio`，systemd 服务名为 `portfolio`，运行用户为 `portfolio`。Nginx 使用 80 端口转发到本机3001，安全组已放行 HTTP(80)。审核线上留言时先 `cd /srv/portfolio` 再运行审核命令，数据库为该目录下 `data/guestbook.sqlite`。首次在 `/root` 试运行的目录不是正式服务目录。

在 ECS 安装 Node.js 24 LTS，以非 root 用户运行 `npm start`，用 systemd 保持进程。Nginx 将自己的域名反向代理到 `127.0.0.1:3001`，并配置 HTTPS；保留原始 Host，设置 `X-Real-IP $remote_addr`。仅在该受控反向代理后设置 `TRUST_PROXY=1`，这样限频可以区分访客。Node 默认只监听本机，不应额外开放 3001 公网端口。

可配置环境变量 `PORT`、`HOST`、`DATABASE_PATH`、`TRUST_PROXY`。服务和审核命令必须使用同一个 `DATABASE_PATH`。程序直接读取进程环境，不会自动加载 `.env`。

`data/` 已忽略 Git。更新网站只替换代码和 `dist/`，保留数据目录。备份时先停止服务和审核命令，再复制整个 `data/`（包括 SQLite 的关联文件和 `.salt`），恢复后再启动。不要把数据库放进 `public/` 或 `dist/`。

《接住了》采用已确认的 `D:/ai漫剧/接住了.mp4`，复制为 `public/assets/projects/caught-it.mp4`，约184.5 MB；三支美妆内容目前按 Figma 链接到抖音账号，同时提供小红书入口，没有擅自绑定不确定的本地视频。
