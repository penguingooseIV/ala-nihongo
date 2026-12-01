# 阿拉の日本語

上海闲话版的日语入门教材，按课连载。目前已发布第一至第四课，从 あ行、か行 学到所有 46 个基本假名（包括拨音 ん）。浊音、半浊音、促音、长音和拗音将继续连载。

## 开始学习

打开 `index.html` 就能阅读教材和做练习。网页主体不需要登录、API、外部 CDN 或 npm 依赖。日语朗读使用设备的日语语音功能，是否可用取决于浏览器和系统。完成记录保存在自己的浏览器里，不会发送到服务器。

## 网站文件

- `index.html`：网页框架
- `style.css`：响应式教材样式
- `lessons.js`：课程目录与每课教材内容、练习题
- `app.js`：教材渲染、假名切换、近音卡和互动练习
- `.nojekyll`：GitHub Pages 直接发布静态文件

## 继续连载

1. 在 `lessons.js` 的 `lessons` 对象中增加课次数据（如 `02`），参照现有课程结构。
2. 在 `coursePlan` 中把对应课次设成 `available: true`。
3. 更新与课次相关的发音说明、练习题和资料来源，再重新提交到仓库。此框架可直接显示一般的五十音课次；特殊音课可按教学需要扩展展示结构。

网页会自动显示新课次的链接，未更新的课程仍标注「待更新」。

## 本地预览

双击 `index.html`，也可以在项目目录运行：

```sh
python3 -m http.server 8000
```

然后在浏览器打开 http://localhost:8000 。

## GitHub Pages 部署

1. 新建一个公开 GitHub 仓库，将本项目文件放在 `main` 分支的根目录。
2. 打开仓库 Settings → Pages。
3. 在 Build and deployment 中选择 Deploy from a branch，分支选 `main`，目录选 `/(root)`，保存。
4. 等待 GitHub Pages 部署完成，访问 `https://你的用户名.github.io/仓库名/`。

资料：https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 中国大陆访问说明

GitHub Pages 的网络可达性因地区、运营商和时段而异，不能保证大陆访客始终可以打开。本项目全部教材资源均为本地静态文件，且使用相对路径，不依赖 Google Fonts、公共 CDN 或境外 API。同一份文件也能部署在其他静态托管服务上，日后可按需要增加国内镜像；使用中国大陆服务器及自定义域名时，应遵守相应备案等要求。

## 关于沪语注音

沪语例字是发音助记，不是严格的语音转写。考虑市区不同代际、家庭及文白读差异，不能把所有沪语字音当作标准日语音。参考资料可在教材网页底部展开查看。
