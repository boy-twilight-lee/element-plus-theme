<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">基础线形 · 45%</span>
			<el-progress :percentage="45" />
		</div>
		<div class="cp-cell">
			<span class="cp-caption">已完成 · 100%</span>
			<el-progress :percentage="100" />
		</div>
		<div class="cp-cell">
			<span class="cp-caption">状态颜色 · 警告 / 异常</span>
			<el-progress :percentage="70" status="warning" />
			<el-progress :percentage="50" status="exception" />
		</div>
		<div class="cp-cell">
			<span class="cp-caption">条纹动画</span>
			<el-progress :percentage="60" striped striped-flow />
		</div>
		<div class="cp-cell">
			<span class="cp-caption">环形进度</span>
			<div class="cp-row">
				<el-progress type="circle" :percentage="75" :width="76" />
				<el-progress type="circle" :percentage="100" :width="76" />
				<el-progress
					type="circle"
					:percentage="40"
					:width="76"
					status="warning"
				/>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">自定义颜色与文字</span>
			<el-progress
				:percentage="85"
				color="#4a9e5c"
				:stroke-width="10"
				:format="formatPercent"
			/>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">文字插槽 · 任务完成数</span>
			<el-progress :percentage="completed * 10">
				<template #default="{ percentage }"
					>{{ percentage / 10 }} / 10 项</template
				>
			</el-progress>
			<div class="cp-row">
				<el-button :disabled="completed === 0" @click="completed--"
					>减少一项</el-button
				>
				<el-button
					:disabled="completed === 10"
					type="primary"
					@click="completed++"
					>完成一项</el-button
				>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">仪表盘插槽 · 剩余进度</span>
			<el-progress :percentage="65" type="dashboard">
				<template #default="{ percentage }"
					>剩余 {{ 100 - percentage }}%</template
				>
			</el-progress>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">不确定进度 · 切换处理状态</span>
			<el-progress
				:percentage="processing ? 40 : 100"
				:status="processing ? undefined : 'success'"
				:indeterminate="processing"
				:show-text="!processing"
			/>
			<el-button type="primary" link @click="processing = !processing">{{
				processing ? '标记处理完成' : '重新处理'
			}}</el-button>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 百分比文案格式化函数，供自定义文字的进度条使用。
const formatPercent = (percentage: number) => `${percentage}%`

// 项目计数用于进度文案，处理状态控制不确定动画。
const completed = ref(4)
const processing = ref(true)
</script>
