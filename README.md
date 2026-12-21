# Element Plus 主题包

适用于 Vue 3 和 Less 4 的桌面主题，提供红、蓝两套预设配色，支持[自定义主题包](#自定义主题包)。

[在线预览 35 个组件](https://boy-twilight-lee.github.io/element-plus-theme/) · [下载红色主题](https://github.com/boy-twilight-lee/element-plus-theme/releases/latest/download/element-plus-red.zip) · [下载蓝色主题](https://github.com/boy-twilight-lee/element-plus-theme/releases/latest/download/element-plus-blue.zip)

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

## 自定义主题包

在本仓库根目录运行 `pnpm install`，然后编辑 [theme/var-custom.less](theme/var-custom.less)。该文件以绿色为例，包含完整的主题变量。修改它不会影响红、蓝预设。请将修改保存在源文件中，重新构建会覆盖 `dist/` 中的同名文件。

如果只需在业务项目中微调已下载的主题包，也可以直接修改包内 `element-plus.less` 的变量，由项目重新编译 Less。

| 配色   | 变量文件                                 | 构建命令            | 输出目录       |
| ------ | ---------------------------------------- | ------------------- | -------------- |
| 红色   | [var-red.less](theme/var-red.less)       | `pnpm build:red`    | `dist/red/`    |
| 蓝色   | [var-blue.less](theme/var-blue.less)     | `pnpm build:blue`   | `dist/blue/`   |
| 自定义 | [var-custom.less](theme/var-custom.less) | `pnpm build:custom` | `dist/custom/` |

### 1. 设置主色和状态色

在 `var-custom.less` 的 `@theme-colors` 中，将 `theme-primary` 的值替换为你的品牌色。默认值为绿色。

```less
theme-primary: #008060;
```

[palette.less](theme/palette.less) 会根据单个颜色自动生成 RGB 值和深浅色阶。若设计稿指定了完整色阶，可像蓝色主题一样用空格分隔 7 个颜色，依次对应主色、`dark-2`、`light-3`、`light-5`、`light-7`、`light-8`、`light-9`。

```less
theme-primary: #008060 #00664d #4da690 #80c0b0 #b3d9cf #cce6df #e6f2ef;
```

`status-success`、`status-warning`、`status-danger` 和 `status-info` 也支持这两种写法。其中 `status-danger` 同时控制 Element Plus 的危险色和错误色。

### 2. 调整组件样式

在同一文件中按需修改以下变量。页面背景、文字和边框等独立设置的颜色需要单独调整。

| 调整项                                | 变量                                                                 |
| ------------------------------------- | -------------------------------------------------------------------- |
| 页面背景、常规文字、默认边框          | `--el-bg-color-page`、`--el-text-color-regular`、`--el-border-color` |
| 默认圆角、小圆角                      | `--el-border-radius-base`、`--el-border-radius-small`                |
| 表单控件高度、水平内边距              | `--app-form-field-height`、`--app-form-field-padding-x`              |
| Select 多选和 InputTag 的默认标签背景 | `--app-select-tag-bg`                                                |
| 禁用标签的背景和文字                  | `--app-select-tag-disabled-bg`、`--app-select-tag-disabled-text`     |

三个主题共用[组件样式](theme/element-plus.less)和[图标目录](theme/icons/)。修改这两处会影响所有主题。

### 3. 打包和验证

运行 `pnpm dev` 可在演示页切换红、蓝两套预设。自定义主题可在业务项目中验证。

1. 运行 `pnpm build:custom`，在 `dist/custom/` 中得到 `element-plus.less` 和 `icons/`。
2. 将这两项一起复制到业务项目，按[使用](#使用)中的顺序引入，检查按钮悬停、输入框聚焦和标签禁用等状态。
3. 需要分发 ZIP 时，将这两项放在压缩包根目录，保持相对路径不变。

## 维护演示站

演示站使用 VitePress。运行 `pnpm dev` 后打开终端显示的 `/element-plus-theme/` 地址。使用 `pnpm build:preview` 检查类型并生成静态站点，运行 `pnpm preview` 查看构建结果。GitHub Pages 发布 `site/`，主题包仍输出到 `dist/`。

每个组件对应 `docs/` 下的一篇 Markdown，首页示例见 [按钮](docs/index.md)。在 `<demo-block>` 内直接写 Vue 模板，页面共用的状态、事件和具名导入放在文末的 `<script setup lang="ts">` 中。构建时会为每组示例生成可展开、复制的 Vue 源码。新增组件页时，在[组件目录](docs/.vitepress/constants/index.ts)中登记文件名和中英文名称。
