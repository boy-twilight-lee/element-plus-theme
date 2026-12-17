<template>
	<el-form label-position="top">
		<el-form-item label="默认 · 两侧步进按钮">
			<el-input-number v-model="participants" :min="1" :max="20" size="large" />
		</el-form-item>
		<el-form-item label="右侧按钮 · 上下排列和边界禁用（1～20）">
			<el-input-number
				v-model="rightParticipants"
				:min="1"
				:max="20"
				controls-position="right"
				size="large"
			/>
		</el-form-item>
		<el-form-item label="禁用 · 两侧按钮">
			<el-input-number :model-value="6" size="large" disabled />
		</el-form-item>
		<el-form-item label="禁用 · 右侧按钮">
			<el-input-number
				:model-value="6"
				controls-position="right"
				size="large"
				disabled
			/>
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 两种按钮布局独立维护人数，可输入边界值检查增加和减少按钮的禁用态。
const participants = ref(12)
const rightParticipants = ref(1)
</script>
