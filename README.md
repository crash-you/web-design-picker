# Web Design Picker · 网页去 AI 味

**让 Codex 把网页设计变成选择题。** 用你的内容做几版能点的网页。喜欢第一版的布局、第二版的配色？锁定配色，换个布局，看完效果再决定。

[下载 Skill 安装包](https://github.com/crash-you/web-design-picker/raw/refs/heads/main/downloads/web-design-picker-skill.zip) · [下载完整项目和示例](https://github.com/crash-you/web-design-picker/archive/refs/heads/main.zip) · [查看安装方法](#在-codex-中使用)

![周末散步的三种首页布局示意，左边突出一条路线，中间按时间比较，右边突出插画](docs/layouts.svg)

*三种布局示意。示例使用虚构的「周末散步」，你的项目会用自己的内容。*

## 先玩一下

下载本项目的 ZIP，解压后用浏览器打开 [workbench.html](skills/web-design-picker/assets/workbench.html)。GitHub 文件页显示源码，请打开下载到电脑的文件。

1. 选「蓝晒」，点「锁定配色」，从「图文分栏」换到「路线目录」。
2. 点「保存方案」，改一下标题字号，再点「对比已保存」。
3. 切到「手机 390」，打开一条路线，看看正文是否好读。
4. 点「导出设计」，下载 `design-tokens.json`。换个方案后导入这份文件，恢复之前的选择。

示例是一个独立的 HTML 文件，无需 API Key。示例里的「推荐方案」使用预设。为你的网站设计新方案时，由 Codex 读取需求、改写预览。示例页本身不会读取电脑上的其他项目。

## 换个网站试试

解压后打开对应文件。两个示例均为虚构项目，使用不同的页面结构、配置和演示数据。

| 用途 | 示例 | 试一试 |
| --- | --- | --- |
| 从空目录开始 | [折页 · 读书笔记](examples/books.html) | 切换主题书架、短评目录和单篇选读，再搜索一本书 |
| 已有网站改版 | [留声 · 初始页面](examples/podcast-original.html) → [播客选择器](examples/podcast.html) | 点「原版对照」，切换时长列表、封面陈列和目录分栏 |

## 在 Codex 中使用

**通过 GitHub 安装**　在能访问 GitHub 的 Codex 环境中发送下面这句话。

~~~text
$skill-installer install https://github.com/crash-you/web-design-picker/tree/main/skills/web-design-picker
~~~

**手动安装**　解压顶部的 Skill 安装包，把里面的 `web-design-picker` 文件夹连同子目录放到下表中的一个位置。下载了完整项目的读者，请用 [skills/web-design-picker](skills/web-design-picker) 文件夹。

| 使用范围 | 把文件夹放到这里 |
| --- | --- |
| 当前项目 | `项目根目录/.agents/skills/web-design-picker/` |
| 个人的多个本地项目 | `用户主目录/.agents/skills/web-design-picker/` |

检查一下路径，应当是 `.agents/skills/web-design-picker/SKILL.md`，中间没有多套一层同名文件夹。

在 Codex CLI 或 IDE 扩展中，输入 `$` 选择 `web-design-picker`。如果在 ChatGPT 的个人技能中安装了它，输入 `@` 选择。在一个环境安装后，其他设备或环境可能需要单独安装。入口和扫描目录见 [OpenAI 官方说明](https://learn.chatgpt.com/docs/build-skills)。

### 有现成的网站

在网站的源码目录中使用。

~~~text
$web-design-picker 我的首页有点像套模板。用项目里的内容做三套能点的方案，
重点解决手机上找不到文章的问题。保留原站，等我选好再改。
~~~

### 从零做一个网站

在空文件夹中使用。还没想好风格，写清用途即可。

~~~text
$web-design-picker 我想做个人读书笔记网站。读者可以按主题选书，点开看短评。
用示例内容做几版首页和详情页，让我在浏览器里选。
~~~

### 想法还没成形

~~~text
$web-design-picker 我想做一个作品集，没想好怎么排。请用我能看懂的话问我，
每次问一两个问题，了解需求后做成可以切换的预览。
~~~

[更多例子与常见问题](docs/usage.md) · [查看 Skill 指令](skills/web-design-picker/SKILL.md)

## 选好之后，怎么让 Codex 接着改？

预览默认放在项目下独立的 `design-lab/`，已有同名目录时以任务回复的路径为准。预览阶段要求保留原站。修改前请保留可恢复版本。**点击「保存方案」只会记录当前浏览器里的选择。** 要让 Codex 拿到你的选择，点「导出设计」，把下载的文件放进项目或附在后续对话里。

| 需要做什么 | 带走哪个文件 |
| --- | --- |
| 恢复本项目的选择 | `design-tokens.json` |
| 让 AI 按选中的方案继续开发 | `design-prompt.md` |
| 让新页面沿用同一套设计 | `DESIGN.md` |
| 在代码里使用颜色、字号和间距 | `variables.css` |
| 交代网站给谁用、解决什么问题 | `PRODUCT.md` |

假如你只打算修改首页，把 JSON 和设计规范交给 Codex，告诉它修改范围。

~~~text
请读取我导出的 design-tokens.json 和 DESIGN.md，对照 design-lab 里的预览，
把选中的设计应用到首页。保留路由、业务逻辑和其他页面。检查电脑和手机上的
布局，告诉我改了哪些文件，哪些地方还没验证。
~~~

JSON 保存选择值，布局实现位于对应的工作台。换电脑时请把工作台和 JSON 一起带走。不同项目的配置不能混用。

## 参与项目

我想收集大家在做网站时遇到的具体问题。比如选了三套布局，首页第一屏看起来还是一个样。提 Issue 时附上脱敏截图、页面用途和你希望访客完成的操作，方便我复现。

[如何贡献](CONTRIBUTING.md) · [更新记录](CHANGELOG.md) · [MIT License](LICENSE)

作者 · 佬刘AI
