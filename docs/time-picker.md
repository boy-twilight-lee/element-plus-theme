# 时间选择 TimePicker

选择时、分、秒，或设置一段时间的起点与终点。

---

### 单时间

滚动选择时、分、秒，点击确认保存或取消本次修改。

<demo-block>
	<el-time-picker v-model="time" placeholder="请选择时间" clearable />
</demo-block>

### 时间范围

开启 `is-range` 后可分别调整开始与结束时间。

<demo-block>
	<el-time-picker
		v-model="range"
		range-separator="至"
		start-placeholder="开始时间"
		end-placeholder="结束时间"
		is-range
		clearable
	/>
</demo-block>

### 禁用 · 单时间

禁用后无法修改当前时间。

<demo-block>
	<el-time-picker :model-value="defaultTime" disabled />
</demo-block>

### 禁用 · 时间范围

禁用后两个时间值都会保留。

<demo-block>
	<el-time-picker
		:model-value="defaultRange"
		range-separator="至"
		is-range
		disabled
	/>
</demo-block>

### 自定义分隔符

通过 `format` 只显示时分，并自定义起止时间之间的分隔符。

<demo-block>
	<el-time-picker
		v-model="shift"
		format="HH:mm"
		range-separator="→"
		is-range
	/>
</demo-block>

### 箭头控制

开启 `arrow-control` 后，使用上下箭头调整时间。

<demo-block>
	<el-time-picker v-model="alarm" arrow-control />
</demo-block>

### 工作时段

通过 `disabled-hours` 将可选时间限制在 09:00 至 17:59。

<demo-block>
	<el-time-picker
		v-model="workTime"
		:disabled-hours="disabledHours"
		format="HH:mm"
	/>
</demo-block>

### 时间字符串

将 `format` 设置为 `HH:mm` 隐藏秒数，`value-format` 让表单保存带秒数的时间字符串。

<demo-block>
	<div class="cp-row">
		<el-time-picker
			v-model="checkpoint"
			:editable="false"
			format="HH:mm"
			value-format="HH:mm:ss"
			placeholder="选择签到时间"
		/>
		<span class="cp-hint">保存值 {{ checkpoint || '未选择' }}</span>
	</div>
</demo-block>

### 整刻钟预约

通过 `disabled-minutes` 仅开放每小时的 00、15、30 和 45 分，`disabled-seconds` 将秒数固定为零。

<demo-block>
	<el-time-picker
		v-model="appointment"
		:disabled-minutes="unavailableMinutes"
		:disabled-seconds="unavailableSeconds"
		value-format="HH:mm:ss"
		arrow-control
	/>
</demo-block>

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

// 签到时间和预约时刻分别作为字符串保存。
const checkpoint = ref('08:30:00')
const appointment = ref('10:15:00')
// 排除非整刻钟的分钟和所有非零秒数。
const ticks = Array.from({ length: 60 }, (_, index) => index)
const unavailableMinutes = () => ticks.filter((minute) => minute % 15 !== 0)
const unavailableSeconds = () => ticks.slice(1)
</script>
