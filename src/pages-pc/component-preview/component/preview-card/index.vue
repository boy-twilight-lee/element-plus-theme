<template>
	<div class="cp-content">
		<div class="cp-detail-head">
			<h1>{{ item.label }}</h1>
			<span class="cp-name">{{ item.name }}</span>
			<el-button type="primary" link @click="revision++">
				<el-icon><icon-refresh-right /></el-icon>
				重置示例
			</el-button>
		</div>
		<el-scrollbar :key="revision" class="cp-stage">
			<div class="cp-demos">
				<component :is="demo" />
			</div>
		</el-scrollbar>
	</div>
</template>

<script setup lang="ts">
import { ref, defineAsyncComponent } from 'vue'
import { RefreshRight as IconRefreshRight } from '@element-plus/icons-vue'
import { PreviewItem } from '@/pages-pc/component-preview/constants'

const props = defineProps<{ item: PreviewItem }>()

// 每张卡片只加载当前目录项的示例，主题切换复用已挂载的实例。
const demo = defineAsyncComponent(() => import(`../${props.item.id}.vue`))
// 重置时一起恢复演示的初始值和滚动位置。
const revision = ref(0)
</script>

<style lang="less" scoped>
@import './index.less';
</style>
