<ClientOnly>
  <RoadmapGitGraph  :value="value" />
</ClientOnly>

<script setup>

const value = `---
mode: gitGraph
---

commit id: "CPP" desc: "C++ 编程语言"
branch CPP
checkout CPP
commit id: "Code Editor" desc: "代码编辑器" link: "/NOTE/notes/cpp/code-editor"
commit id: "Compiler" desc: "编译器" link: "/NOTE/notes/cpp/compiler"
commit id: "Grammar" desc: "语法约定" 
branch  CPPGrammar
checkout  CPPGrammar
commit id: "Data"
commit id: "Logic"
commit id: "OOP"
commit id: "Module"
checkout CPP
merge CPPGrammar id: "CMake" desc: "构建工具"
checkout main
merge CPP id: "Math"
branch Math
checkout Math
commit id: "Math" desc: "数学基础" link: "/NOTE/notes/math/"
commit id: "glm 数学库"
checkout main
merge Math id: "渲染器"
`

</script>
