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
				class="cp-full"
				clearable
			/>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">禁用状态</span>
			<el-time-select
				model-value="10:30"
				start="08:30"
				step="00:30"
				end="18:30"
				class="cp-full"
				disabled
			/>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">起止联动 · 结束时间晚于开始时间</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">十二小时制 · 上午与下午</span>
			<el-time-select
				v-model="meridiem"
				start="10:00"
				end="16:00"
				step="00:30"
				format="hh:mm A"
				placeholder="查看 AM / PM"
			/>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">末班车 · 步长之外包含终点</span>
			<el-time-select
				v-model="departure"
				start="16:00"
				end="18:20"
				step="00:30"
				placeholder="包含末班 18:20"
				include-end-time
			/>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 固定间隔下拉选择：基础、可清空与禁用。
const time = ref('')
const cleared = ref('09:30')

// 起止下拉框互相限制可选范围，其余两个示例各自保存时间。
const startTime = ref('09:00')
const endTime = ref('11:00')
const meridiem = ref('')
const departure = ref('18:20')
</script>

<style lang="less" scoped>
.cp-full {
	width: 100%;
}
</style>
