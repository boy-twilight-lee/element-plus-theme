<template>
	<el-form label-position="top">
		<el-form-item label="默认 · 选中、未选中和半选">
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
		</el-form-item>
		<el-form-item label="限制数量 · 最多选择两项">
			<el-checkbox-group v-model="activities" :max="2">
				<el-checkbox value="volunteer">志愿服务</el-checkbox>
				<el-checkbox value="survey">社会调查</el-checkbox>
				<el-checkbox value="visit">参观学习</el-checkbox>
			</el-checkbox-group>
		</el-form-item>
		<el-form-item label="禁用 · 选中、未选中和半选">
			<el-checkbox-group :model-value="['report']" disabled>
				<el-checkbox value="report">实践报告</el-checkbox>
				<el-checkbox value="photo">现场照片</el-checkbox>
			</el-checkbox-group>
			<el-checkbox :model-value="false" indeterminate disabled>
				部分选中
			</el-checkbox>
		</el-form-item>
		<el-form-item label="按钮组 · 多选活动日">
			<el-checkbox-group v-model="days">
				<el-checkbox-button
					v-for="day in ['周五', '周六', '周日']"
					:key="day"
					:value="day"
					>{{ day }}</el-checkbox-button
				>
			</el-checkbox-group>
		</el-form-item>
		<el-form-item label="默认插槽 · 附件与格式">
			<el-checkbox-group v-model="attachments">
				<el-checkbox value="report" border>
					<template #default>报告 <span class="cp-hint">PDF</span></template>
				</el-checkbox>
				<el-checkbox value="image" border>
					<template #default>照片 <span class="cp-hint">JPG</span></template>
				</el-checkbox>
			</el-checkbox-group>
		</el-form-item>
		<el-form-item label="自定义选中值 · 同步订阅状态">
			<div class="cp-row">
				<el-checkbox
					v-model="subscription"
					true-value="已订阅"
					false-value="未订阅"
					>接收提醒</el-checkbox
				>
				<span class="cp-hint">{{ subscription }}</span>
			</div>
		</el-form-item>
	</el-form>
</template>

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
</script>
