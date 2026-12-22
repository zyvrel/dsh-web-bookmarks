# 网页收藏 · Web bookmarks

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

一个给 DeepSeek Harness（DSH）使用的左侧栏网页收藏插件。把常用网站收在一个本地面板里，点击收藏即可在 DSH 右侧的内置浏览器中打开。

> 这是一个社区插件，不是 DeepSeek 官方项目。

![网页收藏面板](assets/bookmarks-light.png)

![在 DSH 右侧内置浏览器打开](assets/builtin-browser.png)

> 截图中的收藏是界面示例，初始收藏为空。深色主题预览见 [bookmarks-dark.png](assets/bookmarks-dark.png)。

## 功能

- **浏览器入口**：在左侧栏添加「浏览器」入口（英文界面为「Browser」）。
- **收藏网页**：名称可留空，默认使用网站域名；网址可只填域名，自动补全 `https://`。只接受 `http://` / `https://`，拒绝危险协议、含账号密码的地址和重复网址。
- **内置浏览器打开**：点击收藏卡片会回到当前会话，并在 DSH 右侧的内置浏览器标签页中打开。没有选中的会话时，会先打开一个可复用的空白会话作为宿主。按住 `Ctrl` 点击仍可用系统浏览器打开。
- **管理**：按名称或网址搜索（多关键词、不区分大小写、显示匹配数量）、编辑、删除前确认；按 `Esc` 可取消删除确认。
- **草稿保护**：尚未保存的编辑草稿保留在当前标签页，切换侧栏后再回来仍可继续；切换收藏或打开网页前会先询问。
- **本地存储与主题**：收藏保存在当前浏览器的 `localStorage`，不发送给模型或作者，也不跨设备同步；同一 DSH 页面的多个窗口通过 `storage` 事件和写入前重读保持同步。界面跟随 DSH 的浅色/深色主题。

## 安装

要求 DSH `0.3.0-rc.4`（`engines.dsh` 为 `^0.3.0-rc.4`），无需构建，也没有第三方依赖。

1. 克隆本仓库：

   ```powershell
   git clone https://github.com/CLAREdevelop/dsh-web-bookmarks.git
   ```

2. 在 DSH 打开 **插件** 页，使用右上角的 **添加插件** 入口选择 `dsh-web-bookmarks` 目录；或使用当前 DSH 环境的 plugin manager 安装该本地目录。
3. 左侧栏出现 **浏览器** 即可使用。

## 数据与隐私

- 收藏保存在 `localStorage` 的 `dsh.web-bookmarks.v1` 中；未保存的编辑草稿保存在当前标签页的 `sessionStorage`（`dsh.web-bookmarks.draft.v1`）。
- 插件没有统计、遥测或作者服务器，不会把收藏发送给模型。
- 收藏卡片会尝试从对应站点的 `/favicon.ico` 加载图标（带 `referrerPolicy="no-referrer"`），失败时显示标题首字母。
- 网页由 DSH 内置浏览器直接加载，并受其沙箱与站点策略约束。有些站点可能无法正常显示或需要重新登录；可以使用内置浏览器工具栏里的系统浏览器打开方式。
- 停用插件会隐藏入口和面板，但不会删除已保存的收藏。目前没有导入/导出功能。

## 开发

- `client.js` 是浏览器端 UI 与本地逻辑，普通 JavaScript，不需要打包。
- `index.js` 是空的 Host 入口；`cordis.patch.yml` 插入插件行，元数据和 DSH 兼容范围在 `package.json`。
- 图标与多语言资源位于 `icon.svg`、`locale/`；界面预览位于 `assets/`。
- 快速语法检查：`node --check client.js`。

欢迎提交 issue 和 pull request。参与贡献即表示同意以 MIT 许可证发布你的贡献。

## English

A local bookmark shelf for DeepSeek Harness (DSH) that adds a **Browser** entry to the left sidebar. Click a saved card to return to the current conversation and open the page in DSH's built-in browser in the right sidebar.

> This is a community plugin, not an official DeepSeek project.

![Bookmarks panel](assets/bookmarks-light.png)

### Features

- Add a name (optional, defaults to the site domain) and URL; bare domains get `https://`, and only `http://` / `https://` URLs without embedded credentials are accepted.
- Search names and URLs by multiple terms, edit, and delete with a confirmation (`Esc` cancels).
- Preserves an unsaved edit draft per tab and asks before discarding it when switching bookmarks or opening a page.
- Stores bookmarks in this browser's `localStorage`; no telemetry, no model access, no cross-device sync. Multiple DSH windows stay in sync via `storage` events and a fresh read before writes.
- Follows DSH's light and dark themes.

### Install

Requires DSH `0.3.0-rc.4` (`engines.dsh: ^0.3.0-rc.4`). Clone the repository, then use **Plugins → Add plugin** in DSH to install this local directory. There are no dependencies or build steps.

### Privacy

Bookmarks stay in `localStorage` (key `dsh.web-bookmarks.v1`). Card favicons are fetched from the bookmarked site's `/favicon.ico` with no referrer; pages load in DSH's built-in browser. Disabling the plugin keeps saved bookmarks.

## License

[MIT](LICENSE) © 2026 CLAREdevelop
