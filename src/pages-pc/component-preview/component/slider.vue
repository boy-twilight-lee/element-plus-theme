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
</script>
