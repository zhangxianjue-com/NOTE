# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概览

CG 图形学学习项目：VitePress 笔记站点（`docs/`）+ C++ demo（`demos/`）+ 发布工具（`tools/`）。文档全中文，代码注释也以中文为主。

## 部署架构（最重要，跨多文件才能看懂）

GitHub Pages **部署 gh-pages 分支根目录**，站点构建产物**不进 main**：

1. `npm run docs:build`（在 `docs/` 下）= `vitepress build`（输出到 `.vitepress/dist/`）+ `scripts/publish-site.mjs`（确保 `dist/.nojekyll` 存在）
   - 不能把 VitePress outDir 直接设为 `docs/`：构建强制 emptyOutDir 会连源文件一起删，所以构建到 `.vitepress/dist`（gitignore 的中间产物）
2. 发布器（C++）把 dist 推成 gh-pages 分支**根目录**：独立临时 index（`GIT_INDEX_FILE`）`git add -f docs/.vitepress/dist` → `git write-tree --prefix` 把 dist 子树提为根目录树 → `git commit-tree` 生成孤儿提交（`CGPublish` 身份，gh-pages 只保留最新一次快照）→ `git push <sha>:gh-pages --force`。全程不碰 main 和用户自己的 index/HEAD；流程在 %TEMP% 的 bat 脚本里执行，结果经结果文件回传（cmd 退出码经 call/&& 传播不可靠，勿改回依赖 exit code）
   - ⚠️ gh-pages 分支上必须是**站点文件本身**（根目录有 index.html），不能把整个仓库推上去——根下没有 index.html 时 Pages 构建失败，线上会一直保留上一次旧部署
3. `dist/.nojekyll` 必须存在（Pages 会用 Jekyll 排除点开头目录导致 404，publish-site.mjs 会自愈创建）
4. **发布时不 pull 远端**（用户明确要求：直接以本地构建内容推送）；main 的提交推送由用户自行管理，远端有别人提交时 push 会被拒，需手动 `git pull --rebase`

⚠️ `docs/` 里只有源文件：`*.md`、`public/`、`.vitepress/`、`scripts/`；`.vitepress/dist/` 是构建中间产物（gitignore），**不要手改产物**。Pages 的 Source 需在 GitHub Settings→Pages 设为 gh-pages 分支（根目录）——2026-11-25 已确认：线上旧内容 = 该设置还指向旧来源（main/docs），gh-pages 推得再勤也不会生效；发布器现在会在发布后对比线上 hashmap.json 报警这个问题。

## 常用命令

```bash
# 文档站点（在 docs/ 下）
npm run docs:dev        # 本地开发服务器
npm run docs:build      # 构建到 .vitepress/dist + 确保 dist/.nojekyll
npx vitepress build     # 仅验证构建，产物留在 .vitepress/dist
# ⚠️ Git Bash 下用大写盘符路径（cd /E/Github/NOTE/docs）：cwd 为小写 e:\... 时
# VitePress 1.6.4 比较 page chunk 路径大小写不一致，会报
# "Cannot read properties of undefined (reading 'imports')"（与站点代码无关）

# 发布器（C++ 版，tools/publisher-cpp/）
cmake --preset vs2026
cmake --build build/vs2026 --config Release
cp build/vs2026/Release/yushu-project-management.exe tools/   # ⚠️ 运行中的 exe 被锁定，先关闭
"tools/yushu-project-management.exe" --cli all               # 或 build / publish / verify / open，--repo 指定仓库路径

# demos（每个 demo 是独立 CMake 工程，各自目录下执行）
cd demos/phase1-GLM
cmake --preset vs2026
cmake --build build/vs2026 --config Release
build/vs2026/Release/glm_demo.exe

# 无预设的 demo（005 无 CMakePresets.json）
cmake -S . -B build
cmake --build build --config Release
build/Release/vscode-glm.exe
```

本机 CMake：winget 装的 Kitware CMake 4.4.4 在 PATH；VS 2026（18.12）装在 `D:\Apps\VS\App`，自带 CMake 组件已装（2026-11-26 验证，旧 C 盘 VS 2022 Build Tools 已卸载）。vcpkg 装在 `D:\Apps\vcpkg`，001 用 manifest 模式（CMakePresets 以 `toolchainFile` 硬编码引用），005 改用 FetchContent 拉取 GLM、不依赖 vcpkg。

## 结构要点

- **docs/**：笔记页面直接以 Markdown 维护在 `docs/notes/`（曾用 Excalidraw 生成，**已彻底移除，不要再引入**）；侧边栏是 `docs/.vitepress/config.mts` 里的静态配置（没有自动清单）；配图 SVG 放 `docs/public/diagrams/`，页面里用普通 md 图片语法引用。自定义 markdown 容器 `::: tree` 已抽成独立包 **`markdown-it-tree`**（npm `^0.1.1`，源码在 `git@github.com:yushu-software/markdown-it-tree.git`；本仓库不再保留源码），docs 在 `config.mts` 里 `md.use(treePlugin)` / `md.use(faqPlugin)`，包内 `src/style.css` + `src/vitepress.css` 提供样式，docs 的 `.vitepress/theme/style.css` 只留站点级覆盖——注意 theme 入口是 `index.js`，Vite 扩展名解析 js 优先于 ts。渲染用真实字符 ├── / │ / └── 逐行输出（不用 CSS 伪元素/边框拼装），前缀空格必须输出为 `&nbsp;`（VitePress 构建的 HTML 压缩会把连续普通空格折叠成一个，导致 │ 列错位）。⚠️ vitepress 内置（vendored）markdown-it 的 `bMarks`/`sCount`/`getLines` 语义与标准版不同（bMarks=行首、首个非空格=bMarks+tShift、getLines 返回空串），包内 `src/tree.js` 已保留兼容写法
- **知识树 ↔ FAQ 联动**：`markdown-it-tree` 包的 `src/faq-index.js` 在构建期扫描每页 `# FAQ 常见问题` 区域，给每个问题和「直接挂着问题的 h2/h3」建索引；`src/tree.js` 按「问题精确 → 问题唯一包含 → 章节精确」把**唯一命中**的树节点渲染成 `.tree-faq-link`（带 `?` 徽章），点击由 `src/client.js` 的 `setupFaqModal` 用 `<dialog>` 弹出答案，章节节点弹出问题列表（可返回）。链接带 `target="_self"` 以绕开 VitePress 路由在 window 捕获阶段对 hash 链接的拦截；无 JS 时退回普通锚点；匹配不到/命中多个的节点保持普通文本。**笔记正文不需要手写链接**，FAQ 仍是唯一内容源
- **markdown-it-tree（独立仓库）**：独立 markdown-it 包（无构建 ESM + 手写 `d.ts`，`package.json` exports 指向 `src/`），npm 当前 0.1.1，源码在 `git@github.com:yushu-software/markdown-it-tree.git`（本仓库不再保留源码，docs 只依赖 npm 包）。`src/tree.js` 解析 `::: tree`；`src/faq-index.js` 构建 FAQ 索引；`src/client.js` 提供 `setupFaqModal` / `closeFaqModal`；`src/style.css` 为基础样式，`src/vitepress.css` 映射 VitePress 变量。docs 安装 npm 版本（`^0.1.1`）：改包需在独立仓库进行，`npm version patch --no-git-tag-version` + `npm publish`（2FA 可用 `--otp` 或带 bypass 2FA 的 granular token），再在 docs 里 `npm update markdown-it-tree`；本地联调可 clone 该仓库后 `npm link` 或在 docs 临时用 `file:`
- **roadmap gitGraph**：`docs/notes/roadmap.md` 的「Markmap 知识体系」使用 `@yushukeji/markdown-it-markmap` 的 gitGraph 模式（Vue 3 组件）。包装组件在 `docs/.vitepress/theme/components/RoadmapGitGraph.vue`，theme 里全局注册；页面用 `<ClientOnly>` 包裹，组件内部动态 import，避免 SSR 加载 DOM 依赖。组件支持 `value` / `options` / `height` props：`roadmap.md` 用内置默认数据，首页 `docs/index.md` 通过 `:value` 传入自己的 CPP / 数学 / 渲染器图。原静态树保留在「查看纯文本路线图」details 中
- **tools/publisher-cpp/**：C++20 + FTXUI（FetchContent 拉 v6.1.9）重写的「yushu-project-management」。`src/` 四模块：`main.cpp` 入口分发（`--cli` 参数 → 命令行模式，否则 TUI）、`engine.cpp`（构建/发布/验证流程：`CreateProcessW`+管道执行命令、WinHTTP 验证站点）、`cli.cpp`、`tui.cpp`（全屏终端 UI + 工作线程）。`tools/yushu-project-management.exe` 是**被 git 跟踪的编译产物**，源码改动后要重新编译复制
- **demos/**：2026-11-25 已清空；内容由用户手动编写重建，**不要用 AI 生成 demo 内容**。原结构供参考：每阶段一个独立目录（如 `phase1-GLM`），各自带 CMakeLists.txt + CMakePresets.json，GLM 通过 FetchContent 引入（纯头文件）
- **重构进行中**：根 `CMakeLists.txt`/`CMakePresets.json`、`engine/`、`third_party/` 已被用户删除，demos 暂时是独立工程；README 的「构建」章节因此过期，以各 demo 目录内实际配置为准

## 约定

- 发布器以 `user.name=CGPublish` 身份提交（`deploy: CG 笔记站点 <时间>`），不要用个人身份发 deploy 提交
- Claude Code 的 git 提交信息结尾加 `Co-Authored-By: Claude Code <noreply@anthropic.com>`
- 用户是中文使用者，回复和文档用中文
- md 笔记按统一模板写，页面由四部分组成（示例：`docs/notes/04-unreal/game-animation/motion-matching.md`）：
  1. frontmatter 写 `title`（页面不写 H1 标题）
  2. `> 一句话概述`：一句话概括整页内容
  3. `# Markmap 知识体系`：用自定义容器 `::: tree` 画目录树（与 `::: details` 同语法，以 `:::` 闭合；内容是 Markdown 嵌套列表——**第一个顶层列表项是根标题**，其余项按缩进渲染成 ├──/└── 分支树，每 2 空格一级（兼容 4 空格），空列表项 `-` 直接忽略、不渲染空行；目录名带 `/`，裸 URL 自动变链接）。可选参数写在 `::: tree` 后、空格分隔：`color`（按层级配色：蓝→绿→橙→紫→青，亮暗模式自适应）、`index`（自动编号，第一级根标题无序号，二级起为 `1.`、`1-1.`、`1-1-1.`），如 `::: tree color index`；`- END` 是特殊标记（树尾收束）：**不参与 index 序号、不受序号影响，无论写在哪个层级都提为第一级并排在最后**（渲染为 `└── END`）；配图放树之后
  4. `# FAQ 常见问题`：有序列表列问题（问题以？结尾独占一行），答案缩进写在问题下方、用 `::: details 查看答案` 折叠块包裹；答案里可配图、可嵌套有序列表分步
- 笔记配图用手绘 **SVG 示意图**，放 `docs/public/diagrams/<章节>/`，页面用普通 md 语法 `/diagrams/<章节>/xxx.svg` 引用。
  - **默认风格：钢笔手绘风（2026-12-04 用户决定，所有新配图统一使用）**，参考样品 `docs/public/diagrams/00-style-test/vector-pen.svg`：
    1. 暖白纸底 `#faf8f0` + 细颗粒噪点；不画分镜框，不用大面积色块
    2. 蓝黑钢笔墨水 `#26364a` 为主；红墨水 `#a63d33` 只少量用于批注、分量数字、圈重点等强调
    3. `feTurbulence`（fractalNoise，baseFrequency≈0.028）+ `feDisplacementMap`（scale≈1.7）轻微位移模拟手抖；线条细（1.5~2.7px），关键线条用双笔触复描；箭头画开放式手绘箭头
    4. 阴影用单向细排线 `<pattern>`（斜线），直角/角落可叠反向排线交叉加深
    5. 文字用手写体 `"Segoe Print", "KaiTi", "STKaiti", cursive`（英文/数字优先 Segoe Print，中文回退楷体）；标题可加红墨水波浪下划线；可加步骤旁注、手写圈注、页脚钢笔尖/墨滴涂鸦
    6. 宽度约 720；整体构图可轻微旋转（±1°）更自然
  - **旧风格（仅存量图片保留，新增配图默认不再使用；用户明确指定时除外）**：
    - **图形学**（`docs/notes/`、首页等）：传统技术风（参考 `docs/notes/002-cpp/editor/visual-studio.md` 的 FAQ 配图）：
      1. 画「示意界面」而非伪造截图：只画关键元素（勾选框、标签页、行号、按钮、卡片 + 箭头流程），不追求像素级还原
      2. 统一视觉：白底；圆角矩形面板——普通 `#f8f9fa` 底 + `#dee2e6` 边，强调面板 `#e7f5ff` 底 + `#1971c2` 边；标题 20px 加粗 `#343a40`；正文 14px `#495057`；注释 13px `#868e96`；中文 `Segoe UI, Microsoft YaHei, Helvetica, sans-serif`，代码 `Consolas, monospace`；快捷键用圆角胶囊徽章（浅蓝/浅黄底）
      3. 宽度约 720，多步流程用箭头串联的卡片布局
      4. 绘制前尽量搜索网上真实界面图（官方文档/截图）作参照，元素名称、布局与真实 UI 一致，不要凭空乱画
    - **人工智能（`docs/ai/`）**：**漫画风**，参考样品 `docs/public/diagrams/00-style-test/vector-comic.svg`：
      1. 暖白底 `#fffdf7` + 黑色粗分镜框（`#1a1a1a`，5px）
      2. 手绘抖动滤镜：`feTurbulence`（fractalNoise，baseFrequency≈0.025）+ `feDisplacementMap`（scale≈2.4），应用于线条/图形组
      3. 粗描边（3.5~7px，`stroke-linecap="round"`）；漫画粗箭头用带缺口的 marker（红底黑边）
      4. 标题：黄色记号笔贴条（`#ffe066`，微微旋转）+ 900 粗黑字；角落可加网点图案（`<pattern>` 半调圆点，`#ffa94d`）
      5. 可选用对话气泡 + 简单拟人表情、漫画符号（!!、✦）强调
      6. 配色：红 `#e03131` / 黄 `#ffe066`·`#ffd43b` / 黑 `#1a1a1a` / 暖白 `#fffdf7`；宽度约 720
