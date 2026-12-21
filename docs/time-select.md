# 时间下拉 TimeSelect

按固定时间间隔生成下拉选项，适合预约、排班等场景。

---

### 基础用法 · 08:30 – 18:30

通过 `start`、`end` 和 `step` 生成可选时间列表。

<demo-block>
	<el-time-select
		v-model="time"
		start="08:30"
		step="00:30"
		end="18:30"
		placeholder="选择实践开始时间"
		class="cp-full"
	/>
</demo-block>

### 可清空

选项间隔为 15 分钟，点击清空图标可移除已选时间。

<demo-block>
	<el-time-select
		v-model="cleared"
		start="09:00"
		step="00:15"
		end="12:00"
		placeholder="选择上午时间"
		class="cp-full"
		clearable
	/>
</demo-block>

### 禁用状态

禁用后只能查看已选时间。

<demo-block>
	<el-time-select
		model-value="10:30"
		start="08:30"
		step="00:30"
		end="18:30"
		class="cp-full"
		disabled
	/>
</demo-block>

### 起止联动

开始时间和结束时间相互约束，结束时间必须晚于开始时间。

<demo-block>
	<div class="cp-row">
		<el-time-select
			v-model="startTime"
			:max-time="endTime"
			start="08:00"
			end="18:00"
			step="00:30"
			placeholder="开始时间"
		/>
		<el-time-select
			v-model="endTime"
			:min-time="startTime"
			start="08:00"
			end="18:00"
			step="00:30"
			placeholder="结束时间"
		/>
	</div>
</demo-block>

### 十二小时制

通过 `format` 区分上午与下午。

<demo-block>
	<el-time-select
		v-model="meridiem"
		start="10:00"
		end="16:00"
		step="00:30"
		format="hh:mm A"
		placeholder="查看 AM / PM"
	/>
</demo-block>

### 末班车

开启 `include-end-time` 后，即使终点不在固定间隔上也会出现在列表中。

<demo-block>
	<el-time-select
		v-model="departure"
		start="16:00"
		end="18:20"
		step="00:30"
		placeholder="包含末班 18:20"
		include-end-time
	/>
</demo-block>

### 仅从列表选择

将 `editable` 设为 `false`，禁止手动输入。`prefix-icon` 使用提醒图标标识预约时间。

<demo-block>
	<el-time-select
		v-model="reminder"
		:editable="false"
		:prefix-icon="IconAlarm"
		start="08:00"
		step="01:00"
		end="16:00"
		placeholder="选择提醒时间"
		clearable
	/>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
import { AlarmClock as IconAlarm } from '@element-plus/icons-vue'
// 固定间隔下拉选择：基础、可清空与禁用。
const time = ref('')
const cleared = ref('09:30')

// 起止下拉框互相限制可选范围，其余两个示例各自保存时间。
const startTime = ref('09:00')
const endTime = ref('11:00')
const meridiem = ref('')
const departure = ref('18:20')

// 提醒时间按整点选择。
const reminder = ref('10:00')
</script>

<style lang="less" scoped>
.cp-full {
	width: 100%;
}
</style>
