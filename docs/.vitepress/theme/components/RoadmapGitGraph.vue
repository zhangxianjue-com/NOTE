<script setup>
import { computed, onMounted, shallowRef } from 'vue'

const MarkmapSketch = shallowRef(null)

// 默认数据：页面不传 value 时使用
const roadmap = `---
mode: gitGraph
---

commit id: "S0 ✔" desc: "阶段 0 · 基础（已完成）：✔ 渲染器原理 / ✔ 坐标系 / ✔ 向量与矩阵 / 矩阵与变换 / 四元数 / C++ 复习"
branch raytracing
checkout raytracing
commit id: "S1" desc: "阶段 1 · CPU 光线追踪：输出第一张图（PPM） → 光线与球求交 → 表面法线与多物体 → 抗锯齿 → 漫反射材质 → 金属材质与反射 → 玻璃与折射 → 相机与视野 → 景深 / 运动模糊 / BVH 加速结构 / 纹理与柏林噪声 / 四边形·实例化·灯光 / 体积（烟雾）/ 蒙特卡洛积分与 PDF / 分层采样与抖动 / 重要性采样 / 路径追踪 / 直接光照采样（NEE）/ 多重重要性采样（MIS）"
branch rasterization
checkout rasterization
commit id: "S2" desc: "阶段 2 · 软件光栅化：画线（Bresenham） → 三角形光栅化与重心坐标 → z-buffer → 透视投影 → 相机变换 → 着色器模型 → 阴影贴图 / 环境光遮蔽 / 镜面反射 / 法线贴图"
branch gpu
checkout gpu
commit id: "S3" desc: "阶段 3 · GPU 实时渲染：你好，窗口与三角形 → 着色器 → 纹理 → 变换与坐标系统 → 相机 → 基础光照与材质 → 模型加载 → 深度·模板·混合·面剔除 → 帧缓冲与后处理 → 阴影映射 / 法线贴图与视差贴图 / HDR 与泛光 / 延迟着色 / SSAO → PBR 理论 / PBR 光照 / IBL 漫反射 + 镜面"
branch engine
checkout engine
commit id: "S4" desc: "阶段 4 · 引擎整合与进阶：场景/材质统一描述层 → 双后端对照渲染 → 多线程与 job 系统 → 资产加载 obj/gltf → 引擎模块整理与测试 → GPU 光线追踪 / 体积渲染 / 降噪"
checkout main
merge engine id: "M4" desc: "路线图完成"
`

const defaultOptions = {
  gitGraphLaneGap: 140,
  gitGraphCommitGap: 108,
}

const props = defineProps({
  /** gitGraph Markdown；不传则使用组件内置的路线图 */
  value: { type: String, default: '' },
  /** 传给 MarkmapSketch 的选项，会覆盖默认值 */
  options: { type: Object, default: () => ({}) },
  /** 容器高度，数字按 px 处理，默认 620 */
  height: { type: [String, Number], default: 620 },
})

const data = computed(() => props.value || roadmap)
const mergedOptions = computed(() => ({ ...defaultOptions, ...props.options }))
const heightStyle = computed(() => ({
  '--roadmap-gitgraph-height':
    typeof props.height === 'number' ? `${props.height}px` : props.height,
}))

onMounted(async () => {
  const mod = await import('@yushukeji/markdown-it-markmap')
  MarkmapSketch.value = mod.MarkmapSketch
})
</script>

<template>
  <div class="roadmap-gitgraph" :style="heightStyle">
    <component
      :is="MarkmapSketch"
      v-if="MarkmapSketch"
      :value="data"
      :options="mergedOptions"
    />
    <div v-else class="roadmap-gitgraph__loading">正在加载 gitGraph…</div>
  </div>
</template>

<style scoped>
.roadmap-gitgraph {
  position: relative;
  height: var(--roadmap-gitgraph-height, 620px);
  margin: 16px 0 10px;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: #1c2231;
}

.roadmap-gitgraph__loading {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #8b95a7;
  font-size: 14px;
}

@media (max-width: 640px) {
  .roadmap-gitgraph {
    height: min(var(--roadmap-gitgraph-height, 620px), 520px);
  }
}
</style>
