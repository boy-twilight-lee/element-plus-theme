<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">描边风格 · 6 位验证码</span>
			<el-input-otp v-model="code" :length="6" />
		</div>
		<div class="cp-cell">
			<span class="cp-caption">填充风格 · 4 位</span>
			<el-input-otp v-model="filled" :length="4" type="filled" />
		</div>
		<div class="cp-cell">
			<span class="cp-caption">下划线风格 · 4 位</span>
			<el-input-otp v-model="underlined" :length="4" type="underlined" />
		</div>
		<div class="cp-cell">
			<span class="cp-caption">密码掩码</span>
			<el-input-otp v-model="masked" :length="4" mask />
		</div>
		<div class="cp-cell">
			<span class="cp-caption">禁用状态</span>
			<el-input-otp :model-value="'2026'" :length="4" disabled />
		</div>
		<div class="cp-cell">
			<span class="cp-caption">只允许输入数字</span>
			<el-input-otp v-model="numeric" :length="4" :validator="isNumber" />
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElInputOtp } from 'element-plus'
// 三种风格、掩码、禁用与自定义校验。
const code = ref('')
const filled = ref('')
const underlined = ref('')
const masked = ref('')
const numeric = ref('')
const isNumber = (char: string) => /^\d$/.test(char)
</script>
