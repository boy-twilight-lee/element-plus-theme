# 进度条 Progress

用线条、环形或仪表盘展示任务进度及完成状态。

---

### 基础线形 · 45%

使用 `percentage` 表示已完成的百分比。

<demo-block>
	<el-progress :percentage="45" />
</demo-block>

### 已完成 · 100%

进度达到 100% 时显示完成状态。

<demo-block>
	<el-progress :percentage="100" />
</demo-block>

### 状态颜色

通过 `status` 标记警告与异常状态。

<demo-block>
	<el-progress :percentage="70" status="warning" />
	<el-progress :percentage="50" status="exception" />
</demo-block>

### 条纹动画

同时设置 `striped` 和 `striped-flow`，让条纹随进度流动。

<demo-block>
	<el-progress :percentage="60" striped striped-flow />
</demo-block>

### 环形进度

将 `type` 设为 `circle`，用环形图对比不同任务的进度。

<demo-block>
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
</demo-block>

### 自定义颜色与文字

分别设置进度条颜色和进度文字的格式。

<demo-block>
	<el-progress
		:percentage="85"
		color="#4a9e5c"
		:stroke-width="10"
		:format="formatPercent"
	/>
</demo-block>

### 文字插槽

在默认插槽中显示已完成的任务数量。

<demo-block>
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
</demo-block>

### 仪表盘插槽

通过仪表盘展示剩余进度。

<demo-block>
	<el-progress :percentage="65" type="dashboard">
		<template #default="{ percentage }"
			>剩余 {{ 100 - percentage }}%</template
		>
	</el-progress>
</demo-block>

### 不确定进度

当总量未知时，可用动画表示任务仍在处理。

<demo-block>
	<el-progress
		:percentage="processing ? 40 : 100"
		:status="processing ? undefined : 'success'"
		:indeterminate="processing"
		:show-text="!processing"
	/>
	<el-button type="primary" link @click="processing = !processing">{{
		processing ? '标记处理完成' : '重新处理'
	}}</el-button>
</demo-block>

### 内显文字与动态进度

`text-inside` 将百分比放到进度条内。点击按钮调整进度，达到 100% 时切换到成功状态。

<demo-block>
	<el-progress
		:percentage="percent"
		:stroke-width="20"
		:status="percent === 100 ? 'success' : undefined"
		text-inside
	/>
	<div class="cp-row">
		<el-button :disabled="percent === 0" @click="percent -= 10">减少 10%</el-button>
		<el-button :disabled="percent === 100" @click="percent += 10">增加 10%</el-button>
	</div>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
// 百分比文案格式化函数，供自定义文字的进度条使用。
const formatPercent = (percentage: number) => `${percentage}%`

// 项目计数用于进度文案，处理状态控制不确定动画。
const completed = ref(4)
const processing = ref(true)

// 进度按十个百分点调整，达到边界后禁止继续增减。
const percent = ref(70)
</script>
