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
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 默认复选组保存勾选结果，全选框随选中数量切换。
const selected = ref(['report'])
// 选满两项后，剩余选项自动禁用。
const activities = ref(['volunteer'])
</script>
