# Element Plus 主题

[在线预览 33 个组件](https://boy-twilight-lee.github.io/element-plus-theme/) · [下载红色主题](https://github.com/boy-twilight-lee/element-plus-theme/releases/latest/download/element-plus-red.zip) · [下载蓝色主题](https://github.com/boy-twilight-lee/element-plus-theme/releases/latest/download/element-plus-blue.zip)

为 Element Plus 2.14.5 的桌面项目提供两套配色。主题统一表单控件、表格、分页、弹窗、消息等组件的颜色、尺寸、图标和交互状态。适用于 Vue 3 和 Less 4。

## 直接使用

选一种颜色下载并解压。只需要把 **`element-plus.less` 和 `icons/`** 一起复制到项目的样式目录，保留相对位置。

```text
src/styles/
├── element-plus.less
└── icons/
```

在应用入口先加载 Element Plus 默认样式，再加载主题。已经加载默认样式的项目只需加第二行。

```ts
import 'element-plus/dist/index.css'
import './styles/element-plus.less'
```

如果通过全局 Less 文件管理样式，将下面两行放在该文件中即可。两种引入方式选一种。

```less
@import 'element-plus/dist/index.css';
@import './element-plus.less';
```

未安装 Less 时运行 `pnpm add -D less@4`。请将主题排除在移动端 px 转 vw 处理之外。更换颜色时同时替换文件和图标目录，每个包都可单独使用，无需给 HTML 添加类名。

## 构建单色主题

使用 Node.js 22.13+ 和 pnpm 10。在仓库根目录执行 `pnpm install --frozen-lockfile`，然后选择一条命令。

| 配色             | 命令              | 复制到项目的内容                                    |
| ---------------- | ----------------- | --------------------------------------------------- |
| 红色 · `#a61b2b` | `pnpm build:red`  | `dist/red/element-plus.less` 和 `dist/red/icons/`   |
| 蓝色 · `#0065ff` | `pnpm build:blue` | `dist/blue/element-plus.less` 和 `dist/blue/icons/` |

### 变量与重置样式如何组合

`theme/var-red.less` 和 `theme/var-blue.less` 分别提供一套完整变量。`theme/element-plus.less` 包含两种颜色共用的组件重置规则，`theme/palette.less` 负责生成色阶。**源码需要组合，业务项目直接使用 dist 中的成品。**

构建脚本把所选变量文件中的色阶导入替换成实际代码，再拼接公共规则，校验 Less 能否编译，再将 `theme/icons/` 复制到成品旁边。生成的 `element-plus.less` 已包含全部规则，没有对源码目录的 `@import` 依赖。

在本仓库中用 Less 表达同样的红色组合如下。蓝色只需将第一处文件名换成 `var-blue.less`。

```less
@import './var-red.less';
@import './element-plus.less';
```

### 修改颜色

修改对应变量文件顶部的 `@theme-colors`，重新执行该颜色的构建命令。每个字段可以填一个基色，自动生成 RGB、按下色和五档浅色。危险色同时供 danger 和 error 使用。

```less
@theme-colors: {
	theme-primary: #087f68;
	status-success: #26a555;
	status-warning: #ffa126;
	status-danger: #ff4c26;
	status-info: #557ca7;
};
```

指定完整色阶时，按基色、`dark-2`、`light-3`、`light-5`、`light-7`、`light-8`、`light-9` 的顺序填写七个颜色，见 [蓝色变量](theme/var-blue.less)。其他字段仍可只填基色。

## 常用组件颜色

业务样式直接使用 Element Plus 的 `--el-*` 变量。仅在需要独立控制的组件场景或没有对应原生变量时使用 `--app-*`。表头和行悬停背景可分别调整。

| 用途                 | Element Plus 变量示例                                                                |
| -------------------- | ------------------------------------------------------------------------------------ |
| 主色、按下色、悬停色 | `--el-color-primary`、`--el-color-primary-dark-2`、`--el-color-primary-light-3`      |
| 语义色、透明色       | `--el-color-success`、`rgba(var(--el-color-primary-rgb), 0.08)`                      |
| 文字、占位、禁用     | `--el-text-color-primary`、`--el-text-color-placeholder`、`--el-text-color-disabled` |
| 页面、填充、黑白色   | `--el-bg-color-page`、`--el-fill-color`、`--el-color-black`、`--el-color-white`      |
| 边框、分隔线         | `--el-border-color`、`--el-border-color-light`                                       |
| 基础圆角、小圆角     | `--el-border-radius-base`、`--el-border-radius-small`                                |

## 独立组件配色

| 调整位置                     | `:root` 变量                                                              |
| ---------------------------- | ------------------------------------------------------------------------- |
| 选择器文字、多选标签         | `--app-select-text`、`--app-select-tag-bg`                                |
| 下拉选项悬停、选择器选中背景 | `--app-option-hover-bg`、`--app-option-selected-bg`                       |
| 表头、分隔线、行悬停         | `--app-table-header-bg`、`--app-table-border`、`--app-table-row-hover-bg` |
| 分页禁用按钮                 | `--app-pagination-disabled-color`                                         |
| 日期面板非当月文字、分隔线   | `--app-datepicker-off-text`、`--app-datepicker-divider`                   |
| 消息和通知的警告图标         | `--app-message-warning-color`                                             |
| 对话框、抽屉分隔线           | `--app-modal-divider`                                                     |

## 使用图标插槽

按钮支持 `#icon`，图标和文字会自动居中并留出间距。只放图标时，添加 `circle` 即可得到圆形按钮。下面的 `Plus` 来自 `@element-plus/icons-vue`。

```vue
<el-button type="primary">
	<template #icon><plus /></template>
	新建任务
</el-button>
```

密码输入框使用 Element Plus 2.14.5 的 `#password-icon` 插槽。组件负责切换显隐状态，主题通过 `password-visible` 和 `password-hidden` 显示配套图标。省略插槽时保留 Element Plus 自带的图标。

```vue
<el-input v-model="password" type="password" show-password>
	<template #password-icon="{ visible }">
		<i :class="visible ? 'password-visible' : 'password-hidden'" />
	</template>
</el-input>
```

时间下拉的前置时钟、时分秒调整箭头和日历翻页箭头随主题生效，无需另写插槽。

Message 和 Notification 共用成功、警告、错误、信息四种 18px 图标，Popconfirm 使用 16px 图标。可在 `theme/element-plus.less` 顶部的 `.feedback-icon` 混入中调整默认尺寸，或在调用时传入单独的尺寸。

多行输入框使用框内字数统计。配合 `maxlength` 和 `show-word-limit` 使用，主题不额外处理框外计数或超长回填内容。

分页器与日历共用 `icon-arrow.svg` 和 `icon-double-arrow.svg`。单箭头翻一页，悬停或用键盘聚焦省略号（`icon-more.svg`）时显示双箭头，每次翻动 `pager-count - 2` 页。数字输入框的上下箭头共用 `icon-number-arrow.svg`，通过旋转区分方向。

标签、对话框和抽屉共用 `icon-close.svg`。升级到 v1.0.3 时，请同步更新 Less 和图标目录。若业务代码直接引用旧图标，请同步更新文件名。

## 组件预览与发布

`pnpm dev` 启动 [component-preview](src/pages-pc/component-preview)，可切换红蓝主题、操作组件和重置示例。预览页通过 `theme/preview.less` 同时加载两套变量，蓝色使用根节点类 `element-plus-theme-blue`。这个切换逻辑只用于预览。

`pnpm build` 生成两份单色主题并检查类型，将静态页面输出到 `site/`。`pnpm preview` 可在本地检查站点。推送到 main 时 GitHub Actions 更新 Pages，推送 v 开头的版本标签时发布两份 ZIP。
