<template>
	<el-form label-position="top">
		<el-form-item label="默认 · 两侧步进按钮">
			<el-input-number v-model="participants" :min="1" :max="20" />
		</el-form-item>
		<el-form-item label="右侧按钮 · 上下排列和边界禁用（1～20）">
			<el-input-number
				v-model="rightParticipants"
				:min="1"
				:max="20"
				controls-position="right"
			/>
		</el-form-item>
		<el-form-item label="禁用 · 两侧按钮">
			<el-input-number :model-value="6" disabled />
		</el-form-item>
		<el-form-item label="禁用 · 右侧按钮">
			<el-input-number :model-value="6" controls-position="right" disabled />
		</el-form-item>
		<el-form-item label="小数精度 · 每次调整半小时">
			<div class="cp-row">
				<el-input-number
					v-model="hours"
					:min="0"
					:max="24"
					:step="0.5"
					:precision="1"
				/>
				<span class="cp-hint">小时</span>
			</div>
		</el-form-item>
		<el-form-item label="严格步进 · 按 5 人一组分配">
			<div class="cp-row">
				<el-input-number
					v-model="capacity"
					:min="5"
					:max="50"
					:step="5"
					step-strictly
				/>
				<span class="cp-hint">{{ capacity ? capacity / 5 : 0 }} 组</span>
			</div>
		</el-form-item>
		<el-form-item label="前后缀插槽 · 直接输入金额">
			<el-input-number
				v-model="cost"
				:controls="false"
				:min="0"
				:precision="2"
				placeholder="输入预算"
			>
				<template #prefix>¥</template>
				<template #suffix>元</template>
			</el-input-number>
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 两种按钮布局独立维护人数，可输入边界值检查增加和减少按钮的禁用态。
const participants = ref(12)
const rightParticipants = ref(1)

// 工时、分组人数与预算各自使用不同的步长和精度。
const hours = ref(1.5)
const capacity = ref(15)
const cost = ref(128.5)
</script>
