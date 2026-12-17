<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">基础用法 · 08:30 – 18:30</span>
			<el-time-select
				v-model="time"
				start="08:30"
				step="00:30"
				end="18:30"
				placeholder="选择实践开始时间"
				class="cp-full"
			/>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">可清空 · 15 分钟步进</span>
			<el-time-select
				v-model="cleared"
				start="09:00"
				step="00:15"
				end="12:00"
				placeholder="选择上午时间"
				clearable
				class="cp-full"
			/>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">禁用状态</span>
			<el-time-select
				model-value="10:30"
				start="08:30"
				step="00:30"
				end="18:30"
				disabled
				class="cp-full"
			/>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 固定间隔下拉选择：基础、可清空与禁用。
const time = ref('')
const cleared = ref('09:30')
</script>

<style lang="less" scoped>
.cp-full {
	width: 100%;
}
</style>
