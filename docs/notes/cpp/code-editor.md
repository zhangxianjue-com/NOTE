# Markmap 知识体系

::: tree color index

- Code Editor 代码编辑器
  - Visual Studio Editor 集成代码编辑器
    - 安装 `Visual Studio Installer` 集成开发环境下载工具
    - 配置 C++ 桌面开发环境
  - VS Code 轻量代码编辑器
    - Visual Studio Editor 与 VS Code 之间的区别？
    - 安装 VS Code 编辑器
    - 安装 VS Code 插件
    - 配置 C++ 开发环境(MSVC 编译器)
- END

:::

# FAQ 常见问题

## Visual Studio Editor 集成代码编辑器

1. 如何安装 `Visual Studio Installer` 集成开发环境下载工具？

   ::: details 查看答案
   官方下载页：https://visualstudio.microsoft.com/zh-hans/downloads/，个人/学习用免费的 **Community** 版即可。
   1. 打开下载页 → 在「下载 Visual Studio」下选 Community
   2. 运行安装器 vs_Community.exe
   3. 勾选工作负载「使用 C++ 的桌面开发」→ 安装

   :::

2. 如何配置 C++ 桌面开发环境？

   ::: details 查看答案
   从零到跑出第一个 `.exe` 共五步：**安装环境 → 创建项目 → 编写代码 → 运行代码 → 输出 .exe**。
   1. **① 安装环境**：运行 VS Installer，勾选工作负载「使用 C++ 的桌面开发」，右侧「安装详细信息」默认带 MSVC 工具集、Windows SDK、CMake 工具，点「安装」。安装位置默认 C 盘即可（磁盘紧张可改「安装位置」，但 Installer 本体、.NET SDK、部分 SDK/运行时仍固定在 C 盘）。

      ![VS Installer 勾选工作负载](/diagrams/002-cpp/vs-install.svg)

   2. **② 创建项目**：打开 VS →「创建新项目」→ 模板选「控制台应用」→ 填项目名称与位置 →「创建」，得到 `main.cpp` 与解决方案 `.sln`（以后双击 .sln 即可重新打开项目）。

      ![创建控制台应用项目](/diagrams/002-cpp/vs-new-project.svg)

   3. **③ 编写代码**：在 `main.cpp` 里写第一个程序，`std::cout` 会把内容打印到控制台窗口。

      ![编写 main.cpp](/diagrams/002-cpp/vs-write-code.svg)

   4. **④ 运行代码**：`Ctrl+F5`「开始执行（不调试）」，控制台窗口看到打印输出。

      ![运行代码，控制台看打印输出](/diagrams/002-cpp/vs-run.svg)

   5. **⑤ 输出 .exe**：菜单「生成 → 生成解决方案」（Ctrl+Shift+B），产物在 `项目名\x64\Debug\项目名.exe`，双击即可运行。窗口一闪而过的话，用 Ctrl+F5「开始执行（不调试）」。

      ![生成 exe 并运行](/diagrams/002-cpp/vs-build-exe.svg)

   :::

## VS Code 轻量代码编辑器

> VS Code 是轻量级的代码编辑器，自己组装插件，从而，支持各种开发环境。

1. Visual Studio Editor 与 VS Code 之间的区别？

   ::: details 查看答案
   区别在「集成度」：IDE 把编辑、调试、构建、工程管理做成一个整体，开箱即用；代码编辑器只负责"编辑"，其余能力靠插件拼装。

   | 维度 | IDE（Visual Studio、CLion）          | 代码编辑器（VS Code）       |
   | ---- | ------------------------------------ | --------------------------- |
   | 定位 | 一站式开发环境                       | 轻量编辑器 + 插件生态       |
   | 调试 | 内置调试器，断点/单步/看内存开箱即用 | 靠扩展实现（如 C/C++ 扩展） |
   | 构建 | 内置工程系统（MSBuild / CMake 集成） | 靠插件 + 外部工具链         |
   | 体量 | 重（几 GB 起）                       | 轻（几百 MB）               |
   | 适用 | Windows 平台主力 C++/C# 开发         | 跨平台、多语言、远程/嵌入式 |

   补充：
   1. VS Code 装 C/C++ 扩展 + CMake 扩展后，同样能调 MSVC 编译、断点调试，体验接近 IDE，所以两者能力边界越来越模糊
   2. 真正的区别是「默认集成 vs 按需拼装」：IDE 拿到手就能干活，编辑器要自己搭；代价是 IDE 重、编辑器轻
   3. 两者编辑器窗口本质是同一套技术（VS 2022 起与 VS Code 共享编辑器内核），所以长得像、补全行为像

   :::

2. 如何安装 VS Code 编辑器？

   ::: details 查看答案
   1. **① 下载**：官网 https://code.visualstudio.com/ 下载 Windows 版安装包。
   2. **② 安装**：运行安装器 → 同意协议 → 选安装位置 →「选择附加任务」勾上 **「添加到 PATH」**（重启终端后生效）。

      ![VS Code 安装器勾选附加任务](/diagrams/002-cpp/vscode-installer.svg)

   3. **③ 启动**：，双击【桌面快捷方式】启动即可。

   :::

3. 如何安装 VS Code 插件？

   ::: details 查看答案
   插件（扩展 Extension）是 VS Code 的能力来源——编辑器本体只带基础编辑，中文界面、C/C++ 支持、主题等都靠插件拼装（这也是它「轻量」的原因）。
   1. **① 打开扩展市场**：按 `Ctrl+Shift+X`，或点左侧活动栏的方块图标，切到扩展视图。
   2. **② 搜索并安装**：搜索框输入插件名 → 选中结果 → 点「安装」（Install）。常用两个：
      - **Chinese (Simplified) Language Pack**：搜 `Chinese`，安装后界面变中文（语言包需重启生效）
      - **C/C++**（ms-vscode.cpptools）：搜 `C++`，提供自动补全与调试支持
   3. **③ 重启生效**：大部分插件装完即用；语言包装好后右下角会弹「Change Language and Restart」提示，点它重启 VS Code 即可。
   4. **④ 卸载 / 禁用**：扩展视图中右键插件 → Uninstall（卸载）或 Disable（仅禁用，可随时恢复）。

   :::

4. 如何配置 C++ 开发环境(MSVC 编译器)？

   ::: details 查看答案
   从零到能一键编译、断点调试并输出 `.exe`，共 7 步：**安装环境 → 配置终端 → 创建项目 → 编写代码 → 一键编译（tasks.json）→ F5 调试（launch.json）→ 输出 .exe**。
   1. **① 安装环境**：安装「Visual Studio Installer」→ 勾选工作负载「使用 C++ 的桌面开发」（自带 MSVC 工具集 `cl` 与 Windows SDK）→ 安装；VS Code 扩展市场安装 **C/C++** 扩展（ms-vscode.cpptools，提供自动补全与 `cppvsdbg` 调试器）。

      ![VS Code 装扩展并继承 MSVC 环境](/diagrams/002-cpp/vscode-install.svg)

   2. **② 配置终端（一次性，免去每次从 Developer Command Prompt 启动）**：`cl` 不在系统 PATH，平时靠 `vcvars64.bat` 注入 MSVC 环境变量（PATH、INCLUDE、LIB）。把集成终端配成自动执行该脚本的 profile，之后正常启动 VS Code 即可：
      - `Ctrl+Shift+P` →「Preferences: Open User Settings (JSON)」→ 加入（已有设置则合并这两项）：

      ```json
      {
        "terminal.integrated.profiles.windows": {
          "VS 2026 Dev": {
            "path": "cmd.exe",
            "args": ["/k", "D:\\Apps\\VS\\App\\VC\\Auxiliary\\Build\\vcvars64.bat"]
          }
        },
        "terminal.integrated.defaultProfile.windows": "VS 2026 Dev"
      }
      ```

      - 新建终端即带 MSVC 环境，`cl` 直接可用。路径找法：命令行运行下面这条（`vswhere.exe` 不在 PATH，必须写完整路径），得到 VS 安装目录后，脚本在 `<安装目录>\VC\Auxiliary\Build\vcvars64.bat`：

      ```cmd
      "C:\Program Files (x86)\Microsoft Visual Studio\Installer\vswhere.exe" -latest -property installationPath
      ```

      本机输出 `D:\Apps\VS\App`，所以脚本路径就是 `D:\Apps\VS\App\VC\Auxiliary\Build\vcvars64.bat`。

   3. **③ 创建项目**：VS Code 没有项目模板，以文件夹为单位——新建 `hello-cpp` 文件夹 → 菜单 File → Open Folder 打开 → 新建文件 `main.cpp`。

      ![新建文件夹与 main.cpp](/diagrams/002-cpp/vscode-new-project.svg)

   4. **④ 编写代码**：在 `main.cpp` 里写第一个程序。

      ```c++
      #include <iostream>

      int main()
      {
          std::cout << "hello world" << std::endl;
          std::cin.get();
          return 0;
      }
      ```

   5. **⑤ 配置 tasks.json（一键编译）**：项目根目录新建 `.vscode/tasks.json`，把编译命令注册成任务：

      ```json
      {
        "version": "2.0.0",
        "tasks": [
          {
            "label": "编译 main.cpp",
            "type": "shell",
            "command": "call D:\\Apps\\VS\\App\\VC\\Auxiliary\\Build\\vcvars64.bat && cl /EHsc main.cpp",
            "options": {
              "shell": {
                "executable": "cmd.exe",
                "args": ["/d", "/c"]
              }
            },
            "group": { "kind": "build", "isDefault": true },
            "problemMatcher": "$msCompile"
          }
        ]
      }
      ```

      `Ctrl+Shift+B` 一键编译 → 生成 `main.exe`；

      ![集成终端编译运行](/diagrams/002-cpp/vscode-run.svg)

   6. **⑥ 配置 launch.json（F5 调试）**：项目根目录新建 `.vscode/launch.json`，`preLaunchTask` 引用上一步的任务名，实现「F5 → 自动编译 → 启动调试」：

      ```json
      {
        "version": "0.2.0",
        "configurations": [
          {
            "name": "调试 main.exe（MSVC）",
            "type": "cppvsdbg",
            "request": "launch",
            "program": "${workspaceFolder}/main.exe",
            "cwd": "${workspaceFolder}",
            "preLaunchTask": "编译 main.cpp"
          }
        ]
      }
      ```

      行号左侧单击打红点 → `F5` 停在断点；`F10` 逐过程 / `F11` 逐语句单步，左侧面板查看变量与调用堆栈。字段详解见上方「配置文件」章节。

   7. **⑦ 手动编译与输出 .exe**：也可以不建任务，直接在集成终端敲 `cl /EHsc main.cpp` 编译；`cl` 默认在文件夹里生成与源文件同名的 `main.exe`，双击即可运行，改名用 `cl /EHsc /Fe:app.exe main.cpp`。

      ![编译产物 main.exe](/diagrams/002-cpp/vscode-build-exe.svg)

   :::
