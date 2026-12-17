<template>
	<el-form label-position="top">
		<el-form-item label="默认 · 切换选中项、悬停和聚焦">
			<el-segmented v-model="active" :options="options" />
		</el-form-item>
		<el-form-item label="铺满容器 · 选项等分">
			<el-segmented v-model="blockActive" :options="options" block />
		</el-form-item>
		<el-form-item label="部分选项禁用">
			<el-segmented v-model="partialActive" :options="partialOptions" />
		</el-form-item>
		<el-form-item label="整体禁用 · 选中和未选中">
			<el-segmented model-value="all" :options="options" disabled />
		</el-form-item>
		<el-form-item label="全部选项禁用 · 已选项也禁用">
			<el-segmented model-value="active" :options="disabledOptions" />
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 不同文字长度用于比较滑块宽度，各示例独立维护选中项。
const options = [
	{ label: '全部', value: 'all' },
	{ label: '进行中', value: 'active' },
	{ label: '已归档任务', value: 'archived' }
]
const active = ref('all')
const blockActive = ref('all')
// 分别触发单项禁用和无可用选项的背景、文字与滑块样式。
const partialOptions = options.map((option) => ({
	...option,
	disabled: option.value === 'archived'
}))
const disabledOptions = options.map((option) => ({ ...option, disabled: true }))
const partialActive = ref('active')
</script>
