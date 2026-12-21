# 欢迎一起改进

优先欢迎能复现的问题和有业务差异的设计方案。描述目标页面、访客想做什么、在哪一步遇到困难。请用虚构内容或脱敏截图。

## 修改入口

- 入口和执行顺序在 [SKILL.md](skills/web-design-picker/SKILL.md)。
- 设计判断和验收在 [design-review.md](skills/web-design-picker/references/design-review.md)。
- 交互模板在 [workbench.html](skills/web-design-picker/assets/workbench.html)。`paintSite` 负责内容，`specs` 描述控件，`documents` 生成文件。新增参数要同步修改验证、导入、保存、撤销和导出；格式不兼容时请更新版本。

## 本地检查

在项目根目录用 Node.js 24 运行，无需安装 npm 包。

~~~sh
node --test tests/workbench.test.mjs
~~~

脚本使用模拟 DOM 验证状态和生成内容，布局与下载需要浏览器验收。

- 在 1440、768、390 像素宽度查看三个布局。检查长标题、滚动、键盘焦点、手机菜单和详情页。
- 选颜色、锁定、切换，验证保留的参数。保存后调字号，尝试对比、撤销、重做和刷新。
- 依次下载五份文件。对照 CSS、JSON、设计说明中的值，导入原 JSON。导入另一项目或破损文件，检查当前方案仍然保留。
- 用空目录和一个已有站点验证，检查原文件没有被修改，生成的页面没有遗留示例内容。提交 PR 时写明测试通过与未测项目。

不要提交个人站点、浏览器存储、密钥或真实访问者数据。

## 生成安装包

在根目录运行 `python3 scripts/package.py`，输出 `web-design-picker-skill.zip`。压缩包内只有一个同名 Skill 目录，包含运行所需文件及许可证。新增依赖文件时请同步更新脚本里的打包清单。
