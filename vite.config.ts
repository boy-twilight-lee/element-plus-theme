import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// 相对资源路径让组件分包和图标可直接部署在 GitHub Pages 项目目录。
export default defineConfig({
	base: './',
	build: { outDir: 'site' },
	resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
	plugins: [
		vue(),
		Components({
			dts: false,
			resolvers: [ElementPlusResolver({ importStyle: false })]
		})
	]
})
