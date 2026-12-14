# @uilo/cli-docs-plugins

[English](https://github.com/UiloOrg/cli-docs-plugins/blob/main/README.md) | 简体中文

> 自动生成，请修改包内 `content/zh-CN.md` 后运行 `pnpm docs:gen`。

`@uilo/cli-docs` 的官方插件集合，提供 changelog、测试报告与演练场元数据生成；站点在 `uilo.config.ts` 直接 import 插件函数并按需安装。

- 分类：工具
- 起始版本：0.1.0
- 仓库：[UiloOrg/cli-docs-plugins](https://github.com/UiloOrg/cli-docs-plugins)
- 文档：[uiloorg.github.io/cli/zh-CN/packages/cli-docs-plugins](https://uiloorg.github.io/cli/zh-CN/packages/cli-docs-plugins)

## 安装

```bash
pnpm add @uilo/cli-docs-plugins
```

## 插件

```ts
import { changelog, reports, playground } from '@uilo/cli-docs-plugins';

export default defineUiloConfig({
  docs: {
    site: {
      plugins: [
        changelog({ basePath: 'changelog', files: { 'zh-CN': 'CHANGELOG.zh-CN.md' } }),
        reports({ dataDir: 'docs/public/reports/data', basePath: 'reports' }),
        playground({ output: '.vitepress/playground/meta.ts' }),
      ],
    },
  },
});
```

- `changelog`：按语言读取 `CHANGELOG.md` / `CHANGELOG.zh-CN.md`，生成页面并追加 sidebar。
- `reports`：读取 `index.json` 的组件覆盖率与状态，生成中英文报告页。
- `playground`：从核心解析出的组件 props 生成演练场 `meta.ts`，不再自行扫描源码。

## 边界

- 插件只消费 `SiteContext.entries` 与显式 options，禁止自行扫描 sources。
- 插件通过 `writePage` / `emitFile` 产出内容，核心统一写盘与校验。
- 插件失败不写半成品；`uilo-docs check` 会执行插件的 `validate` 钩子。
