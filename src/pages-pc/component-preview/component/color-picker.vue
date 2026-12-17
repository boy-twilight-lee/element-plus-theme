<template>
	<el-form label-position="top">
		<el-form-item label="基础选色">
			<div class="cp-row">
				<el-color-picker v-model="color" />
				<span class="cp-hint">{{ color || '未选择' }}</span>
			</div>
		</el-form-item>
		<el-form-item label="透明度和预设色">
			<div class="cp-row">
				<el-color-picker v-model="overlay" :predefine="predefine" show-alpha />
				<span class="cp-hint">{{ overlay || '未选择' }}</span>
			</div>
		</el-form-item>
		<el-form-item label="禁用">
			<el-color-picker :model-value="predefine[0]" disabled />
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 预设色取主题常用色值。
const predefine = ['#a61b2b', '#d08a1e', '#4a9e5c', '#557ca7', '#8c7a72']
// 分别演示十六进制色值与带透明度的颜色。
const color = ref(predefine[0])
const overlay = ref('rgba(85, 124, 167, 0.65)')
</script>
