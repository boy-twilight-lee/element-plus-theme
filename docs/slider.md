# 滑块 Slider

拖动滑块在指定区间内选择一个数值或一段范围。

---

### 基础滑块

拖动滑块调整数值，松开后保留当前选择。

<demo-block>
	<el-slider v-model="value" :show-tooltip="false" />
</demo-block>

### 范围选择

开启 `range` 后，可分别拖动左右两个端点。

<demo-block>
	<el-slider v-model="range" :show-tooltip="false" range />
</demo-block>

### 带标记点

使用 `marks` 显示刻度，每次移动 25 个单位。

<demo-block>
	<el-slider
		v-model="marked"
		:step="25"
		:marks="marks"
		:show-tooltip="false"
	/>
</demo-block>

### 禁用状态

设置 `disabled` 后滑块无法拖动。

<demo-block>
	<el-slider :model-value="40" :show-tooltip="false" disabled />
</demo-block>

### 数值联动

设置 `show-input` 后，拖动滑块和输入人数会相互同步。

<demo-block>
	<el-slider v-model="people" :min="1" :max="50" show-input />
</demo-block>

### 自定义提示

使用 `format-tooltip` 为提示内容添加小时单位。

<demo-block>
	<el-slider
		v-model="duration"
		:max="12"
		:step="0.5"
		:format-tooltip="formatHours"
	/>
</demo-block>

### 离散站点

将可选范围限定在第 1 站至第 6 站，逐站切换。

<demo-block>
	<el-slider v-model="stop" :min="1" :max="6" show-stops />
	<span class="cp-hint">当前第 {{ stop }} 站</span>
</demo-block>

### 垂直滑块

设置 `vertical` 后用 `height` 指定轨道长度。拖动滑块调整音量，提示显示在右侧。

<demo-block>
	<div class="cp-row">
		<el-slider v-model="volume" height="150px" placement="right" vertical />
		<span>音量 {{ volume }}%</span>
	</div>
</demo-block>

### 精简输入框

通过 `show-input-controls` 隐藏数字框的步进按钮。输入数值或拖动滑块可以同步调整播放速度。

<demo-block>
	<el-slider
		v-model="speed"
		:min="0.5"
		:max="2"
		:step="0.25"
		:show-input-controls="false"
		show-input
		show-stops
	/>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
// 单值、范围、标记点与禁用状态。
const value = ref(35)
const range = ref([20, 65])
const marked = ref(50)
const marks = {
	0: '0',
	25: '25',
	50: '50',
	75: '75',
	100: '100'
}

// 人数、小时数和站点各自使用不同的取值范围。
const people = ref(12)
const duration = ref(4.5)
const stop = ref(3)
// 滑动提示保留时间单位。
const formatHours = (hours: number) => hours + ' 小时'

// 音量以百分比表示，播放速度默认一倍。
const volume = ref(60)
const speed = ref(1)
</script>
