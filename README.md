# 阿拉の日本語

上海闲话版的日语入门教材，按课连载。目前已发布第一至第四课，从 あ行、か行 学到所有 46 个基本假名（包括拨音 ん）。浊音、半浊音、促音、长音和拗音将继续连载。

## 开始学习

打开 `index.html` 就能阅读教材和做练习。网页主体不需要登录、API、外部 CDN 或 npm 依赖。标记「听录音」的词使用与教材一同发布的 MP3 真人录音；其他词使用设备的日语语音功能，是否可用取决于浏览器和系统，合成语音不作为高低音的唯一依据。完成记录保存在自己的浏览器里，不会发送到服务器。

## 网站文件

- `index.html`：网页框架
- `style.css`：响应式教材样式
- `lessons.js`：课程目录、课文、沪语拼音与参考音值（`shReading`）、日语东京式词调（`accent` 数组，0 表示无下降点）、练习题
- `app.js`：教材渲染、假名切换、近音卡和互动练习
- `audio/lesson02/`：第二课「下（した）」和「明日（あした）」的本地录音、版权及许可声明
- `.nojekyll`：GitHub Pages 直接发布静态文件

## 继续连载

1. 在 `lessons.js` 的 `lessons` 对象中增加课次数据（如 `02`），参照现有课程结构。
2. 在 `coursePlan` 中把对应课次设成 `available: true`。
3. 校订与课次相关的发音说明、日语高低音与练习题，再重新提交到仓库。此框架可直接显示一般的五十音课次；特殊音课可按教学需要扩展展示结构。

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

2026-12-01 发音校订：

- 以市区中派记录为主要参照，结合指定词境，不把多音字或新老派读法随意混用。
- 片假名仅是近音提示；同时标明所借的沪语实际音值与日语需要调整的地方。
- 每个日语词的读音和对应词义按东京式高低音标下降点，并画音高示意。图中淡色的「が」只用于显示接助词后的调型。「ん」按后续音分别教双唇鼻音、舌尖鼻音、舌背鼻音及鼻化、词尾等情况，而不是固定的 n 或 ng。
- 教材采用简洁的沪语近音提示与日语高低音图。网站不依赖在线词典。设备合成语音遇到容易误读的汉字词时，可在对应单词的 `speakText` 中指定假名，例如「蜜柑」使用「みかん」。

## 真人录音

第二课 `した` 与 `あした` 使用 [Tofugu / WaniKani 的日语词汇发音录音](https://github.com/tofugu/japanese-vocabulary-pronunciation-audio)（[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)）。两个 MP3 保持原始音频内容，只改文件名。详细出处和许可见 `audio/lesson02/NOTICE.txt` 与 `LICENSE.txt`。

课程数据中的 `audioFile` 为相对于网站根目录的音频路径。有录音时直接播放录音，不使用设备合成语音；其他词继续使用原有的朗读功能。
