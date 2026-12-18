# 墨卿｜游戏文案作品集

这是一个纯静态网页作品集，内容涵盖原创世界观、游戏剧本和小说展示。网站不依赖后端服务，可直接部署到 GitHub Pages。

## 在线访问

GitHub Pages 地址：

```text
https://<你的用户名>.github.io/<仓库名>/
```

## 内容构成

- **绮想之后**：后启示录舞台上的原创奇幻世界观，包含三大文明、主要组织、复活死者、能力规则与主线故事。
- **都市神话**：都市奇幻世界观，围绕现代都市、惊奇与虚无主义展开。
- **平田的世界**：悬疑 AVG 游戏故事大纲。
- **思慕魔女之庭**：三段原创游戏文本选段，包含对话脚本与游戏内信件。
- **形状**：《明日方舟》同人二创小说展示。
- **琢夜录**：原创轻古风奇幻短篇小说展示。
- **关于我**：个人优势、项目经历与游戏经历。

## 本地预览

可以直接打开 `index.html`，也可以在目录中启动一个本地静态服务器：

```powershell
python -m http.server 8000
```

然后访问：

```text
http://localhost:8000/
```

## GitHub Pages 发布

本目录已经是可直接发布的静态网站。首次发布时，在本目录初始化 Git 仓库，并推送到 GitHub：

```powershell
git init
git add .
git commit -m "Publish portfolio"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

随后在 GitHub 仓库中进入：

```text
Settings -> Pages
```

设置：

```text
Source: Deploy from a branch
Branch: main
Folder: / (root)
```

保存后等待部署完成即可。

## 目录说明

```text
.
├─ index.html
├─ world.html
├─ urban.html
├─ game.html
├─ witch.html
├─ novel.html
├─ zhuoye.html
├─ profile.html
├─ site.css
├─ site.js
├─ profile.css
├─ profile-adjustments.css
├─ assets/
│  ├─ diagram.jpeg
│  ├─ game-writing-portfolio.pdf
│  └─ fonts/
└─ vendor/
   └─ lucide.min.js
```

## 注意事项

- 发布目录必须保持 `index.html` 位于根层。
- 不要单独删除 `assets`、`vendor`、CSS 或 JavaScript 文件。
- 字体文件较大，首次加载可能需要少许时间。
- 更新内容后，重新生成网页并提交推送即可触发 GitHub Pages 自动部署。

## 联系方式

邮箱：`994076189@qq.com`

## 版权

本项目内容仅供作品展示与求职用途。除明确说明外，不授予复制、改编、商用或二次分发许可。完整条款见 `LICENSE`。
