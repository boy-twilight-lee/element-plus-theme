# 使用指南

主题包适用于 Vue 3 和 Less 4，当前版本适配 Element Plus 2.14.5。首次访问默认使用蓝色。点击顶栏的蓝色或红色按钮，文档和[组件示例](/)会一起切换配色，并记住你的选择。

## 下载主题

选择[红色主题](https://github.com/boy-twilight-lee/element-plus-theme/releases/latest/download/element-plus-red.zip)或[蓝色主题](https://github.com/boy-twilight-lee/element-plus-theme/releases/latest/download/element-plus-blue.zip)，解压后将 `element-plus.less` 和 `icons/` 一起复制到项目的 `src/styles/` 目录。

## 引入样式

如果项目还没有安装 Less，请先运行以下命令。

```sh
npm install -D less@4
```

在项目入口先引入 Element Plus 默认样式，再引入主题。

```ts
import 'element-plus/dist/index.css'
import './styles/element-plus.less'
```

切换主题时，同时替换 Less 文件和图标目录。使用 px 转 vw 插件的项目需排除主题样式。

## 复制示例

示例框下方的复制按钮可直接复制 Vue 单文件组件代码。点击右侧的代码按钮可展开源码。示例假设项目已全局注册或按需自动导入 Element Plus 组件，图标来自 `@element-plus/icons-vue`。

## 自定义主题

在主题仓库的 `theme/var-custom.less` 中设置主色、状态色和组件变量，运行 `pnpm build:custom`。将 `dist/custom/` 中的文件按上面的方式引入项目。[查看完整变量说明](https://github.com/boy-twilight-lee/element-plus-theme#自定义主题包)
