# 青习高数

广东普通专升本高等数学个人学习站。P8 第三批完成后，共有 3 篇备考指南、10 张知识卡、50 道自编单选题和 20 条速查公式。站点还提供考情、错题本、计划、打卡、双栏打印和中文站内搜索。

## P9 自动部署

[正式站点](https://juna776.github.io/junaaa/) · [代码仓库](https://github.com/JUNA776/junaaa) · [部署记录](https://github.com/JUNA776/junaaa/actions/workflows/deploy.yml) · [Pages 设置](https://github.com/JUNA776/junaaa/settings/pages)

首次启用时在仓库 Settings → Pages → Build and deployment 中将 Source 设为 **GitHub Actions**。仓库已经包含[工作流](.github/workflows/deploy.yml)，无需另选模板。以后每次推送到 `main` 都会自动构建。单独修改本地文件或推送其他分支不会发布。

1. GitHub Actions 在 Ubuntu 上使用 Node 24 和 Astro 官方构建动作。按锁文件执行 `npm ci` 后运行 `npm test`、`npm run check`、`npm run build` 和 `python3 scripts/verify-pages.py`。验证脚本只需要 Python 3.9 以上的标准库。
2. 工作流根据仓库名称生成 `SITE_URL`。Astro 从中提取域名和子路径。Markdown 链接继续从 `/` 开始写。模板和浏览器脚本用 [sitePath](src/lib/paths.ts) 处理站内路径，不要重复添加仓库名。
3. 检查通过后，部署任务只发布 `dist/`。有失败时打开部署记录查看失败步骤。若是首次启用 Pages 前就触发了工作流，选好发布源后在该次运行中点 **Re-run failed jobs**。修复内容错误后，正常提交并推送到 `main` 即可重新部署。
4. 上线后试开[求导课](https://juna776.github.io/junaaa/learn/derivatives/rules/)，从课程进入练习，在[搜索](https://juna776.github.io/junaaa/search/?q=有理化)中查看公式和题目。站点不包含开发页、个人复核清单和本地学习记录。

本地预览和正式站点各自保存学习记录。如需迁移，先从[本机计划页](http://127.0.0.1:4321/plan/)导出 JSON，再从[线上计划页](https://juna776.github.io/junaaa/plan/)导入。导入会覆盖目标站点已有的学习记录，请先备份。

## 在这台 Windows 电脑上打开

双击 [start.cmd](start.cmd) 启动开发预览。它优先使用本机 Codex 自带的 Node，找不到时使用系统 Node。窗口中会显示本地地址，默认是 [首页](http://127.0.0.1:4321/)。如果预览已在运行，直接访问原地址即可。关闭对应窗口或按 Ctrl+C 可停止预览。

## 验收

1. 打开首页，拖动橙点或滑块到横坐标 0、1.2、−1.2，斜率应分别为 0、2.4、−2.4。点击播放、暂停，再用右侧圆箭头重置。也可以聚焦滑块并用方向键微调。
2. 首页点“公式示例”查看切线推导。开发地址为 [/math-demo](http://127.0.0.1:4321/math-demo)，正式构建使用 [/tangent/](http://127.0.0.1:4321/tangent/)，不生成调试路由。导航栏的“公式”进入速查页。
3. 切换右上角的明暗按钮后刷新，确认手动选择仍在。点击页脚“恢复跟随系统”清除覆盖。设置仅保存在本浏览器的当前站点下。
4. 在窄屏展开导航，进入[考情](http://127.0.0.1:4321/exam/)，检查表格与时间线。
5. 在[学习路径](http://127.0.0.1:4321/learn/)切换模块，打开第一课，移动选数滑块，跳到随堂自测。按回车展开答案，点“稍后复习”后刷新，回到[复习清单](http://127.0.0.1:4321/learn/#review)检查收藏。

6. 从任意一课点“做本课 5 道练习”。先漏一道题交卷，检查页面能否定位到它，再补齐答案。交卷后逐题核对解析，点“再来一组”重新抽题。
7. 打开[错题本](http://127.0.0.1:4321/wrongbook/)，给题目标记错因，刷新检查是否保留。对同一题累计答错两次，再重做答对，应看到“建议 3 天后再做一次”，题目仍在。

8. 打开[学习计划](http://127.0.0.1:4321/plan/)，改一个任务名称，勾选任务，点击“今天打卡”。刷新后检查任务和日历，再到[学习进度](http://127.0.0.1:4321/progress/)核对完成率和错题统计。

9. 打开[公式速查](http://127.0.0.1:4321/formulas/)，折叠模块，点顶部模块名重新定位。试着复制模块链接，在新标签页中打开，再打印 A4 版。

10. 从顶部“搜索”输入“有理化”，分别筛选知识卡、公式和练习题。打开练习结果可直接做这一道题。访问一个不存在的地址可检查 404 搜索入口。

11. 打开[备考指南](http://127.0.0.1:4321/guide/)，完成基础自查，试选今天的学习时间，再查看系统推荐先复盘哪道题。

## P8 第三批备考指南

| 指南 | 可以怎样用 |
| --- | --- |
| [零基础学高数，先补哪几项？](http://127.0.0.1:4321/guide/basics/) | 做 5 道自编小题，按结果回到对应讲解。结果只在本页显示，不影响题库正确率和错题本。 |
| [三阶段备考，今天学什么？](http://127.0.0.1:4321/guide/plan/) | 选 15、30 或 60 分钟，查看现有计划中还没完成的任务。做完后回计划页手动勾选。 |
| [错题复盘，怎样独立做对？](http://127.0.0.1:4321/guide/review/) | 优先重做累计答错次数最多的题，次数相同时选最近答错的题。还没有错题时，可以试做几何面积题。进入题库提交会计入练习记录。 |

正文保存在 [src/content/guides](src/content/guides)。修改基础自查时，让 `section` 和正文二级标题保持一致。每道题写三个不同的选项，`answer` 从 0 开始。运行 `npm test` 检查任务推荐和错题排序，在 SymPy 1.14 环境运行 `python scripts/verify-p8c.py` 复算数学示例。详见 [P8 第三批验收记录](docs/P8-第三批验收.md)。

## P8 第二批课程

| 课程 | 动手试一试 | 课后练习 |
| --- | --- | --- |
| [复合函数求导](http://127.0.0.1:4321/learn/derivatives/chain-rule/) | 选不同的内层函数，观察立方求导时多出的因子。 | [链式法则 5 题](http://127.0.0.1:4321/practice/?card=derivatives/chain-rule) |
| [不定积分基本公式](http://127.0.0.1:4321/learn/integrals/basic/) | 改变积分常数，观察切线和抛物线一起平移。 | [原函数 5 题](http://127.0.0.1:4321/practice/?card=integrals/basic) |
| [换元积分法](http://127.0.0.1:4321/learn/integrals/substitution/) | 回看复合函数求导用过的三组函数，试着把导数积回去。 | [换元积分 5 题](http://127.0.0.1:4321/practice/?card=integrals/substitution) |
| [定积分计算](http://127.0.0.1:4321/learn/definite-integrals/newton-leibniz/) | 把上限调到 1，比较积分值与几何面积。 | [定积分 5 题](http://127.0.0.1:4321/practice/?card=definite-integrals/newton-leibniz) |

每课含 3 道分步例题与 3 道可展开答案的自测。用 SymPy 1.14 执行 `python scripts/verify-p8b.py` 可复算本批题目。详见 [P8 第二批验收记录](docs/P8-第二批验收.md)。

## P8 第一批课程

| 课程 | 动手试一试 | 课后练习 |
| --- | --- | --- |
| [函数的连续性](http://127.0.0.1:4321/learn/functions-limits/continuity/) | 把实心点移到空心点，观察函数值与极限何时相等。 | [连续性 5 题](http://127.0.0.1:4321/practice/?card=functions-limits/continuity) |
| [导数的定义与切线斜率](http://127.0.0.1:4321/learn/derivatives/definition/) | 调整横坐标增量，观察割线从两边靠近切线。 | [导数定义 5 题](http://127.0.0.1:4321/practice/?card=derivatives/definition) |
| [基本求导公式与四则运算](http://127.0.0.1:4321/learn/derivatives/rules/) | 保持两个函数不变，切换加、减、乘、除，比较求导步骤。 | [求导法则 5 题](http://127.0.0.1:4321/practice/?card=derivatives/rules) |

各课含 3 道分步例题和 3 道附解答的自测。可在 SymPy 1.14 环境中运行 `python scripts/verify-p8.py` 复算本批内容。更新题目后，应同步核对脚本中独立录入的算式和预期结果。详见 [P8 第一批验收记录](docs/P8-第一批验收.md)。

## P7 搜索与 SEO

[站内搜索](http://127.0.0.1:4321/search/)支持中文关键词和内容类型筛选。构建完成后，Pagefind 根据备考指南、知识卡、公式、练习题和导航页面生成 `dist/pagefind/`。开发预览直接搜索同一份内容目录，生产版按需加载 Pagefind 索引。检索练习题时使用题干和考点。

每页包含独立标题、摘要、Open Graph 和 Twitter Card。知识卡附带 Article 结构化数据。构建同时生成 `sitemap-index.xml`、`robots.txt`、`rss.xml` 和 `404.html`。RSS 随知识卡和备考指南更新。搜索页、学习进度和错题本使用 `noindex`。

本地开发默认使用根目录。在单独的 PowerShell 窗口中模拟部署时，`SITE_URL` 应包含项目子路径。

```powershell
$env:SITE_URL = 'https://juna776.github.io/junaaa/'
npm run build
python scripts/verify-pages.py
npm run preview -- --port 4322
```

预览地址为 [http://127.0.0.1:4322/junaaa/](http://127.0.0.1:4322/junaaa/)，可检查 Pagefind 索引和爬取文件。四个页面的本机 Lighthouse 结果见 [P7 验收记录](docs/P7-验收.md)。

## P6 公式速查

初版含[函数与极限](http://127.0.0.1:4321/formulas/#limits)、[导数与微分](http://127.0.0.1:4321/formulas/#derivatives)、[不定积分](http://127.0.0.1:4321/formulas/#integrals)各两条公式。模块右侧的链接按钮复制当前站点的地址。本地预览的地址只能在本机使用。

[公式速查](http://127.0.0.1:4321/formulas/)现含 4 个模块，含[定积分](http://127.0.0.1:4321/formulas/#definite-integrals)。默认打印[单页速查版](docs/高数公式速查-20条-A4.pdf)，保留全部 20 条公式和适用条件。取消“精简打印”可多看易错提醒与自编例子。点“打印 A4 版”或按 Ctrl+P，选择 A4 纵向、默认缩放，关闭浏览器页眉页脚。打印时会自动展开所有模块，结束后恢复原状态。

### 如何添加公式

1. 复制 [root-limit.md](src/content/formulas/root-limit.md)，在同目录建立独立 Markdown 文件。文件名用于定位卡片，已分享后保持稳定。
2. 模块取自考情数据，模块内的 `order` 不能重复。用 `formula` 写不含美元符号的 LaTeX，双引号中的反斜杠写两次。`condition` 和 `pitfall` 内的行内公式用美元符号包围。正文写一个自编例子。
3. 有对应知识卡时填写 `card`，例如 `functions-limits/zero-over-zero`。构建会校验同模块关联，并生成双向链接。
4. 首批例子可在 SymPy 1.14 环境执行 `python scripts/verify-p6.py` 复算。修改例子时同步更新复算用例，并检查网页和打印版中的根号、分式、指数和绝对值。

## P5 计划与备份

三阶段模板沿用最初三课的 8 项任务。P8 新课可以从学习路径进入，提交练习会计入学习日历和正确率。周次和用时是自学建议，随自己的节奏推进。首个未完成的阶段会高亮。任务需手动勾选，点铅笔修改名称，清空名称并保存可恢复默认值。模板在 [plan.json](src/data/plan.json)，保留空标题时按关联知识卡或练习显示建议名称。任务编号用于保存进度，扩充时应保留旧编号。

- **学习日历**按北京时间滚动显示最近 30 天。完成任务、提交练习或打卡都会记录当天，重复学习只算一天。撤销任务或清空练习不会删除已记录的学习日。旧版没有完整的活动日期，历史天数不补算。
- **连续打卡**只统计手动打卡。今天还没打卡时显示延续至昨天的天数，隔了一整天未打卡后从头累计。累计学习天数包含 30 天前的记录。
- **模块完成率**按已完成任务占该模块计划任务数计算。练习正确率含重做。优先复习按错题本中仍可关联模块的不同题目计数，最多显示三个模块。
- **备份**在计划页导出 JSON，含任务状态、自定义名称、打卡与学习日期、练习统计、错题和复习书签。导入会在校验和确认后覆盖当前站点的这些数据，保留外观偏好。跨设备时，建议先在两边分别导出。本站不提供云同步或备份合并。

## P4 练习与错题

[题库](http://127.0.0.1:4321/practice/)首批收录“函数与极限”三课共 15 道自编单选题。按模块、知识卡和难度筛选，每组最多 5 道，组内不重复。未提交的答案不保存。错题可手动移出，累计作答次数不变。

练习统计和错题使用 `qingxi.math.practice.v1`，仅保存在当前浏览器的当前站点，不跨设备、端口或浏览器同步。禁止存储时可在当页判分。错题本底部的“清空练习数据”需确认两次，清除练习统计、错题及错因，保留知识卡收藏、主题、学习进度和打卡。

### 如何补一题

1. 参考 [root.md](src/content/exercises/root.md)，在 `src/content/exercises/` 下建立以英文短横线命名的 Markdown 文件。文件名是错题记录的标识，发布后保持稳定。
2. `card` 填对应知识卡的相对路径，省略扩展名。`module` 与该卡一致，`difficulty` 为 1、2 或 3。写 4 个互异的选项，无需加字母，`answer` 取 0 到 3，依次对应 A 到 D。题干和选项用美元符号包围行内公式，双引号字符串中的反斜杠要写两次。
3. `explanation` 写一句解题提示，正文写完整步骤。自编题标明“自编题，非真题”。页面自动按关联路径展示练习入口和回顾链接。
4. 逐题独立复算、核对文字和选项。首批可用 SymPy 1.14 执行 `python scripts/verify-p4.py`，脚本将独立录入的算式结果与 Markdown 中选定的答案对照。增改题目需同步维护复算用例。数学脚本不代替人工审稿。

## P3 知识卡

首批三课对应[同济《高等数学》第八版上册目录](https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=6a060101e119ac9729026246)第一章第一、三、五节。正文、例题、自测均为自编。复习书签使用当前站点的 localStorage 键 `qingxi.math.review.v1`，不记录作答或跨设备同步。

1. 在 `src/content/knowledge/<模块目录>/<卡片名>.md` 新建 Markdown。目录名与文件名用短横线分隔的英文，路径同时用作收藏 ID，已发布后保持稳定。
2. 参考首篇填写元数据。module 取自考情数据，order 在同一模块内唯一。related 填写相对 knowledge 目录且不含扩展名的路径。只有已有配套演示的卡片才填写 demo。补充关联时同步检查其它卡片的 related。
3. 正文依次使用考点说明、核心公式、分步例题、易错点、随堂自测五个二级标题。例题和自测按 1 至 3 编号。每道自测在 details 中给出步骤。构建会检查元数据、关联路径和章节结构。
4. 独立复算，核对教材出处，运行检查与构建，再检查窄屏公式。首批 18 题可在安装 SymPy 1.14 的 Python 环境运行 `python scripts/verify-p3.py` 复核。该脚本独立录入算式，改题后要同步更新并与正文逐题比对。网站运行和构建无需 Python。

## P2 考情核查

- [exam.json](src/data/exam.json) 按给定字段保存原始资料。[exam.ts](src/data/exam.ts) 管理只读类型 ExamData、读取函数 getExamData()、结构校验、个人目标年和来源标注。页面在构建时读取，浏览器端无需数据库服务。
- 2029 是个人备考目标。2026 试卷结构和复习模块来自[培训机构整理](https://www.zjielts.com/newsinfo/8902862.html)，2027 报名与缴费时间来自[高校转载的招生规定](https://www.gdpnc.edu.cn/2026/1208/c310a46282/page.htm)。两者不能用来推算 2029 的考试日期。examDate 保留 null，页面不显示估算日期。综合题未提供统一单题分值，保留 null。
- 原稿教材署名与[高等教育出版社书目](https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=6a060101e119ac9729026246)不一致。保留原字段，页面展示书名和版次，来源区写明差异。
- 需要更新时，先核对目标年度的文件及专业要求，经确认再调整原始资料、来源年份和核对日期。若结构变更，同步修改规则和测试。运行 `npm run validate:exam` 与 `npm test`。检查和构建都会先验证数据，发现异常立即停止。自动验证仅判断结构和内部一致性，政策变化须核对原文。

预览默认只监听本机。手机和平板不能直接连接电脑上的 127.0.0.1。若要用真机访问，可在可信的局域网内运行 `npm run dev -- --host`，按终端中 Network 地址访问，用完关闭服务。

## 开发

建议使用带 npm 的 Node 22 或 24。首次在其他电脑打开项目，先进入本目录运行以下命令。

```sh
npm ci
npm run dev
```

另开终端执行检查与静态构建。构建产物位于 dist，通过 HTTP 预览。运行开发服务时可为预览指定另一个端口。

```sh
npm test
npm run check
npm run build
npm run preview -- --port 4322
```

| 文件或目录 | 用途 |
| --- | --- |
| AGENTS.md | 阶段边界、内容来源和复核规范 |
| astro.config.mjs | 静态输出、Tailwind、数学渲染、开发专用路由 |
| package.json、package-lock.json、tsconfig.json | 命令、锁定依赖、严格类型检查 |
| public/mark.svg | 青习图标 |
| src/layouts/BaseLayout.astro、src/navigation.ts | 导航、主题、页脚及入口 |
| src/styles/site.css | 颜色、布局、响应式样式 |
| src/pages/index.astro、src/components/Tangent.astro | 首页与交互式切线图 |
| src/pages/plan.astro、progress.astro、src/components/StudyHead.astro、PlanArt.astro、src/styles/study.css | 计划页、进度页、共用页头和插图 |
| src/data/plan.json、src/lib/plan.ts、progress.ts、study.ts | 三阶段模板、日历、勾选、任务改名与跨页更新 |
| src/lib/stats.ts、backup.ts、scripts/test-study.ts | 统计计算、备份校验、边界情况测试 |
| src/pages/exam.astro | 考情、参考年份和来源链接 |
| src/pages/learn/、src/lib/knowledge.ts | 按模块筛选、知识卡路由、内容检查与顺序 |
| src/components/ConceptDemo.astro、CalculusDemo.astro、LessonArt.astro、ReviewButton.astro | 互动演示、课程插图与本地复习书签 |
| scripts/verify-p8.py | 连续性、导数定义、求导法则的例题、自测、练习、公式例子和演示复算 |
| scripts/verify-p8b.py | 复合求导、不定积分、换元与定积分的例题、自测、练习、公式例子和演示复算 |
| src/content/knowledge/、src/styles/lesson.css | 课程正文与阅读样式 |
| src/content/exercises/、src/components/ExerciseBank.astro、MathText.astro | 练习原稿、题目模板和行内数学排版 |
| src/pages/practice.astro、src/pages/wrongbook.astro、src/styles/practice.css | 练习页、错题本和响应式样式 |
| src/lib/practice.ts、wrongbook.ts、grading.ts、storage.ts | 交互、抽题判分与本机记录 |
| scripts/test-practice.ts、scripts/verify-p4.py | 练习逻辑测试和独立数学复核 |
| scripts/validate-exam.ts、scripts/test-exam.ts | 考情校验入口和异常数据回归测试 |
| src/content.config.ts、src/content/examples/tangent.md | 示例集合与可编辑的公式推导 |
| src/pages/formulas.astro、src/styles/formulas.css | 模块折叠、分享、双栏 A4 打印 |
| src/content/formulas/、src/lib/formulas.ts、scripts/verify-p6.py | 公式、分组、关联检查和例子复算 |
| src/pages/tangent.astro | 首页切线推导示例 |
| docs/内容复核清单.html | 原有离线工具，独立于站点构建 |

Astro 5 生成静态网页。Tailwind CSS 与 @tailwindcss/vite 处理布局和样式。remark-math 识别公式，rehype-katex 与 katex 在构建时生成公式并提供本地样式和字体。@astrojs/check 与 TypeScript 用于检查组件和脚本。没有使用前端框架或外部统计服务。

P2 直接声明了 Zod 和 jiti 依赖，分别用于考情字段校验和在 Node 20 上运行 TypeScript 脚本。@types/node 为内置测试与脚本提供类型。
