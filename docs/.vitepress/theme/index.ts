import DefaultTheme from 'vitepress/theme'
import { Theme } from 'vitepress'
import 'element-plus/dist/index.css'
import '@preview'
import './styles/index.less'
import Layout from './layout'
import DemoBlock from './demo-block'

// 文档沿用默认导航和搜索，所有 Markdown 页面共享示例容器。
export default {
	extends: DefaultTheme,
	Layout,
	enhanceApp({ app }) {
		app.component('DemoBlock', DemoBlock)
	}
} satisfies Theme
