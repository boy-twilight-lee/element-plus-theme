<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">基础滑块 · 可拖动</span>
			<el-slider v-model="value" :show-tooltip="false" />
		</div>
		<div class="cp-cell">
			<span class="cp-caption">范围选择</span>
			<el-slider v-model="range" range :show-tooltip="false" />
		</div>
		<div class="cp-cell">
			<span class="cp-caption">带标记点 · 步长 25</span>
			<el-slider
				v-model="marked"
				:step="25"
				:marks="marks"
				:show-tooltip="false"
			/>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">禁用状态</span>
			<el-slider :model-value="40" disabled :show-tooltip="false" />
		</div>
		<div class="cp-cell">
			<span class="cp-caption">数值联动 · 输入或拖动调整人数</span>
			<el-slider v-model="people" :min="1" :max="50" show-input />
		</div>
		<div class="cp-cell">
			<span class="cp-caption">自定义提示 · 显示服务小时数</span>
			<el-slider
				v-model="duration"
				:max="12"
				:step="0.5"
				:format-tooltip="formatHours"
			/>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">离散站点 · 逐站选择</span>
			<el-slider v-model="stop" :min="1" :max="6" show-stops />
			<span class="cp-hint">当前第 {{ stop }} 站</span>
		</div>
	</div>
</template>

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
</script>
