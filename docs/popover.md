# 气泡卡片 Popover

在触发元素附近展示补充信息或可交互的内容。

---

### 点击触发

点击按钮显示说明，再点击页面空白处关闭。

<demo-block>
	<el-popover
		:width="240"
		placement="bottom-start"
		trigger="click"
		content="实践任务可添加报告、照片和活动记录。"
	>
		<template #reference>
			<el-button>点击展开气泡卡片</el-button>
		</template>
	</el-popover>
</demo-block>

### 悬停触发

悬停时在卡片内显示标题和活动信息。

<demo-block>
	<el-popover :width="240" placement="bottom-start" trigger="hover">
		<template #reference>
			<el-button type="primary" plain>悬停查看卡片</el-button>
		</template>
		<div class="cp-popover-body">
			<strong>社区志愿服务</strong>
			<p>10 月 12 日 · 进行中 · 已参与 24 人</p>
		</div>
	</el-popover>
</demo-block>

### 触发器插槽

使用链接作为触发器，点击查看集合时间和地点。

<demo-block>
	<el-popover
		:width="250"
		title="活动地点"
		trigger="click"
		placement="right"
	>
		<template #reference>
			<el-link type="primary">点击查看集合地点</el-link> </template
		>社区服务中心一楼大厅，周六 08:50 集合。</el-popover
	>
</demo-block>

### 内容插槽

在气泡卡片中选择状态，触发按钮会同步显示筛选结果。

<demo-block>
	<el-popover :width="260" trigger="click" title="选择任务状态">
		<template #reference>
			<el-button>筛选 · {{ state }}</el-button>
		</template>
		<el-radio-group v-model="state">
			<el-radio
				v-for="label in ['全部', '待开始', '已完成']"
				:key="label"
				:value="label"
				>{{ label }}</el-radio
			>
		</el-radio-group>
	</el-popover>
</demo-block>

### 受控显示

通过 `visible` 控制显示状态，也可以在卡片内主动关闭。

<demo-block>
	<el-popover :visible="open" :width="240" placement="top-start">
		<template #reference>
			<el-button type="primary" plain @click="open = !open"
				>查看提示</el-button
			>
		</template>
		<div>保存草稿后可继续编辑。</div>
		<el-button type="primary" link @click="open = false">知道了</el-button>
	</el-popover>
</demo-block>

### 延迟显示与关闭

指针停留 500 毫秒后显示卡片，离开 300 毫秒后隐藏。`show-arrow` 隐藏箭头，`offset` 控制卡片与触发器的间距。

<demo-block>
	<el-popover
		:show-after="500"
		:hide-after="300"
		:show-arrow="false"
		:offset="12"
		placement="top"
		trigger="hover"
		title="材料清单"
		content="报名表、身份证明和个人照片"
	>
		<template #reference>
			<el-button>悬停查看材料清单</el-button>
		</template>
	</el-popover>
</demo-block>

### 聚焦触发

`trigger="focus"` 适用于表单填写说明。点击输入框或按 Tab 聚焦时显示，移出焦点后关闭。

<demo-block>
	<el-popover
		placement="top-start"
		trigger="focus"
		content="请填写学校分配的八位编号。"
	>
		<template #reference>
			<el-input v-model="studentCode" :maxlength="8" placeholder="输入学号" />
		</template>
	</el-popover>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'

// 选择结果反映在触发按钮上，受控卡片可从内外两处关闭。
const state = ref('全部')
const open = ref(false)

// 保留输入内容以便重复聚焦查看提示。
const studentCode = ref('')
</script>

<style lang="less" scoped>
.cp-popover-body {
	strong {
		font-size: 13px;
		color: var(--el-text-color-primary);
	}
	p {
		margin: 4px 0 0;
		font-size: 12px;
		line-height: 1.5;
		color: var(--el-text-color-secondary);
	}
}
</style>
