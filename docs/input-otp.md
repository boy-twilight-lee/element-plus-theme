# 验证码输入 InputOtp

分栏输入验证码或邀请码，支持掩码、分组和字符校验。

---

### 描边风格

使用 `length` 设置验证码长度，输入一个字符后焦点自动前移。

<demo-block>
	<el-input-otp v-model="code" :length="6" />
</demo-block>

### 填充风格

设置 `type="filled"` 显示四位填充式输入框。

<demo-block>
	<el-input-otp v-model="filled" :length="4" type="filled" />
</demo-block>

### 下划线风格

设置 `type="underlined"` 仅显示底部横线。

<demo-block>
	<el-input-otp v-model="underlined" :length="4" type="underlined" />
</demo-block>

### 密码掩码

通过 `mask` 隐藏输入的字符。

<demo-block>
	<el-input-otp v-model="masked" :length="4" mask />
</demo-block>

### 禁用状态

禁用后可以查看预填值，无法编辑。

<demo-block>
	<el-input-otp :model-value="'2026'" :length="4" disabled />
</demo-block>

### 只允许输入数字

通过 `validator` 限制每一位只能输入数字。

<demo-block>
	<el-input-otp v-model="numeric" :length="4" :validator="isNumber" />
</demo-block>

### 分组显示

使用 `separator` 在第三位后插入分隔符。

<demo-block>
	<el-input-otp v-model="grouped" :length="6" :separator="separator" />
</demo-block>

### 字母与数字

邀请码仅接受大写英文字母和数字。

<demo-block>
	<el-input-otp
		v-model="invitation"
		:length="5"
		:validator="isInvitationChar"
		inputmode="text"
	/>
</demo-block>

### 完成反馈

输满四位后会显示完成提示，点击清空可以重新输入。

<demo-block>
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
</demo-block>

### 分隔符插槽

`separator` 插槽提供从零开始的 `index`。这里每两位插入一个分隔符，模型中只保存输入的六个字符。

<demo-block>
	<el-input-otp v-model="accessCode" :length="6">
		<template #separator="{ index }">
			<span v-if="index % 2 === 1" class="cp-hint">·</span>
		</template>
	</el-input-otp>
	<span class="cp-hint">通行码 {{ accessCode || '尚未填写' }}</span>
</demo-block>

### 只读回显

设置 `readonly` 可保留已有的四位编号并禁止修改。

<demo-block>
	<el-input-otp :length="4" model-value="2608" readonly />
</demo-block>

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

// 分组仅影响展示，通行码本身不带分隔符。
const accessCode = ref('561234')
</script>
