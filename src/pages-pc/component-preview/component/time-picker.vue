<template>
	<el-form label-position="top">
		<el-form-item label="单时间 · 滚动选择、取消和确认">
			<el-time-picker v-model="time" placeholder="请选择时间" clearable />
		</el-form-item>
		<el-form-item label="时间范围 · 起止面板和确认按钮">
			<el-time-picker
				v-model="range"
				range-separator="至"
				start-placeholder="开始时间"
				end-placeholder="结束时间"
				is-range
				clearable
			/>
		</el-form-item>
		<el-form-item label="禁用 · 单时间">
			<el-time-picker :model-value="defaultTime" disabled />
		</el-form-item>
		<el-form-item label="禁用 · 时间范围">
			<el-time-picker
				:model-value="defaultRange"
				range-separator="至"
				is-range
				disabled
			/>
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 固定时分秒，展开即可对照单时间与时间范围的滚动选中态。
const defaultTime = new Date(2026, 10, 26, 9, 30, 15)
const defaultRange: [Date, Date] = [
	new Date(2026, 10, 26, 9, 30),
	new Date(2026, 10, 26, 18)
]
const time = ref<Date | null>(defaultTime)
const range = ref<[Date, Date] | null>([...defaultRange])
</script>
