<template>
	<div class="cp-content">
		<div class="cp-detail-head">
			<h1>{{ item.label }}</h1>
			<span class="cp-name">{{ item.name }}</span>
			<el-button type="primary" link @click="revision++">
				<template #icon>
					<icon-refresh-right />
				</template>
				重置示例
			</el-button>
		</div>
		<el-scrollbar :key="revision" class="cp-stage">
			<div class="cp-demos">
				<component :is="demos[`../${item.id}.vue`]" />
			</div>
		</el-scrollbar>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Component } from 'vue'
import { RefreshRight as IconRefreshRight } from '@element-plus/icons-vue'
import { PreviewItem } from '@/pages-pc/component-preview/constants'
const props = defineProps<{ item: PreviewItem }>()
// 所有示例随页面同步加载，切换目录时只挂载选中的组件。
const demos = import.meta.glob<Component>('../*.vue', {
	eager: true,
	import: 'default'
})
// 重置时一起恢复演示的初始值和滚动位置。
const revision = ref(0)
</script>

<style lang="less" scoped>
@import './index.less';
</style>
