---
title: "n8n 自动化流水线"
---

> **n8n = 可视化编程的「自动化流水线」**，用它把重复的手工操作变成一次搭建、长期自动跑。

# Markmap 知识体系

::: tree color index

- n8n
  - Node 节点（触发节点 · 动作节点）
  - Workflow 工作流（节点 + 连线 = 数据流）
- End

:::

# FAQ 常见问题

2. 如何构建第一个工作流？

   ::: details 查看答案
   官方入门（[docs.n8n.io/build-your-first-workflow](https://docs.n8n.io/build-your-first-workflow)）就一个最小闭环：**手动触发 → 加工数据 → 查看输出**。
   1. **① 打开 n8n**：用官方云版注册，或本地 Docker 自托管：
      ```bash
      docker run -it --rm --name n8n -p 5678:5678 docker.n8n.io/n8nio/n8n
      ```
      浏览器访问 `http://localhost:5678`
   2. **② 新建工作流**：Overview 页点「Create Workflow」，进入空白画布
   3. **③ 添加触发节点**：点画布上的 **+**（Add first step）→ 搜索 **Trigger manually**（手动触发）——先不用自动触发，手动点按钮最直观
   4. **④ 添加动作节点**：在触发节点右侧点 **+** → 搜索 **Edit Fields**（Set 节点）→ 添加一个字段，比如 `name` = `n8n`
   5. **⑤ 执行**：点画布下方 **Execute workflow**，节点依次亮起——点开「Edit Fields」节点查看输出面板里的 JSON（`{ "name": "n8n" }`）
   6. **⑥ 保存/激活**：确认无误后 Save；换成自动触发（如 Schedule Trigger）并 Activate，工作流就会按时自动运行

   小技巧：调试时可以 **Pin** 节点的输出数据，固定测试输入，不用每次都重跑上游节点。

   ![构建第一个工作流：三步节点连线](/diagrams/ai/n8n-workflow.svg)
   :::
