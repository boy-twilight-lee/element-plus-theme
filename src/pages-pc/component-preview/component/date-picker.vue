<template>
	<el-form label-position="top">
		<el-form-item label="单日期 · 选中、跨月和部分日期禁用">
			<el-date-picker
				v-model="date"
				:disabled-date="disablePastDates"
				type="date"
				clearable
			/>
		</el-form-item>
		<el-form-item label="日期时间 · 展开可选择时间">
			<el-date-picker v-model="datetime" type="datetime" clearable />
		</el-form-item>
		<el-form-item label="日期范围 · 跨月选中">
			<el-date-picker
				v-model="dates"
				type="daterange"
				range-separator="至"
				start-placeholder="开始日期"
				end-placeholder="结束日期"
				clearable
			/>
		</el-form-item>
		<el-form-item label="日期时间范围 · 起止时间">
			<el-date-picker
				v-model="datetimes"
				type="datetimerange"
				range-separator="至"
				start-placeholder="开始日期时间"
				end-placeholder="结束日期时间"
				clearable
			/>
		</el-form-item>
		<el-form-item label="禁用 · 单日期">
			<el-date-picker :model-value="defaultDate" type="date" disabled />
		</el-form-item>
		<el-form-item label="月份 · 月份单元格的选中和悬停">
			<el-date-picker v-model="month" type="month" clearable />
		</el-form-item>
		<el-form-item label="年份 · 年份单元格的选中和悬停">
			<el-date-picker v-model="year" type="year" clearable />
		</el-form-item>
		<el-form-item label="月份范围 · 跨月区间">
			<el-date-picker
				v-model="months"
				type="monthrange"
				range-separator="至"
				start-placeholder="开始月份"
				end-placeholder="结束月份"
				clearable
			/>
		</el-form-item>
		<el-form-item label="年份范围 · 跨年区间">
			<el-date-picker
				v-model="years"
				type="yearrange"
				range-separator="至"
				start-placeholder="开始年份"
				end-placeholder="结束年份"
				clearable
			/>
		</el-form-item>
		<el-form-item label="禁用 · 日期范围">
			<el-date-picker
				:model-value="defaultRange"
				type="daterange"
				range-separator="至"
				disabled
			/>
		</el-form-item>
		<el-form-item label="日期单元格插槽 · 标记每月 15 日">
			<el-date-picker
				v-model="deadline"
				type="date"
				placeholder="查看每月截止日"
			>
				<template #default="cell">
					<div class="el-date-table-cell">
						<span
							:class="[
								'el-date-table-cell__text',
								{ 'cp-deadline': cell.text === 15 }
							]"
							>{{ cell.text }}</span
						>
					</div>
				</template>
			</el-date-picker>
		</el-form-item>
		<el-form-item label="快捷选项 · 今天或一周后">
			<el-date-picker
				v-model="quick"
				:shortcuts="shortcuts"
				type="date"
				placeholder="按快捷选项选日期"
			/>
		</el-form-item>
		<el-form-item label="多日期 · 选择多个活动日">
			<el-date-picker
				v-model="sessions"
				type="dates"
				placeholder="可选择多个日期"
				clearable
			/>
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 固定示例日期，便于重复查看禁用日期、跨月区间和选中样式。
const defaultDate = new Date(2026, 10, 26, 9, 30)
const defaultRange: [Date, Date] = [
	new Date(2026, 10, 24, 9, 30),
	new Date(2026, 11, 9, 18)
]
const date = ref<Date | null>(defaultDate)
const datetime = ref<Date | null>(defaultDate)
const dates = ref<[Date, Date] | null>([...defaultRange])
const datetimes = ref<[Date, Date] | null>([...defaultRange])
// 年月示例直接打开对应面板，无需先从日期面板切换。
const month = ref<Date | null>(defaultDate)
const year = ref<Date | null>(defaultDate)
const months = ref<[Date, Date] | null>([...defaultRange])
const years = ref<[Date, Date] | null>([
	new Date(2025, 0, 1),
	new Date(2027, 0, 1)
])
// 起始日期之前的日历单元格展示禁用态。
const earliestDate = new Date(2026, 10, 23).getTime()
const disablePastDates = (value: Date) => value.getTime() < earliestDate

// 截止日、快捷日期和多次活动互相独立。
const deadline = ref<Date | null>(null)
const quick = ref<Date | null>(null)
const sessions = ref([defaultDate])
// 每次使用快捷选项时按本地日历计算，跨月时自动进位。
const shortcuts = [
	{ text: '今天', value: () => new Date() },
	{
		text: '一周后',
		value: () => {
			const today = new Date()
			today.setDate(today.getDate() + 7)
			return today
		}
	}
]
</script>

<style lang="less" scoped>
.cp-deadline {
	font-weight: 700;
	text-decoration: underline;
	text-underline-offset: 3px;
}
</style>
