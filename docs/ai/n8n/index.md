---
title: "n8n 入门"
---

> n8n 是开源的工作流自动化平台：用节点连线把各类服务串起来，实现「当 X 发生时，自动做 Y」——本页记录第一课：它是什么、怎么搭出第一个工作流。

# Markmap 知识体系

::: tree color index

- n8n
  - 是什么
    - 节点式工作流自动化平台
    - 开源 · 可自托管 / 官方云托管
    - 400+ 集成（HTTP · 邮件 · 表格 · IM · AI）
  - 核心概念
    - Node 节点（触发节点 · 动作节点）
    - Workflow 工作流（节点 + 连线 = 数据流）
    - Execution 执行记录（每次运行可回看）
  - 第一个工作流（官方入门）
    - 打开 n8n（云版 / Docker 自托管）
    - 新建工作流
    - 添加触发节点 Trigger manually
    - 添加动作节点 Edit Fields
    - 执行 Execute workflow → 看输出
- End

:::

![n8n 第一个工作流（漫画风）](/diagrams/ai/n8n-workflow.svg)

# FAQ 常见问题

1. 什么是 n8n？

   ::: details 查看答案
   **n8n 是开源的工作流自动化平台**：在可视化画布上把一个个「节点」连起来，节点之间按连线传递数据，形成自动执行的流水线。名字读作 "n-eight-n"（nodemation 的缩写）。

   1. **核心模型**：**触发节点**决定流程何时启动（手动 / 定时 / Webhook / 收到邮件……），**动作节点**负责干活（发请求、改数据、发消息、调 AI），数据以 JSON 在节点间流动
   2. **开源可自托管**：官方有云托管版（n8n.cloud），也可以 Docker 一条命令跑在自己机器/服务器上——数据不出内网、免费
   3. **和 Zapier / Make 的区别**：同类产品多为纯云端闭源；n8n 可自托管、能写自定义代码节点、支持 400+ 集成，扩展性更强
   4. **典型用途**：定时抓取网页 → 清洗数据 → 写入表格/数据库 → 发通知；把 AI 模型接进业务流程（内置 LangChain 节点）

   一句话：**n8n = 可视化编程的「自动化流水线」**，用它把重复的手工操作变成一次搭建、长期自动跑。

   ![n8n 第一个工作流](/diagrams/ai/n8n-workflow.svg)
   :::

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
