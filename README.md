# Element Plus 主题包

适用于 Vue 3 和 Less 4 的桌面主题，提供红、蓝两套配色。

[在线预览 33 个组件](https://boy-twilight-lee.github.io/element-plus-theme/) · [下载红色主题](https://github.com/boy-twilight-lee/element-plus-theme/releases/latest/download/element-plus-red.zip) · [下载蓝色主题](https://github.com/boy-twilight-lee/element-plus-theme/releases/latest/download/element-plus-blue.zip)

## 版本兼容性

主题包 **v1.0.5** 适配 **Element Plus 2.14.5**。如果项目使用较旧的 Element Plus，建议先升级到 2.14.5，再引入主题。其他版本的组件结构和样式可能有差异，接入后请检查项目中常用组件的显示效果。

## 使用

1. 选择一个主题包，解压后将 `element-plus.less` 和 `icons/` 一起复制到 `src/styles/`。
2. 如果项目还没有 Less，运行 `npm install -D less@4`。
3. 在 `src/main.ts` 中先引入 Element Plus 默认样式，再引入主题。

```ts
import 'element-plus/dist/index.css'
import './styles/element-plus.less'
```

切换配色时，同时替换 Less 文件和图标目录。使用 px 转 vw 插件的项目需排除主题样式。

## 自定义配色

在本仓库运行 `pnpm install`，修改对应变量文件中的 `@theme-colors`，再执行构建命令。构建会将配色与公共组件样式合并，输出目录中的文件可直接按上面的步骤使用。

| 配色 | 变量文件                             | 构建命令          | 输出目录     |
| ---- | ------------------------------------ | ----------------- | ------------ |
| 红色 | [var-red.less](theme/var-red.less)   | `pnpm build:red`  | `dist/red/`  |
| 蓝色 | [var-blue.less](theme/var-blue.less) | `pnpm build:blue` | `dist/blue/` |

运行 `pnpm dev` 可在本地预览。
