<template>
	<el-config-provider :locale="zhCn">
		<div class="cp-page">
			<preview-nav v-model="activeItem" />
			<preview-card :key="activeItem.id" :item="activeItem" />
		</div>
	</el-config-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { PREVIEW_GROUPS, PreviewItem } from './constants'
import { PreviewCard, PreviewNav } from './component'
// 初次进入时展示目录首项，切换组件后重建卡片并回到顶部。
const activeItem = ref<PreviewItem>(PREVIEW_GROUPS[0].items[0])
</script>

<style lang="less" scoped>
@import './index.less';
</style>
