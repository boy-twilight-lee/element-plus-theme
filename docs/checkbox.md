# 复选框 Checkbox

从一组选项中选择多项，也可以单独表示是否同意或启用某项设置。

---

### 基本用法

单独选择附件时，全选框会根据已选数量显示未选中、半选或全选状态。

<demo-block>
	<el-checkbox-group v-model="selected">
		<el-checkbox value="report">实践报告</el-checkbox>
		<el-checkbox value="photo">现场照片</el-checkbox>
	</el-checkbox-group>
	<el-checkbox
		:model-value="selected.length === 2"
		:indeterminate="selected.length === 1"
		@update:model-value="selected = $event ? ['report', 'photo'] : []"
	>
		全选
	</el-checkbox>
</demo-block>

### 限制数量

通过 `max` 限制最多选择两项。

<demo-block>
	<el-checkbox-group v-model="activities" :max="2">
		<el-checkbox value="volunteer">志愿服务</el-checkbox>
		<el-checkbox value="survey">社会调查</el-checkbox>
		<el-checkbox value="visit">参观学习</el-checkbox>
	</el-checkbox-group>
</demo-block>

### 禁用 · 选中、未选中和半选

禁用后仍能区分选中、未选中和半选状态。

<demo-block>
	<el-checkbox-group :model-value="['report']" disabled>
		<el-checkbox value="report">实践报告</el-checkbox>
		<el-checkbox value="photo">现场照片</el-checkbox>
	</el-checkbox-group>
	<el-checkbox :model-value="false" indeterminate disabled>
		部分选中
	</el-checkbox>
</demo-block>

### 按钮组

使用 `el-checkbox-button` 将多个活动日显示为一组按钮。

<demo-block>
	<el-checkbox-group v-model="days">
		<el-checkbox-button
			v-for="day in ['周五', '周六', '周日']"
			:key="day"
			:value="day"
			>{{ day }}</el-checkbox-button
		>
	</el-checkbox-group>
</demo-block>

### 默认插槽

在选项名称旁补充文件格式。

<demo-block>
	<el-checkbox-group v-model="attachments">
		<el-checkbox value="report" border>
			<template #default>报告 <span class="cp-hint">PDF</span></template>
		</el-checkbox>
		<el-checkbox value="image" border>
			<template #default>照片 <span class="cp-hint">JPG</span></template>
		</el-checkbox>
	</el-checkbox-group>
</demo-block>

### 自定义选中值

使用 `true-value` 和 `false-value` 直接保存订阅状态文字。

<demo-block>
	<div class="cp-row">
		<el-checkbox
			v-model="subscription"
			true-value="已订阅"
			false-value="未订阅"
			>接收提醒</el-checkbox
		>
		<span class="cp-hint">{{ subscription }}</span>
	</div>
</demo-block>

### 最少与最多选择数

通过 `min` 和 `max` 将选择范围限制在一至两项。保留一项时无法再取消，选中两项时不能添加第三项。

<demo-block>
	<el-checkbox-group v-model="duties" :min="1" :max="2">
		<el-checkbox v-for="duty in ['签到', '讲解', '摄影']" :key="duty" :value="duty" border>
			{{ duty }}
		</el-checkbox>
	</el-checkbox-group>
	<span class="cp-hint">已选 {{ duties.join('、') }}</span>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
// 默认复选组保存勾选结果，全选框随选中数量切换。
const selected = ref(['report'])
// 选满两项后，剩余选项自动禁用。
const activities = ref(['volunteer'])

// 活动日与附件支持多选，订阅直接绑定业务状态文字。
const days = ref(['周六', '周日'])
const attachments = ref(['report'])
const subscription = ref('未订阅')

// 默认保留一项职责，便于验证最小勾选数量。
const duties = ref(['签到'])
</script>
