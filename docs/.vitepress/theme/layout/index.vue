<template>
	<el-config-provider :locale="zhCn">
		<vp-layout>
			<template #nav-bar-title-before>
				<i class="theme-logo" />
			</template>
			<template #nav-bar-content-after>
				<client-only>
					<div class="theme-switch">
						<button
							v-for="option in THEME_OPTIONS"
							:key="option.value"
							:class="[
								'theme-option',
								option.value,
								{ active: theme === option.value }
							]"
							:title="option.label + '主题'"
							type="button"
							@click="theme = option.value"
						>
							{{ option.label }}
						</button>
					</div>
				</client-only>
			</template>
		</vp-layout>
	</el-config-provider>
</template>

<script setup lang="ts">
import { useColorMode } from '@vueuse/core'
import DefaultTheme from 'vitepress/theme'
import { ElConfigProvider } from 'element-plus/es/components/config-provider/index'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { PREVIEW_THEME_CONFIG, THEME_OPTIONS } from '@/constants'

// 保留 VitePress 的导航、页内目录和移动端菜单。
const VpLayout = DefaultTheme.Layout
// 记住上次选择，在根节点同步示例及挂载到 body 的浮层主题。
const theme = useColorMode(PREVIEW_THEME_CONFIG)
// 旧版保存的自定义主题已从演示页移除，恢复默认选项。
if (!THEME_OPTIONS.some((option) => option.value === theme.value)) {
	theme.value = PREVIEW_THEME_CONFIG.initialValue
}
</script>

<style lang="less" scoped>
@import './index.less';
</style>
