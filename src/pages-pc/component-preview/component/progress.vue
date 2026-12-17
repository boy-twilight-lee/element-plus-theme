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
	</div>
</template>

<script setup lang="ts">
// 百分比文案格式化函数，供自定义文字的进度条使用。
const formatPercent = (percentage: number) => `${percentage}%`
</script>
