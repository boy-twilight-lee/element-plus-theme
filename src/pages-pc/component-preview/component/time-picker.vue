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
		<el-form-item label="自定义分隔符 · 只显示时分">
			<el-time-picker
				v-model="shift"
				format="HH:mm"
				range-separator="→"
				is-range
			/>
		</el-form-item>
		<el-form-item label="箭头控制 · 逐项调整时分秒">
			<el-time-picker v-model="alarm" arrow-control />
		</el-form-item>
		<el-form-item label="工作时段 · 限制为 09:00 至 17:59">
			<el-time-picker
				v-model="workTime"
				:disabled-hours="disabledHours"
				format="HH:mm"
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

// 轮班区间、提醒时间和工作时段分别修改。
const shift = ref<[Date, Date] | null>([...defaultRange])
const alarm = ref<Date | null>(defaultTime)
const workTime = ref<Date | null>(defaultTime)
// 开放 09:00 到 17:59 的小时选项。
const disabledHours = () => [0, 1, 2, 3, 4, 5, 6, 7, 8, 18, 19, 20, 21, 22, 23]
</script>
