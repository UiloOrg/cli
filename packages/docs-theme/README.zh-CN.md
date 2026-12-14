# @uilo/docs-theme

[English](https://github.com/UiloOrg/docs-theme/blob/main/README.md) | 简体中文

> 自动生成，请修改包内 `content/zh-CN.md` 后运行 `pnpm docs:gen`。

Uilo 文档站共享 VitePress 主题：通用表格、DocLink、markdown 表格插件与基础样式，供 cli/runtime/platform 站点复用。

- 分类：工具
- 起始版本：0.1.0
- 仓库：[UiloOrg/docs-theme](https://github.com/UiloOrg/docs-theme)
- 文档：[uiloorg.github.io/cli/zh-CN/packages/docs-theme](https://uiloorg.github.io/cli/zh-CN/packages/docs-theme)

## 安装

```bash
pnpm add @uilo/docs-theme
```

## 使用

```ts
import { defineConfig } from 'vitepress';
import { tableComponentPlugin } from '@uilo/docs-theme/markdown-table';

export default defineConfig({
  themeConfig: { sidebar: [] },
  markdown: { config: (md) => md.use(tableComponentPlugin) },
});
```

主题入口 `@uilo/docs-theme/theme` 继承 VitePress 默认主题，并全局注册：

- `DocLink`：外链文档引用。
- `ContentTable`：Markdown 表格统一渲染。
- `FunctionTable` / `ValueTable` / `TypesTable` / `ClassTable`：API 表格。
- `TypeText`：类型文本与跨页类型链接。

## 边界

- 只放跨站点复用的通用组件与样式，不放组件演练场、画廊等业务页面。
- 表格单元格来自仓库 Markdown 渲染结果，不接受用户输入。
- 中文与英文列名通过 VitePress 当前 locale 自动选择。
