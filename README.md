# ink

用 Typora 编辑 Markdown，按目录浏览与搜索。示例可直接运行。建议使用 Node.js 22 或 24 和 Git。

- 首次安装运行 `npm ci`。
- 本机预览运行 `npm run dev`，打开提示地址下的 `/ink/`。修改原稿后重新运行，以刷新聚合副本和目录。
- 发布前运行 `npm run build` 和 `npm run preview`。构建产物位于 site/.vitepress/dist，部署路径为 /ink/。在仓库 Settings → Pages 中选择 GitHub Actions 后，推送到 main 会自动发布到 https://shhcy.github.io/ink/ 。也可在 Actions → Deploy ink to Pages 手动运行。

## 数据源

sources.json 默认包含仓库内的 examples。替换为可信、允许公开的 Git 目录即可。可同时配置多个来源，省略 branch 使用远端默认分支，省略 path 使用仓库根目录。

```json
{"sources":[{"type":"git","repository":"https://github.com/example/notes.git","branch":"main","path":"docs","target":"研究"}]}
```

个人电脑可创建不提交的 sources.local.json，格式相同。例如：

```json
{"sources":[{"type":"local","path":"D:/Notes","target":"笔记"}]}
```

dev 合并两份配置。build 忽略本机配置并重建内容树。公开清单仅接受 Git 和内置 examples。只导入可信的 Markdown，VitePress 可以解析 Vue 代码。源内所有支持的文档均可能进入搜索，图片和 PDF 也请逐一检查。不要公开本地预览服务。

## 目录与原稿

以文件名为菜单名。数字前缀控制排序并从菜单隐藏，链接保留文件名。目录优先进入 index.md，否则进入第一篇。根首页保留给自动目录。assets 不收录 Markdown。使用相对路径引用图片和其他文章。支持 PNG、JPEG、WebP、GIF、PDF。冲突、符号链接或获取失败会中断聚合。
