---
title: "CMake 构建工具"
---

> CMake 是跨平台构建工具：一份 CMakeLists.txt 描述工程，生成各平台的构建文件，再调用底层工具编译。

# Markmap 知识体系

::: tree color index

- cmake
  - 安装与检验
    - 官网：https://cmake.org/download/
    - cmake --version # 检验是否可用
  - 工程文件
    - CMakeLists.txt 工程描述文件（按顺序执行）
      - 【必须】声明 Cmake 版本
        - cmake_minimum_required(VERSION 3.24) 最低 CMake 版本
      - 【必须】声明项目工程
        - project(hello LANGUAGES CXX) 工程名 + 编程语言（如 C++）
      - 备好依赖
        - include(FetchContent) 引入 FetchContent 第三方库拉取模块
        - FetchContent_Declare() 下载声明
        - FetchContent_MakeAvailable() 下载第三方库
      - 【必须】创建目标
        - add_executable(ProjectName main.cpp) 生成 ProjectName.exe（main.cpp 入口文件）
      - 向“目标”挂载配置
        - target_link_libraries(目标 PRIVATE glm::glm) 挂载依赖
        - target_compile_features(目标 PRIVATE cxx_std_20) 设置 C++ 标准
        - target_compile_options(目标 PRIVATE /utf-8) 编译选项（MSVC 中文 UTF-8）
    - CMakePresets.json 预设文件
  - 构建流程
    - cmake -B build # 配置：生成 build/ 里的构建配置文件
    - cmake --build build # 构建：编译出 .exe
    - build/Debug/hello.exe # 查看构建产物
- End

:::

# FAQ 常见问题

1. 如何安装 CMake、并检验是否安装成功？

   ::: details 查看答案
   三种安装方式（任选其一）：
   1. **VS 组件**：Visual Studio Installer →「修改」→ 勾选「适用于 Windows 的 C++ CMake 工具」——随 VS 安装，无需单独配置
   2. **winget**：`winget install Kitware.CMake`——一条命令装好并自动加入 PATH
   3. **官网**：https://cmake.org/download/ → Windows x64 安装包，安装时勾选 Add CMake to PATH

   检验：终端执行

   ```bash
   cmake --version
   ```

   输出 `cmake version x.y.z` 即成功；若提示「不是内部或外部命令」，说明 PATH 没生效，重启终端再试。
   :::

2. 如何 Cmake 构建一个最小的 C++ 程序？

   ::: details 查看答案
   一个目录放两个文件：

   ```
   hello/
   ├── CMakeLists.txt
   └── main.cpp
   ```

   `main.cpp`：

   ```cpp
   #include <iostream>
   int main() {
     std::cout << "Hello CMake";
     std::cin.get();  // 等按一下回车再退出
     return 0;
   }
   ```

   `CMakeLists.txt`（最小三行）：

   ```cmake
   cmake_minimum_required(VERSION 3.24)   # 最低 CMake 版本
   project(hello LANGUAGES CXX)           # 工程名 + C++ 语言
   add_executable(hello main.cpp)         # 生成 hello.exe
   ```

   然后两步构建：

   ```bash
   cmake -B build          # 配置：生成 build/ 里的构建文件
   cmake --build build     # 构建：编译出 hello.exe
   ```

   运行 `build\Debug\hello.exe`，打印 "Hello CMake"。
   :::

3. Cmake 如何在构建时自动拉取 C++ 第三方库（如 glm）？

   ::: details 查看答案
   用 CMake 自带的 **FetchContent**，自动拉取发生在**配置阶段**（`cmake -B build` 时），不是编译阶段。CMakeLists.txt 里三步：

   ```cmake
   cmake_minimum_required(VERSION 3.24)

   project(vscode-glm LANGUAGES CXX)

   include(FetchContent)                           # 引入模块
   FetchContent_Declare(glm                        # 声明：仓库 + 锁定版本
      GIT_REPOSITORY https://github.com/g-truc/glm
      GIT_TAG 1.0.3
      GIT_SHALLOW TRUE)                            # 浅克隆：只取 tag 那一次提交，不拉全历史
   FetchContent_MakeAvailable(glm)                 # 下载第三方库

   add_executable(vscode-glm main.cpp)

   target_link_libraries(vscode-glm PRIVATE glm::glm) # 链接：目标名是第 11 行的 vscode-glm
   ```

   配置时 git clone 源码到 build 缓存（之后离线可重复构建），和你的工程一起编译——纯头文件库（glm）零编译成本，下载完直接 include 即用。
   :::

4. 中文注释报 C4819 / 怎么配置 UTF-8 ？

   ::: details 查看答案
   用 `target_` 系列把编译配置挂到目标上（都写在 `add_executable` 之后）：

   ```cmake
   cmake_minimum_required(VERSION 3.24)

   project(vscode-glm LANGUAGES CXX)

   add_executable(vscode-glm main.cpp)

   # 源文件是 UTF-8（中文注释/字符串）：MSVC 默认按系统代码页 GBK 解释会报 C4819
   if(MSVC)
       target_compile_options(vscode-glm PRIVATE /utf-8)
   endif()
   ```

   要点：
   1. `MSVC` 是内置变量：使用微软编译器时为真——`if(MSVC)` 让 `/utf-8` 只在 MSVC 下加（GCC/Clang 不认这个选项，加了反而报错）
   2. `/utf-8` 同时把源文件和执行字符集定为 UTF-8，中文注释/字符串不再报 C4819

   :::
