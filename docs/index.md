<ClientOnly>
  <RoadmapGitGraph  :value="value" />
</ClientOnly>

<script setup>

const value = `---
mode: gitGraph
---

commit id: "C++ 编程语言" ...
branch CPP
checkout CPP
commit id: "代码编辑器"
commit id: "语法约定"
commit id: "构建工具"
checkout main
merge CPP id: "数学" 
branch 数学
checkout 数学
commit id: "数学理论"
commit id: "glm 数学库"
checkout main
merge 数学 id: "渲染器"
`

</script>
