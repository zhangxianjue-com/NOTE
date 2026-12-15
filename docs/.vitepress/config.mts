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
    nav: [{ text: "Computer Graphics", link: "/" }],
    sidebar: {
      "/": [
        {
          text: "CPP",
          items: [
            {
              text: "Code Editor",
              link: "/notes/cpp/code-editor",
            },
            { text: "Compiler", link: "/notes/cpp/compiler" },
            {
              text: "Grammar",
              items: [
                { text: "Data", link: "/notes/cpp/data" },
                { text: "Logic", link: "/notes/cpp/logic" },
                { text: "OOP", link: "/notes/002-cpp/coding/oop" },
                { text: "Module", link: "/notes/002-cpp/coding/module" },
              ],
            },
            { text: "CMake", link: "/notes/002-cpp/build/cmake" },
            // {
            //   text: "项目构建",
            //   items: [
            //     { text: "vcpkg 依赖库管理工具", link: "/notes/002-cpp/build/vcpkg" },
            //   ],
            // },
          ],
        },
        {
          text: "Math",
          items: [
            { text: "Basic", link: "/notes/math/" },
            { text: "GLM", link: "/notes/math/glm" },
          ],
        },
      ],
    },
    outline: { label: "本页目录", level: [2, 3] },
    docFooter: { prev: "上一篇", next: "下一篇" },
    lastUpdated: { text: "最近更新" },
    search: { provider: "local" },
  },
});
