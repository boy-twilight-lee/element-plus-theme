import { fileURLToPath } from 'node:url'
import { defineConfig, postcssIsolateStyles } from 'vitepress'
import { createCssVariablesTheme } from 'shiki/core'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import { PREVIEW_GROUPS, PREVIEW_THEME_CONFIG } from './constants'
import { renderDemos } from './markdown'

// 按原有分类生成侧栏，按钮示例沿用站点首页地址。
const sidebar = PREVIEW_GROUPS.map((group) => ({
	text: group.label,
	items: group.items.map(({ id, label, name }) => ({
		text: `${label} ${name}`,
		link: id === 'index' ? '/' : `/${id}`
	}))
}))

// 演示站沿用 GitHub Pages 项目路径和现有部署目录。
export default defineConfig({
	lang: 'zh-CN',
	title: 'Element Plus 主题包',
	description: '切换红蓝主题，预览 Element Plus 组件的样式和交互。',
	appearance: false,
	// 静态页面在首次绘制前恢复红色主题，挂载后由布局中的 VueUse 接管。
	head: [
		[
			'script',
			{},
			`try {
				if (localStorage.getItem('${PREVIEW_THEME_CONFIG.storageKey}') === 'red') {
					document.documentElement.classList.add('${PREVIEW_THEME_CONFIG.modes.red}')
				}
			} catch {
				// 浏览器禁用本地存储时沿用默认蓝色主题。
			}`
		]
	],
	base: '/element-plus-theme/',
	outDir: '../site',
	themeConfig: {
		search: { provider: 'local' },
		nav: [
			{ text: '指南', link: '/guide' },
			{ text: '组件', link: '/', activeMatch: '^/(?!guide)' },
			{
				text: 'GitHub',
				link: 'https://github.com/boy-twilight-lee/element-plus-theme'
			}
		],
		sidebar,
		outline: { level: [2, 3], label: '本页目录' },
		sidebarMenuLabel: '组件目录',
		docFooter: { prev: '上一页', next: '下一页' }
	},
	markdown: {
		// 高亮结果引用主题变量，已展开的源码也能随配色实时更新。
		theme: createCssVariablesTheme(),
		// 将示例对应的源码交给 VitePress 高亮并提供复制功能。
		config(md) {
			md.core.ruler.before('normalize', 'demo-source', (state) => {
				state.src = renderDemos(state.src)
			})
		}
	},
	vite: {
		resolve: {
			alias: {
				'@': fileURLToPath(new URL('.', import.meta.url)),
				'@preview': fileURLToPath(
					new URL('../../theme/preview.less', import.meta.url)
				)
			}
		},
		// 隔离默认文档的表格、链接和列表样式，避免覆盖交互示例。
		css: {
			postcss: {
				plugins: [postcssIsolateStyles({ includeFiles: [/vp-doc\.css/] })]
			}
		},
		plugins: [
			Components({
				include: [/\.vue($|\?)/, /\.md($|\?)/],
				dts: false,
				resolvers: [ElementPlusResolver({ importStyle: false })]
			})
		]
	}
})
