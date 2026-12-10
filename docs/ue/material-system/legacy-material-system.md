---
title: "Legacy Material System 传统材质系统"
---

> UE 的传统材质系统：用材质图、材质实例和固定的着色模型描述表面，并编译成一系列 Shader 变体。

# Markmap 知识体系

::: tree color index

- Legacy Material System 传统材质系统
  - 核心概念
    - 材质 Material
    - 材质实例 Material Instance
    - 材质函数 Material Function
    - 材质参数集 Material Parameter Collection
  - 材质图输出
    - Base Color / Metallic / Specular / Roughness
    - Normal / Ambient Occlusion
    - Emissive Color
    - Opacity / Opacity Mask / Refraction
    - World Position Offset / Pixel Depth Offset
  - 三个关键设置
    - Material Domain 材质域
      - Surface / Deferred Decal / Light Function
      - Volume / Post Process / User Interface
    - Blend Mode 混合模式
      - Opaque / Masked / Translucent
      - Additive / Modulate / AlphaComposite
    - Shading Model 着色模型
      - Default Lit / Unlit
      - Subsurface / Preintegrated Skin
      - Clear Coat / Subsurface Profile
      - Hair / Cloth / Eye
      - Single Layer Water / Thin Translucent
  - 参数与变体
    - 动态参数：Scalar / Vector / Texture
    - 静态参数
      - 静态开关 Static Switch
      - 静态组件掩码 Static Component Mask
      - 质量级别 Quality Level
    - Shader Permutation 着色器排列
  - 性能与优化
    - 指令数 / 纹理采样
    - 材质质量级别
    - 母材质与材质实例
    - 半透明 Overdraw
  - 与 Substrate 的关系
    - Substrate 是什么
    - Legacy Material System 和 Substrate
    - 迁移注意事项
  - END

:::

# FAQ 常见问题

1. Legacy Material System 是什么？

   ::: details 查看答案
   UE 的**传统材质系统**（Substrate 之前的材质系统）。在材质编辑器里用节点图把 Base Color、Metallic、Roughness、Normal 等输出连到材质节点，再配合：

   - **Material Domain**：材质用在哪里
   - **Blend Mode**：怎么和背景混合
   - **Shading Model**：怎么参与光照

   引擎把材质图编译成 HLSL，并为不同的静态配置生成多个 **Shader 变体**。UE5 引入 Substrate 后，这套旧系统被称作 **Legacy Material System**，目前仍是默认、兼容性最好的选择。
   :::

2. 材质 Material 和材质实例 Material Instance 有什么区别？

   ::: details 查看答案
   - **Material**：父材质，保存完整节点图和编译后的 Shader；修改它会影响所有子实例
   - **Material Instance**：继承父材质，只覆盖参数（标量 / 向量 / 纹理 / 静态开关等），不复制节点图
   - **Material Instance Dynamic（MID）**：运行时创建，可在蓝图 / C++ 里动态改参数
   - **静态参数**（Static Switch / Static Component Mask / Quality Level）被实例覆盖时会生成新的 Shader 变体；动态参数不会

   实践上通常做一个可配置的**母材质**，再派生出大量材质实例；避免复制多份节点图。
   :::

3. Material Domain 材质域、Blend Mode 混合模式、Shading Model 着色模型 分别决定什么？

   ::: details 查看答案
   - **Material Domain 材质域**：决定材质用在哪里——Surface（表面）、Deferred Decal（贴花）、Light Function（光照函数）、Volume（体积）、Post Process（后处理）、User Interface（UI）等；不同 Domain 支持的输出不同
   - **Blend Mode 混合模式**：决定如何与已有像素混合——Opaque（不透明）、Masked（遮罩）、Translucent（半透明）、Additive（叠加）、Modulate（调制）、AlphaComposite（预乘 Alpha）等；影响排序、Overdraw 和可用输出
   - **Shading Model 着色模型**：决定光照如何计算——Default Lit、Unlit、Subsurface、Preintegrated Skin、Clear Coat、Subsurface Profile、Hair、Cloth、Eye、Single Layer Water、Thin Translucent 等；不同模型要求不同的输入，并影响性能

   这三项属于材质的静态配置，修改后会触发重新编译。
   :::

4. 静态开关 Static Switch 为什么会增加 Shader 变体？

   ::: details 查看答案
   **Static Switch 在编译期求值**，不是运行时分支。每个开 / 关组合都会编译成一份独立的 Shader 变体：

   - 变体越多，材质编译、Cook 和 Shader Cache 的负担越大
   - 显存 / 包体中的 Shader 数量增加
   - 运行时切换静态开关通常需要换材质实例，不能像动态参数那样直接改

   因此静态开关适合**项目级 / 变体级**的开关；动态逻辑优先用普通参数或运行时分支。嵌套多个 Static Switch 时尤其要控制组合数量。
   :::

5. Legacy Material System 和 Substrate 有什么区别？

   ::: details 查看答案
   - **Legacy**：一套固定的材质输出 + 一个 Shading Model；分层 / 多层效果通常靠多个材质、Blend Mode 或贴花组合实现；成熟、稳定、默认开启
   - **Substrate**（原 Strata）：用 **BSDF slab / 算子图**描述材质，一个材质里可以组合多层 BSDF、混合和特殊效果；更灵活，但更新、对平台和性能更敏感
   - 两者不是简单的「新旧替换」：Legacy 仍是大量项目的默认选择；Substrate 需要在项目设置中启用，并可能需要重新组织材质
   - 迁移时先确认 UE 版本、目标平台和性能预算，再决定是否切换

   一句话：**Legacy 是「固定光照模型 + 输出引脚」，Substrate 是「可组合的材质层」**。
   :::

6. 如何优化传统材质？

   ::: details 查看答案
   - **控制指令数和纹理采样**：Material Editor 的 Stats 面板会给出 instruction count / texture samplers；能用常量就别采样
   - **母材质 + 实例**：共享节点图，用实例做变体；避免复制大量相似材质
   - **少用 Static Switch**：每多一个静态开关就多一批 Shader 变体；用 Quality Level 或运行时参数替代部分组合
   - **优先 Opaque / Masked**：半透明会增加 Overdraw 和排序成本；玻璃、烟雾再考虑 Translucent
   - **慎用 World Position Offset / Pixel Depth Offset**：它们会破坏遮挡和深度优化
   - **用材质质量级别**：Low / Medium / High / Epic 下用 Quality Switch 降级
   - **检查 Shader Complexity 视图** 和 `Stat RHI` / `Stat GPU`，定位高开销材质

   优化顺序通常是：先减少材质数量和变体，再减少指令 / 采样，最后才考虑微调节点。
   :::
