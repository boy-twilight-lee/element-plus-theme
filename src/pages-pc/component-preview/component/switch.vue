<template>
	<el-form label-position="top">
		<el-form-item label="默认 · 可切换">
			<el-switch v-model="enabled" />
		</el-form-item>
		<el-form-item label="大号 · 带文字">
			<el-switch
				v-model="largeEnabled"
				size="large"
				active-text="开启"
				inactive-text="关闭"
			/>
		</el-form-item>
		<el-form-item label="内嵌文字">
			<el-switch
				v-model="published"
				active-text="发布"
				inactive-text="草稿"
				inline-prompt
			/>
		</el-form-item>
		<el-form-item label="禁用 · 开启和关闭">
			<el-switch :model-value="true" disabled />
			<el-switch :model-value="false" disabled />
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 默认和大号示例分别保存开关状态，初始展示开启和关闭两种样式。
const enabled = ref(true)
const largeEnabled = ref(false)
// 演示开关内的发布状态文案。
const published = ref(true)
</script>
