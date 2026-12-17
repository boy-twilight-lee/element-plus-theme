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
		<div class="cp-cell">
			<span class="cp-caption">分组显示 · 三位一组</span>
			<el-input-otp v-model="grouped" :length="6" :separator="separator" />
		</div>
		<div class="cp-cell">
			<span class="cp-caption">字母与数字 · 仅接受大写字母和数字</span>
			<el-input-otp
				v-model="invitation"
				:length="5"
				:validator="isInvitationChar"
				inputmode="text"
			/>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">完成反馈 · 输满四位后可重新输入</span>
			<div class="cp-row">
				<el-input-otp
					v-model="pin"
					:length="4"
					:validator="isNumber"
					inputmode="numeric"
				/>
				<span class="cp-hint">{{
					pin.length === 4 ? '已填满' : '还差 ' + (4 - pin.length) + ' 位'
				}}</span>
				<el-button type="primary" link @click="pin = ''">清空</el-button>
			</div>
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

// 分组码、邀请码和数字码独立输入。
const grouped = ref('123')
const invitation = ref('A7')
const pin = ref('')
// 在第三个输入位后插入分隔符。
const separator = (index: number) => (index === 2 ? '–' : '')
// 邀请码仅接受大写英文字母和数字。
const isInvitationChar = (char: string) => /^[A-Z0-9]$/.test(char)
</script>
