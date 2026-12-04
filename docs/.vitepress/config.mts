import { defineConfig } from "vitepress";
import { treePlugin, faqPlugin } from "markdown-it-tree";

export default defineConfig({
  base: "/NOTE/",
  lang: "zh-CN",
  title: "NOTE",
  description: "从零学习计算机图形学：路线图、笔记与渲染引擎",
  markdown: {
    math: true,
    config: (md) => {
      md.use(treePlugin);
      md.use(faqPlugin);
    },
  },
  themeConfig: {
    nav: [
      { text: "Computer Graphics", link: "/" },
      { text: "Artificial intelligence", link: "/ai/" },
      { text: "Divination", link: "/shushu/" },
    ],
    // 按路径前缀区分侧边栏：/ai/ 用 AI 侧边栏，其余（图形学笔记/工具）用默认侧边栏
    sidebar: {
      "/ai/": [
        {
          text: "人工智能",
          items: [{ text: "AI 学习笔记", link: "/ai/" }],
        },
        {
          text: "n8n",
          items: [{ text: "n8n 自动化流水线", link: "/ai/n8n/" }],
        },
      ],
      "/shushu/": [
        {
          text: "术数",
          items: [{ text: "术数笔记", link: "/shushu/" }],
        },
        {
          text: "基础知识",
          items: [
            { text: "阴阳", link: "/shushu/basics/yinyang" },
            { text: "五行", link: "/shushu/basics/wuxing" },
            { text: "天干地支", link: "/shushu/basics/tiangan-dizhi" },
            { text: "六爻", link: "/shushu/basics/liuyao" },
            { text: "八卦", link: "/shushu/basics/bagua" },
          ],
        },
      ],
      "/": [
        {
          text: "基础知识",
          items: [
            {
              text: "理论基础",
              items: [{ text: "数学基础", link: "/notes/001-theory/math" }],
            },
            {
              text: "CPP 编程语言",
              items: [
                {
                  text: "代码编辑器",
                  items: [
                    { text: "Visual Studio 编辑器", link: "/notes/002-cpp/editor/visual-studio" },
                    { text: "VS Code 编辑器", link: "/notes/002-cpp/editor/vs-code" },
                  ],
                },
                {
                  text: "编码",
                  items: [
                    { text: "编译器", link: "/notes/002-cpp/coding/compiler" },
                    { text: "数据类型", link: "/notes/002-cpp/coding/data-types" },
                    { text: "语句", link: "/notes/002-cpp/coding/statement" },
                    { text: "面向对象编程", link: "/notes/002-cpp/coding/oop" },
                    { text: "模块化编程", link: "/notes/002-cpp/coding/module" },
                  ],
                },
                {
                  text: "项目构建",
                  items: [
                    { text: "CMake 构建工具", link: "/notes/002-cpp/build/cmake" },
                    { text: "vcpkg 依赖库管理工具", link: "/notes/002-cpp/build/vcpkg" },
                  ],
                },
                {
                  text: "第三方库（协同合作）",
                  items: [{ text: "GLM 数学库", link: "/notes/002-cpp/library/glm" }],
                },
              ],
            },
          ],
        },
        {
          text: "工具",
          items: [{ text: "yushu-project-management", link: "/tools/publisher" }],
        },
      ],
    },
    outline: { label: "本页目录", level: [2, 3] },
    docFooter: { prev: "上一篇", next: "下一篇" },
    lastUpdated: { text: "最近更新" },
    search: { provider: "local" },
  },
});
