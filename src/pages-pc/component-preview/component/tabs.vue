<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">默认风格</span>
			<el-tabs v-model="activeTab">
				<el-tab-pane label="全部任务" name="all"
					>全部任务的实践内容列表。</el-tab-pane
				>
				<el-tab-pane label="进行中" name="active"
					>正在进行中的实践任务。</el-tab-pane
				>
				<el-tab-pane label="已归档" name="archived"
					>已结束并归档的任务。</el-tab-pane
				>
			</el-tabs>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 初次打开或重置示例时选中“全部任务”。
const activeTab = ref('all')
</script>
