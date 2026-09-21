export const guides = {
  en: [
    {
      slug: 'markdown-compare',
      title: 'Compare Markdown documents, source and reading side by side',
      description: 'Use Markwrite to view one Markdown document in two modes, compare two files side by side, and inspect line and character differences, including unsaved edits.',
      intro: 'Review a revised PRD against its previous version, keep a research note beside a README, or check Markdown source against its rendered result. Choose the view that matches the question you are trying to answer.',
      sections: [
        {
          id: 'same-document',
          title: 'Check source and rendering in one document',
          steps: [
            'Open a Markdown file and choose View → Source + reading (same document). Only one open file is required.',
            'The left pane starts in source mode and the right pane in reading mode. Change either pane to Read, Edit or Source using its mode controls.',
            'Edit in either editable pane to see the other view update. Drag the divider to adjust the width, or close the right pane to return to a single view.',
          ],
          paragraphs: [
            'Both panes share the same document and save state; this does not create a copy or a second version. It is useful for checking tables, links and formatting while writing.',
          ],
          screenshot: {
            key: 'same-document',
            alt: 'The same Markdown document in Markwrite, with source on the left and rendered reading on the right',
            caption: 'One file, two views. Edits update the shared document.',
          },
        },
        {
          id: 'two-documents',
          title: 'Keep two different files in view',
          steps: [
            'Open both Markdown files in the same Markwrite window, then choose View → Compare documents side by side.',
            'Choose the second file from the selector at the top of the right pane.',
            'Set each pane to the mode you need. For example, read the old specification on the left while editing the new one on the right.',
            'Enable Sync scroll to move through both documents by relative position. Leave it off when the passages you are comparing occur in different places.',
          ],
          paragraphs: [
            'The two files retain separate edits, undo histories and save operations. Linked scrolling follows relative positions; it does not match headings or align equivalent sentences.',
          ],
        },
        {
          id: 'text-differences',
          title: 'Find exactly which words or parameters changed',
          steps: [
            'With two different documents side by side, click Text differences in the right toolbar.',
            'Read red deletions on the left and green additions on the right. Changed lines also highlight individual characters.',
            'Use Previous change and Next change to move between differences. Expand folded unchanged passages when you need more context.',
          ],
          paragraphs: [
            'The comparison uses the current text in each pane, including unsaved edits. That makes it useful for checking small changes to Chinese text, numbers or ROS parameters before saving.',
          ],
          screenshot: {
            key: 'text-diff',
            alt: 'Markwrite aligning two Markdown documents with original line numbers and character-level change highlights',
            caption: 'Line alignment and character highlights expose small changes in the Markdown text.',
          },
        },
        {
          id: 'comparison-limits',
          title: 'Know what the comparison includes',
          paragraphs: [
            'Text differences is a review view. It does not copy changes between the files or overwrite either file. Return to an editing pane when you want to make a change.',
            'It compares Markdown text, including syntax, spaces, line endings and the final newline. It does not compare image pixels or the visual appearance of rendered pages.',
            'The pair is limited to two million characters and 12,000 lines. Complex comparisons may time out with a message. Use smaller documents or ordinary side-by-side reading if the comparison cannot complete.',
          ],
        },
      ],
    },
    {
      slug: 'git-documents',
      title: 'Review and commit Markdown documents with Git',
      description: 'Review local Git changes in Markwrite, choose files to commit, and resolve document conflicts with a three-way view. Files stay in their existing repository.',
      intro: 'A README, project plan or experiment log can evolve alongside the code it describes. Markwrite lets you inspect saved changes and create local Git commits from the same application you use to read and edit the document.',
      sections: [
        {
          id: 'open-repository',
          title: 'Open the folder you already use',
          steps: [
            'Install Git on your computer if it is not already available, and make sure your Git author identity is configured for commits.',
            'Choose File → Open folder and select your project folder, then open Tools → Git version control.',
            'Check the displayed branch and file status. If the folder is not yet a repository and you want to track it, choose Initialize Git in this folder.',
          ],
          paragraphs: [
            'Existing repositories stay in place. Initializing a new repository adds Git metadata to the selected folder; you do not need to import documents into a separate library.',
          ],
          screenshot: {
            key: 'git',
            alt: 'Markwrite showing a Git branch, changed files, a diff and the local commit controls',
            caption: 'Inspect the repository branch and changed files before creating a local commit.',
          },
        },
        {
          id: 'review-and-commit',
          title: 'Review saved changes and commit selected files',
          steps: [
            'Save the document changes you want Git to record. Git works with files on disk; unsaved editor text is not a commit.',
            'Click a changed file in the Git panel to inspect its diff. Review both working-tree and staged changes when they are present.',
            'Select the files that belong in this change and enter a useful commit message, such as “Clarify installation steps”.',
            'Click Commit selected files. Markwrite reports the identifier of the created local commit.',
          ],
          paragraphs: [
            'For an ordinary commit, only explicitly selected files are included. Keep unrelated document changes out of the selection so the history explains one change at a time.',
          ],
        },
        {
          id: 'resolve-conflicts',
          title: 'Resolve a merge conflict with three versions',
          steps: [
            'When the repository has a conflicted file, click Three-way comparison next to it. Review Base, Ours and Theirs.',
            'For each conflict, choose Use ours, Use theirs or Use both. Use base is available for a block when its conflict data includes the base. You can also edit the final result.',
            'Click Save resolution, review the saved result, then click Mark resolved in the Git panel.',
            'Once all conflicts are resolved, choose Select all staged files, enter a message and click Complete merge commit.',
          ],
          paragraphs: [
            'A merge commit includes all staged files. Inspect that complete set before finishing. Marking a file resolved stages its current disk contents, so saving the intended result comes first.',
          ],
        },
        {
          id: 'local-git-limits',
          title: 'Keep local history and remote synchronization separate',
          paragraphs: [
            'This workflow creates local commits and does not automatically push to GitHub or another remote. Use your preferred Git tools for fetching, pulling and pushing.',
            'Conflict resolution refuses to overwrite a file when the expected disk or index version has changed. Resolve unsaved edits or disk conflicts in an open document before saving a merge result.',
            'Large Git diffs can exceed the application preview limit and require a system Git tool. Binary files do not have a text preview. Git history also does not replace a separate backup.',
          ],
        },
      ],
    },
    {
      slug: 'linux-markdown-viewer',
      title: 'Open Markdown files on Linux with Markwrite',
      description: 'Install Markwrite on Linux, set it as the default Markdown application, and read .md files with relative images in their original project folders.',
      intro: 'Reading a README, a technical report or a set of project notes should not require moving the files into a library. Markwrite opens the original Markdown file and starts in reading mode unless you change that preference.',
      sections: [
        {
          id: 'install-linux',
          title: 'Choose the Linux package',
          paragraphs: [
            'Official Linux packages target x86_64. On Debian or Ubuntu, download the .deb from the official release and open it with the system package installer.',
            'For the portable .tar.gz, extract the archive into a folder you intend to keep. Open a terminal in the extracted folder and run the launch script below. Both package types require system GTK and WebKitGTK 4.1 libraries; the portable archive is not a self-contained runtime.',
            'To add the portable installation to the application menu and create a desktop shortcut, run ./scripts/install-desktop.sh from that same folder. The shortcut is named Markwrite. Keep the extracted folder in place because the launcher points to it.',
          ],
          code: './scripts/launch.sh',
        },
        {
          id: 'default-application',
          title: 'Make Markwrite the default for Markdown',
          steps: [
            'Launch the installed desktop application and open Settings with Ctrl+, or from the application menu.',
            'Select Files on the left. Under Default application, click Set as default.',
            'Use Refresh status to confirm the association. Then double-click an .md or .markdown file in your file manager.',
            'If the system has not confirmed the association, use its default-application or Open With controls to select Markwrite, then return and refresh the status.',
          ],
          paragraphs: [
            'The association targets Markdown file types. It does not replace the default application for ordinary .txt files. Linux file-manager settings vary between desktop environments.',
          ],
        },
        {
          id: 'read-original-files',
          title: 'Read the original file and its relative images',
          steps: [
            'Double-click a file after setting the association, or use File → Open in Markwrite. No library import is required.',
            'Read the rendered document. The file tree can follow its parent folder, while the Markdown file and existing images remain at their original paths.',
            'Use Ctrl+F to find text in the current document. If editing is needed, use Ctrl+1 for editing or Ctrl+2 for source; Ctrl+3 returns to reading.',
          ],
          paragraphs: [
            'The default opening mode is configurable under Settings → Editor. The shortcuts above are the defaults and can be changed under Settings → Shortcuts.',
            'Relative image paths are resolved from the document location, including Chinese names and spaces within permitted locations. When sending the document to another computer, include its image files and preserve their relative folders, or use the document-and-attachments ZIP export.',
          ],
          screenshot: {
            key: 'overview',
            alt: 'Markwrite reading a Markdown document on Linux with the original folder tree in its sidebar',
            caption: 'Open files where they live, with reading mode as the default.',
          },
        },
        {
          id: 'startup-and-boundaries',
          title: 'Understand startup, saving and offline use',
          paragraphs: [
            'An ordinary launch does not reopen previous documents or folders. Double-clicking a file when the application is closed opens that file; subsequent opens during the same running session add document tabs.',
            'Reading mode does not edit the source. After editing, saving or automatic saving can write changes to disk. Discarding unsaved changes on exit cannot undo an earlier save.',
            'Local reading and editing need no account. Optional AI, remote images, publishing and update checks use the network when those features are used.',
            'The per-file limit is 32 MiB. Startup and scrolling depend on the machine, runtime and document; sub-second startup is not guaranteed. Linux runtime dependencies must be available even for the portable package.',
          ],
        },
      ],
    },
  ],
  'zh-CN': [
    {
      slug: 'markdown-compare',
      title: 'Markdown 双栏对照：同文分栏、双文并排与逐字比较',
      description: '在 Markwrite 中并排查看 Markdown 源码与阅读效果、对照两篇文档，并通过按行对齐和逐字高亮审阅修改，包含未保存内容。',
      intro: '对照新旧 PRD、把论文笔记放在 README 旁边，或边改源码边检查排版。Markwrite 提供同文分栏、双文并排与文字差异三种方式，分别解决不同的审阅问题。',
      sections: [
        {
          id: 'same-document',
          title: '同一篇文档，同时查看源码与阅读效果',
          steps: [
            '打开一篇 Markdown，选择「视图 → 源码 + 阅读（同一文档）」。只打开一篇文件就能使用。',
            '初始左侧是源码，右侧是阅读。使用各侧的模式按钮，分别选择阅读、编辑或源码。',
            '在任一可编辑栏修改内容，另一栏会跟随更新。拖动中间分隔线调节宽度，关闭右栏即可返回单栏。',
          ],
          paragraphs: [
            '两栏共用一个文档与保存状态，不会创建副本或第二个版本。适合边写边检查表格、链接和排版结果。',
          ],
          screenshot: {
            key: 'same-document',
            alt: 'Markwrite 将同一篇 Markdown 的源码放在左侧、渲染后的阅读内容放在右侧',
            caption: '一篇文件，两种视图。修改作用于同一个文档。',
          },
        },
        {
          id: 'two-documents',
          title: '两篇不同文档，并排阅读或编辑',
          steps: [
            '先在同一个 Markwrite 窗口打开两篇 Markdown，再选择「视图 → 文档并排对照」。',
            '在右栏顶部的文档选择框中，选择要对照的另一篇文件。',
            '分别设置两边的模式，例如左边阅读旧方案，右边编辑新方案。',
            '勾选「同步滚动」可按两边的相对位置联动。需要对照的位置相差较远时，取消勾选后各自滚动。',
          ],
          paragraphs: [
            '两篇文档各自保留编辑、撤销与保存操作。同步滚动按位置比例联动，不会自动匹配同名标题或相同语句。',
          ],
        },
        {
          id: 'text-differences',
          title: '逐字查看文字、数字与参数改了哪里',
          steps: [
            '在两篇不同文档并排时，点击右栏工具条的「文字差异」。',
            '左侧红色表示删除，右侧绿色表示新增；同一行的修改还会细化到字符。',
            '使用「上一处差异」「下一处差异」跳转；需要上下文时，展开折叠的相同文字。',
          ],
          paragraphs: [
            '比较的是两篇文档当前的文字，包含尚未保存的修改。适合在保存前检查中文措辞、数字或 ROS 参数中的细微变化。',
          ],
          screenshot: {
            key: 'text-diff',
            alt: 'Markwrite 按行对齐两篇 Markdown，显示原始行号并逐字标记修改',
            caption: '通过行对齐和字符高亮，找到 Markdown 文字中的细小变化。',
          },
        },
        {
          id: 'comparison-limits',
          title: '对照范围与使用限制',
          paragraphs: [
            '「文字差异」只用于审阅，不会把一篇的改动复制到另一篇，也不会覆盖文件。需要修改时，回到编辑栏处理。',
            '比较内容包含 Markdown 语法、空格、换行和文件末尾是否换行；不会比较图片像素或渲染后页面的视觉效果。',
            '两篇合计上限为 200 万字符、12,000 行，复杂差异可能超时并显示提示。无法完成时可缩小文档，或继续使用普通并排阅读。',
          ],
        },
      ],
    },
    {
      slug: 'git-documents',
      title: '用 Git 管理 Markdown：审阅改动、选择提交与解决冲突',
      description: '在 Markwrite 中查看本地 Git 状态与差异，选择文件提交，并通过三方比较解决文档冲突，保留原有项目与仓库目录。',
      intro: 'README、项目方案和实验记录可以与代码一起迭代。Markwrite 把磁盘改动审阅和本地 Git 提交放进阅读编辑窗口，让每次文档修改都有可检查的记录。',
      sections: [
        {
          id: 'open-repository',
          title: '打开现有项目文件夹',
          steps: [
            '确认电脑已安装 Git，并已为提交配置 Git 作者身份。',
            '选择「文件 → 打开文件夹」，打开项目目录，再进入「工具 → Git 版本管理」。',
            '查看当前分支和文件状态。如果目录还不是仓库，并且你希望开始记录它，点击「在当前文件夹初始化 Git」。',
          ],
          paragraphs: [
            '已有仓库保留在原处。初始化会在所选文件夹中添加 Git 元数据，不需要把文档导入另一个知识库。',
          ],
          screenshot: {
            key: 'git',
            alt: 'Markwrite 显示 Git 当前分支、修改文件、文字差异与本地提交控件',
            caption: '创建本地提交前，先查看分支、文件状态与具体修改。',
          },
        },
        {
          id: 'review-and-commit',
          title: '检查已保存的修改，只提交选中的文件',
          steps: [
            '先保存希望纳入 Git 的文档修改。Git 记录磁盘文件，编辑器里尚未保存的文字不会自动成为提交。',
            '点击 Git 面板中的文件查看差异；如果同时存在工作区更改与已暂存更改，两部分都应审阅。',
            '勾选属于本次修改的文件，并填写清楚的提交说明，例如「补充安装步骤」。',
            '点击「提交选中的」文件按钮。成功后，Markwrite 会显示新建的本地提交编号。',
          ],
          paragraphs: [
            '普通提交只包含明确选中的文件。将无关修改留在本次选择之外，可以让每次提交的目的更容易理解。',
          ],
        },
        {
          id: 'resolve-conflicts',
          title: '通过三方比较处理合并冲突',
          steps: [
            '仓库出现冲突文件时，点击旁边的「三方比较…」，查看共同基线、本地版本与传入版本。',
            '逐块选择「保留本地」「保留传入」或「保留双方」；冲突块包含基线数据时，还可「保留基线」。最终内容也可以手动修改。',
            '点击「保存解决结果」，检查保存后的内容，再在 Git 面板点击「标记已解决」。',
            '全部冲突解决后，点击「选择全部已暂存文件」，填写说明并「完成合并提交」。',
          ],
          paragraphs: [
            '合并提交包含全部已暂存文件，完成前要检查完整范围。「标记已解决」会暂存磁盘上的当前内容，因此应先保存正确的结果。',
          ],
        },
        {
          id: 'local-git-limits',
          title: '本地历史与远程同步的边界',
          paragraphs: [
            '内置流程创建本地提交，不会自动推送到 GitHub 或其他远程仓库。获取、拉取和推送继续使用你熟悉的 Git 工具。',
            '解决冲突时，如果预期的磁盘或索引版本已变化，应用会拒绝覆盖。打开的文档仍有未保存修改或磁盘冲突时，应先处理再保存合并结果。',
            '过大的 Git 差异可能超出应用预览限制，需要使用系统 Git 工具；二进制文件没有文字预览。Git 历史也不能代替独立备份。',
          ],
        },
      ],
    },
    {
      slug: 'linux-markdown-viewer',
      title: 'Linux Markdown 阅读器：安装 Markwrite 并设置默认打开',
      description: '在 Linux 上安装 Markwrite，设置 .md 默认打开方式，在原有项目目录中阅读 Markdown 与相对路径图片，无需导入知识库。',
      intro: '阅读 README、技术报告或项目笔记，不必先搬动文件。Markwrite 直接打开原有 Markdown，默认进入阅读模式；如果你更习惯编辑，也可以在设置里更改默认模式。',
      sections: [
        {
          id: 'install-linux',
          title: '选择 Linux 安装包',
          paragraphs: [
            '官方 Linux 安装包面向 x86_64。Debian 或 Ubuntu 用户可从正式发布页下载 .deb，用系统软件安装器打开并安装。',
            '便携版 .tar.gz 解压到计划长期保留的文件夹，在解压后的目录打开终端，运行下面的启动脚本。两种包都需要系统 GTK 与 WebKitGTK 4.1 运行库；便携包没有打包完整的系统运行环境。',
            '便携版若需要应用菜单入口和桌面快捷方式，在同一目录运行 ./scripts/install-desktop.sh。快捷方式名称为 Markwrite；它指向解压目录，因此创建后请保留该目录位置。',
          ],
          code: './scripts/launch.sh',
        },
        {
          id: 'default-application',
          title: '设置为 Markdown 默认打开程序',
          steps: [
            '启动已安装的桌面应用，按 Ctrl+, 或从应用菜单进入「设置」。',
            '在左侧选择「文件」，找到「默认打开方式」，点击「设为默认应用」。',
            '点击「刷新状态」确认关联，然后在文件管理器中双击一个 .md 或 .markdown 文件。',
            '如果系统尚未确认关联，在系统默认应用或文件的「打开方式」中选择 Markwrite，再返回设置刷新状态。',
          ],
          paragraphs: [
            '关联针对 Markdown 文件类型，不会替换普通 .txt 文件的默认应用。Linux 不同桌面环境的文件管理器设置入口可能不同。',
          ],
        },
        {
          id: 'read-original-files',
          title: '在原位置阅读文档和相对路径图片',
          steps: [
            '关联完成后直接双击文件，或在 Markwrite 中选择「文件 → 打开」。不需要导入知识库。',
            '查看渲染后的内容。文件树可跟随文档父目录，Markdown 与已有图片仍保留在原路径。',
            '按 Ctrl+F 查找当前文档。需要修改时按 Ctrl+1 进入编辑、Ctrl+2 进入源码；Ctrl+3 返回阅读。',
          ],
          paragraphs: [
            '「设置 → 编辑器」可以更改默认打开模式。上面是默认快捷键，也可在「设置 → 快捷键」中自行调整。',
            '相对图片路径从文档所在位置解析，支持允许访问范围内的中文和空格路径。传文件到另一台电脑时，要同时发送图片并保持相对目录，或使用「文档与附件打包 ZIP」。',
          ],
          screenshot: {
            key: 'overview',
            alt: 'Linux 上的 Markwrite 阅读 Markdown，左侧显示文件原有目录树',
            caption: '文件在哪就从哪打开，默认先阅读。',
          },
        },
        {
          id: 'startup-and-boundaries',
          title: '启动、保存与离线使用说明',
          paragraphs: [
            '普通启动不会重新打开历史文档或文件夹。应用关闭时双击文件，只打开指定文件；应用运行期间继续打开文档，才增加标签。',
            '阅读模式不会编辑源文件。切换编辑后，手动保存或自动保存会写入磁盘；退出时丢弃未保存修改，不能撤销之前已完成的保存。',
            '本地阅读与编辑无需账号。可选 AI、远程图片、发布和检查更新会在使用相应功能时联网。',
            '单文件上限为 32 MiB。启动与滚动体验受机器、运行库和文档影响，不保证一秒内启动；便携版同样需要系统提供 Linux 运行依赖。',
          ],
        },
      ],
    },
  ],
};
