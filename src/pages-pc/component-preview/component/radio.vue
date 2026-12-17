<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">基础单选</span>
			<el-radio-group v-model="format">
				<el-radio value="individual">个人</el-radio>
				<el-radio value="team">小组</el-radio>
				<el-radio value="class">班级</el-radio>
			</el-radio-group>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">按钮样式</span>
			<el-radio-group v-model="format">
				<el-radio-button value="individual">个人</el-radio-button>
				<el-radio-button value="team">小组</el-radio-button>
				<el-radio-button value="class">班级</el-radio-button>
			</el-radio-group>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">带边框</span>
			<el-radio-group v-model="borderValue">
				<el-radio value="public" border>公开</el-radio>
				<el-radio value="private" border>仅组内</el-radio>
			</el-radio-group>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">禁用 · 选中和未选中</span>
			<el-radio-group model-value="individual" disabled>
				<el-radio value="individual">个人</el-radio>
				<el-radio value="team">小组</el-radio>
			</el-radio-group>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 基础单选、按钮样式、带边框与禁用状态。
const format = ref('individual')
const borderValue = ref('public')
</script>
