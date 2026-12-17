<template>
	<div class="cp-side">
		<a
			class="cp-repo"
			href="https://github.com/boy-twilight-lee/element-plus-theme#readme"
			target="_blank"
			rel="noopener"
		>
			<el-icon><icon-box /></el-icon>
			Element Plus 主题
			<el-icon><icon-top-right /></el-icon>
		</a>
		<el-segmented
			v-model="theme"
			:options="THEME_OPTIONS"
			class="cp-theme"
			block
		/>
		<el-select
			v-if="compact"
			v-model="activeItem"
			value-key="id"
			class="cp-picker"
			filterable
		>
			<el-option-group
				v-for="group in PREVIEW_GROUPS"
				:key="group.id"
				:label="group.label"
			>
				<el-option
					v-for="item in group.items"
					:key="item.id"
					:value="item"
					:label="item.label + ' · ' + item.name"
				/>
			</el-option-group>
		</el-select>
		<el-scrollbar v-else class="cp-nav-scroll">
			<div v-for="group in PREVIEW_GROUPS" :key="group.id" class="cp-group">
				<div class="cp-group-title">{{ group.label }}</div>
				<button
					v-for="item in group.items"
					:key="item.id"
					:class="['cp-nav-item', { 'is-active': activeItem.id === item.id }]"
					type="button"
					@click="activeItem = item"
				>
					{{ item.label }}
				</button>
			</div>
		</el-scrollbar>
	</div>
</template>

<script setup lang="ts">
import {
	Box as IconBox,
	TopRight as IconTopRight
} from '@element-plus/icons-vue'
import { useColorMode, useMediaQuery } from '@vueuse/core'
import {
	PREVIEW_GROUPS,
	PreviewItem,
	PREVIEW_THEME_CONFIG,
	THEME_OPTIONS
} from '@/pages-pc/component-preview/constants'
const activeItem = defineModel<PreviewItem>({ required: true })
// 窄屏将侧栏目录收进可搜索的下拉框，保留当前选择。
const compact = useMediaQuery('(max-width: 800px)')
// 记住上次选择，在根节点同步预览卡片和挂载到 body 的浮层主题。
const theme = useColorMode(PREVIEW_THEME_CONFIG)
</script>

<style lang="less" scoped>
@import './index.less';
</style>
