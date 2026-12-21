# 日期选择 DatePicker

选择日期、月份、年份或时间区间，可设置可选范围和快捷选项。

---

### 单日期

点击输入框打开日历，灰色日期不可选。

<demo-block>
	<el-date-picker
		v-model="date"
		:disabled-date="disablePastDates"
		type="date"
		clearable
	/>
</demo-block>

### 日期时间

设置 `type="datetime"`，在同一面板内选择日期和时间。

<demo-block>
	<el-date-picker v-model="datetime" type="datetime" clearable />
</demo-block>

### 日期范围

依次选择起止日期，可以跨月选择。

<demo-block>
	<el-date-picker
		v-model="dates"
		type="daterange"
		range-separator="至"
		start-placeholder="开始日期"
		end-placeholder="结束日期"
		clearable
	/>
</demo-block>

### 日期时间范围

分别设置起点与终点的日期和时间。

<demo-block>
	<el-date-picker
		v-model="datetimes"
		type="datetimerange"
		range-separator="至"
		start-placeholder="开始日期时间"
		end-placeholder="结束日期时间"
		clearable
	/>
</demo-block>

### 禁用 · 单日期

禁用后保留选中的日期。

<demo-block>
	<el-date-picker :model-value="defaultDate" type="date" disabled />
</demo-block>

### 月份

设置 `type="month"` 后直接选择月份。

<demo-block>
	<el-date-picker v-model="month" type="month" clearable />
</demo-block>

### 年份

设置 `type="year"` 后直接选择年份。

<demo-block>
	<el-date-picker v-model="year" type="year" clearable />
</demo-block>

### 月份范围

按月选择一段时间，起止月份都包含在内。

<demo-block>
	<el-date-picker
		v-model="months"
		type="monthrange"
		range-separator="至"
		start-placeholder="开始月份"
		end-placeholder="结束月份"
		clearable
	/>
</demo-block>

### 年份范围

按年选择起止范围。

<demo-block>
	<el-date-picker
		v-model="years"
		type="yearrange"
		range-separator="至"
		start-placeholder="开始年份"
		end-placeholder="结束年份"
		clearable
	/>
</demo-block>

### 禁用 · 日期范围

禁用状态下无法更改起止日期。

<demo-block>
	<el-date-picker
		:model-value="defaultRange"
		type="daterange"
		range-separator="至"
		disabled
	/>
</demo-block>

### 日期单元格插槽

在默认插槽中读取日期单元格数据，标记每月 15 日。

<demo-block>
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
</demo-block>

### 快捷选项

使用 `shortcuts` 快速选择今天或一周后的日期。

<demo-block>
	<el-date-picker
		v-model="quick"
		:shortcuts="shortcuts"
		type="date"
		placeholder="按快捷选项选日期"
	/>
</demo-block>

### 多日期

设置 `type="dates"`，在日历中选择多个活动日。

<demo-block>
	<el-date-picker
		v-model="sessions"
		type="dates"
		placeholder="可选择多个日期"
		clearable
	/>
</demo-block>

### 展示格式与绑定值

`format` 决定输入框里的文字，`value-format` 决定表单保存的字符串。设置 `editable` 为 `false` 后，只能通过日历选择日期。

<demo-block>
	<div class="cp-row">
		<el-date-picker
			v-model="recordDate"
			:editable="false"
			format="YYYY 年 MM 月 DD 日"
			value-format="YYYY-MM-DD"
			placeholder="选择登记日期"
			clearable
		/>
		<span class="cp-hint">保存值 {{ recordDate || '未选择' }}</span>
	</div>
</demo-block>

### 独立翻页与范围分隔符

用 `unlink-panels` 分别调整左右面板，适合选择相隔多个月的日期。`range-separator` 插槽替换中间的分隔文字。

<demo-block>
	<el-date-picker
		v-model="semester"
		type="daterange"
		value-format="YYYY-MM-DD"
		start-placeholder="开学日期"
		end-placeholder="放假日期"
		unlink-panels
	>
		<template #range-separator>
			<el-icon><icon-arrow /></el-icon>
		</template>
	</el-date-picker>
</demo-block>

### 年月导航插槽

展开日历，单箭头切换月份，双箭头切换年份。`show-week-number` 在每行左侧显示周数。

<demo-block>
	<el-date-picker v-model="calendarDate" placeholder="打开日历" show-week-number>
		<template #prev-year>«</template>
		<template #prev-month>‹</template>
		<template #next-month>›</template>
		<template #next-year>»</template>
	</el-date-picker>
</demo-block>

### 预设起止时刻

`default-time` 可以分别指定日期范围两端的默认时间。选择两个日期后，检查是否从上午 9 点开始、下午 6 点结束。

<demo-block>
	<el-date-picker
		v-model="officeRange"
		:default-time="officeHours"
		type="datetimerange"
		format="MM-DD HH:mm"
		start-placeholder="开始工作"
		end-placeholder="结束工作"
	/>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
import { Right as IconArrow } from '@element-plus/icons-vue'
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

// 分别展示字符串日期、跨月区间和带周数的日历。
const recordDate = ref('2026-09-01')
const semester = ref(['2026-03-02', '2026-07-10'])
const calendarDate = ref<Date | null>(defaultDate)
// 仅使用两端的时分秒，日期由用户在面板中选择。
const officeHours: [Date, Date] = [
	new Date(2026, 0, 1, 9),
	new Date(2026, 0, 1, 18)
]
const officeRange = ref<[Date, Date] | null>(null)
</script>

<style lang="less" scoped>
.cp-deadline {
	font-weight: 700;
	text-decoration: underline;
	text-underline-offset: 3px;
}
</style>
