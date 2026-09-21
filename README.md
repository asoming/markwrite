<p align="center"><img src="src-tauri/icons/128x128.png" width="80" alt="Markwrite"></p>
<h1 align="center">墨页 · Markwrite</h1>
<p align="center">文件在原处，修改看得见。<br>Your files, with changes you can see.</p>
<p align="center"><a href="README.zh-CN.md">中文介绍</a> · <a href="README.en.md">English guide</a> · <a href="https://asoming.github.io/markwrite/">产品官网 / Website</a> · <a href="https://github.com/asoming/markwrite/releases/latest">下载 / Download</a> · <a href="https://github.com/asoming/markwrite/issues/new/choose">反馈 / Feedback</a></p>
<p align="center"><a href="https://github.com/asoming/markwrite/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/asoming/markwrite?color=4b61db"></a> <a href="https://github.com/asoming/markwrite/actions/workflows/desktop.yml"><img alt="Desktop builds and tests" src="https://github.com/asoming/markwrite/actions/workflows/desktop.yml/badge.svg"></a> <img alt="Linux, Windows and macOS" src="https://img.shields.io/badge/platforms-Linux%20%7C%20Windows%20%7C%20macOS-52677a"> <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-4b61db"></a></p>

本地 Markdown 阅读与编辑工具，**双栏对照、文字差异与 Git 版本管理**放在同一个窗口。直接打开原文件，无需导入知识库或注册账号。

A local Markdown reader and editor with **split views, text differences, and Git version control** in one window. Open files where they live—no vault or account required.

## 下载 / Download

| 系统 / System | v1.2.1 安装包 / Installer |
| --- | --- |
| Windows 10/11 · x64 | [EXE](https://github.com/asoming/markwrite/releases/download/v1.2.1/Markwrite_1.2.1_x64-setup.exe) |
| macOS 14+ · Apple Silicon | [原生 ARM64 DMG / Native ARM64 DMG](https://github.com/asoming/markwrite/releases/download/v1.2.1/Markwrite_1.2.1_aarch64.dmg) |
| macOS 14+ · Intel | [原生 x64 DMG / Native x64 DMG](https://github.com/asoming/markwrite/releases/download/v1.2.1/Markwrite_1.2.1_x64.dmg) |
| Debian / Ubuntu · x86_64 | [DEB](https://github.com/asoming/markwrite/releases/download/v1.2.1/Markwrite_1.2.1_amd64.deb) |
| Linux · x86_64 | [便携包 / Portable tar.gz](https://github.com/asoming/markwrite/releases/download/v1.2.1/Markwrite_1.2.1_linux_x86_64.tar.gz) |

[全部安装包与 SHA-256 / All installers and checksums](https://github.com/asoming/markwrite/releases/latest) · [中文安装说明](README.zh-CN.md#8-安装和更新) · [Installation guide](README.en.md#8-installation-and-updates)

Mac 包为 ad-hoc 签名，尚无 Apple Developer ID 公证；首次打开请参阅[中文说明](README.zh-CN.md#macos-原生安装与操作)。 / Mac builds are ad-hoc signed and not Apple Developer ID notarized; see the [first-launch guide](README.en.md#native-macos-installation).

![Markwrite 真实阅读界面与文件树 / The running app in reading mode with its file tree](screenshots/overview-zh-CN.png)

<a id="31-秒看操作--a-31-second-tour"></a>
<details>
<summary>31 秒真实操作 / 31-second tour：打开文件 → 双栏对照 → 文字差异 → Git 提交</summary>

![原文件打开、同文分栏、文字差异与 Git 提交 / Open files, split views, text differences, and Git commits](screenshots/workflow-demo.gif)

[在官网播放 / Play on the website](https://asoming.github.io/markwrite/#demo) · [下载 MP4 / Download MP4](https://github.com/asoming/markwrite/releases/download/v1.2.1/Markwrite-quick-tour.mp4)

Linux 桌面实录，中英字幕，无声。 / Recorded on Linux with Chinese and English captions, no audio.

</details>

## 从阅读到审阅 / From reading to review

| 功能 / Feature | 用途 / What you can do |
| --- | --- |
| **原文件优先 / Files first** | 双击任意 Markdown，默认只读浏览；文件树跟随父目录，不移动原文件。<br>Open Markdown anywhere in reading mode; keep its folder structure and relative images. |
| **三种模式 / Three modes** | 阅读、可视化编辑与源码随时切换，排版不用记语法。<br>Switch between reading, visual editing, and source; format text with menus and buttons. |
| **双栏与文字差异 / Split views and text diff** | 同一篇或两篇文档并排，两边独立切换三种模式；逐行对齐、逐字查看修改。<br>Compare one or two documents, choose each pane’s mode, and inspect line and character changes. |
| **Git 版本管理 / Git version control** | 查看状态与差异，选择文件提交，逐块解决三方冲突。<br>Review changes, commit selected files, and resolve three-way conflicts. |
| **技术文档 / Technical documents** | 代码块、Mermaid、公式、表格、脚注；相对或内嵌图片，HTML / PDF / DOCX 导出。<br>Code, diagrams, math, tables, footnotes, portable images, and document exports. |
| **可选 AI 助手 / Optional AI assistant** | 自带 API，测试连接，预览并接受修改；密钥可保存在系统凭据库。<br>Bring your API, test connections, and review edits; optionally store keys in the OS credential store. |

Git 功能需要本机安装 Git，面向本地审阅和提交，**不会自动 push**。本地阅读、编辑、对照与导出无需账号；AI、远程图片、发布和更新检查仅在主动使用时联网。

Git must be installed locally; review and commits **never automatically push**. Reading, editing, comparison, and export need no account. AI, remote images, publishing, and update checks connect only when requested.

## 三步开始 / Get started

1. **打开 / Open** — 安装后双击 `.md` 或从文件菜单打开，默认阅读，不导入库。 / Install and open a `.md` file in reading mode, without importing a vault.
2. **切换 / Switch** — 使用右下角工具条或 `Ctrl/⌘ + 1 / 2 / 3` 切换编辑、源码、阅读；快捷键可自定义。 / Use the lower-right toolbar or `Ctrl/⌘ + 1 / 2 / 3` for editing, source, and reading; shortcuts are customizable.
3. **对照 / Compare** — 从「视图」开启同文或双文对照，再从「工具 → Git 版本管理」审阅并提交。 / Open a same-document or two-document split from **View**, then review and commit under **Tools → Git version control**.

[中文完整指南](README.zh-CN.md) · [Full English guide](README.en.md) — 更多截图、操作、AI 接入与已知限制。 / More screenshots, workflows, AI setup, and known limitations.

## 反馈与参与 / Feedback and contributing

操作指南 / Practical guides：[Markdown 逐字对照](https://asoming.github.io/markwrite/zh-CN/guides/markdown-compare/) · [Git 文档管理](https://asoming.github.io/markwrite/zh-CN/guides/git-documents/) · [Linux 默认阅读器](https://asoming.github.io/markwrite/zh-CN/guides/linux-markdown-viewer/) · [English tutorials](https://asoming.github.io/markwrite/#guides)

- [报告问题 / Report a bug](https://github.com/asoming/markwrite/issues/new?template=bug_report.yml) · [功能建议 / Request a feature](https://github.com/asoming/markwrite/issues/new?template=feature_request.yml)
- [开发与贡献指南 / Development and contributions](CONTRIBUTING.md) · [发行记录 / Release history](https://github.com/asoming/markwrite/releases)

技术栈 / Stack：Tauri 2 · React · TypeScript · Rust · CodeMirror 6.

其他作品 / Also by the author：[日序 DeskPlan](https://github.com/asoming/deskplan) — 把文件和计划留在桌面上的本地规划工具。 / A local desktop planner for files and daily plans.

## 许可 / License

Markwrite 原创代码采用 [MIT 许可证](LICENSE)。第三方依赖、主题和字体保留各自许可证；见[主题](public/themes/NOTICE.txt)与[字体](public/fonts/NOTICE.txt)说明。

Original Markwrite code is [MIT-licensed](LICENSE). Third-party dependencies, themes, and fonts retain their own licenses; see the [theme](public/themes/NOTICE.txt) and [font](public/fonts/NOTICE.txt) notices.
