<template>
	<el-form label-position="top">
		<el-form-item label="默认 · 悬停和聚焦">
			<el-input
				v-model="emptyText"
				:rows="2"
				type="textarea"
				resize="none"
				placeholder="请输入实践内容"
			/>
		</el-form-item>
		<el-form-item label="已填写 · 清空和内置字数">
			<el-input
				v-model="filledText"
				:rows="2"
				:maxlength="100"
				type="textarea"
				resize="none"
				clearable
				show-word-limit
			/>
		</el-form-item>
		<el-form-item label="禁用 · 有值">
			<el-input
				:rows="2"
				model-value="记录志愿服务过程。"
				type="textarea"
				resize="none"
				disabled
			/>
		</el-form-item>
		<el-form-item label="禁用 · 占位提示">
			<el-input
				:rows="2"
				type="textarea"
				resize="none"
				placeholder="请输入实践内容"
				disabled
			/>
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 保留独立文本以对照占位、清空与字数计数。
const emptyText = ref('')
const filledText = ref('本周前往社区开展志愿服务并记录活动过程。')
</script>
