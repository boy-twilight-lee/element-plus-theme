# 输入框 Input

输入单行文本，支持清空、字数统计、密码显隐和自定义前后缀。

---

### 基本用法

点击输入框开始编辑，观察悬停和聚焦时的边框颜色。

<demo-block>
	<el-input v-model="emptyInput" placeholder="请输入实践任务名称" />
</demo-block>

### 已填写

设置 `clearable` 后，将指针移入已填写的输入框即可清空内容。

<demo-block>
	<el-input v-model="filledInput" clearable />
</demo-block>

### 字数统计

通过 `maxlength` 限制输入长度，配合 `show-word-limit` 显示字数。

<demo-block>
	<el-input v-model="countedInput" :maxlength="30" show-word-limit />
</demo-block>

### 搜索

使用 `prefix` 插槽添加搜索图标，输入后可一键清空。

<demo-block>
	<el-input v-model="keyword" placeholder="搜索实践任务" clearable>
		<template #prefix>
			<el-icon>
				<icon-search />
			</el-icon>
		</template>
	</el-input>
</demo-block>

### 密码显隐插槽

在 `password-icon` 插槽中根据密码可见状态切换图标。

<demo-block>
	<el-input
		v-model="password"
		type="password"
		placeholder="请输入密码"
		show-password
	>
		<template #password-icon="{ visible }">
			<i :class="visible ? 'password-visible' : 'password-hidden'" />
		</template>
	</el-input>
</demo-block>

### 禁用 · 有值

禁用后仍能查看已有内容。

<demo-block>
	<el-input model-value="校史文化整理" disabled />
</demo-block>

### 禁用 · 占位提示

没有内容时，禁用的输入框显示占位提示。

<demo-block>
	<el-input placeholder="请输入实践任务名称" disabled />
</demo-block>

### 复合输入

通过 `prepend` 和 `append` 插槽为域名添加固定前后缀。

<demo-block>
	<el-input v-model="site" placeholder="输入子域名">
		<template #prepend>https://</template>
		<template #append>.example.com</template>
	</el-input>
</demo-block>

### 即时校验

输入六位数字，格式不符时在输入框下方显示提示。

<demo-block>
	<el-form label-position="top">
		<el-form-item
			:error="serial && !validSerial ? '请输入 6 位数字' : ''"
			label="编号"
		>
			<el-input
				v-model="serial"
				:maxlength="6"
				placeholder="试试输入字母或数字"
				clearable
			/>
			<span v-if="validSerial" class="cp-hint">编号格式正确</span>
		</el-form-item>
	</el-form>
</demo-block>

### 回车搜索

输入任务名称后按回车或点击搜索按钮，查看匹配结果。

<demo-block>
	<el-input
		v-model="query"
		placeholder="输入“社区”后按回车"
		@keyup.enter="search"
	>
		<template #append>
			<el-button title="搜索任务" @click="search">
				<template #icon>
					<icon-search />
				</template>
			</el-button>
		</template>
	</el-input>
	<span class="cp-hint">{{ result }}</span>
</demo-block>

### 前后缀图标

`prefix-icon` 显示邮件图标，`suffix` 插槽在输入框右侧补充固定域名。模型中只保存用户名。

<demo-block>
	<el-input
		v-model="username"
		:prefix-icon="IconMail"
		placeholder="输入邮箱用户名"
		clearable
	>
		<template #suffix>
			<span class="cp-hint">@example.com</span>
		</template>
	</el-input>
</demo-block>

### 格式化金额

`formatter` 为显示值添加千位分隔符，`parser` 在写入模型前去掉非数字字符。这里仅接受整数金额。

<demo-block>
	<el-input
		v-model="budget"
		:formatter="formatBudget"
		:parser="parseBudget"
		inputmode="numeric"
		placeholder="请输入预算"
	>
		<template #prepend>¥</template>
	</el-input>
	<span class="cp-hint">实际保存的值为 {{ budget || '空' }}</span>
</demo-block>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Message as IconMail, Search as IconSearch } from '@element-plus/icons-vue'

// 独立展示空输入框的聚焦和已有内容的清空操作。
const emptyInput = ref('')
const filledInput = ref('社区志愿服务')
// 预填项目名称，直接显示字数并支持编辑验证。
const countedInput = ref('红色寻访·初心之路')
// 搜索和密码单独绑定，便于分别操作清空与显隐。
const keyword = ref('')
const password = ref('example123')

// 子域名和编号分别演示组合输入与数字校验。
const site = ref('campus')
const serial = ref('')
const validSerial = computed(() => /^\d{6}$/.test(serial.value))
// 只在提交搜索时更新匹配结果。
const query = ref('')
const result = ref('等待搜索')
// 按名称匹配本地示例，空查询显示全部。
const search = () => {
	const matches = ['社区志愿服务', '社区文化访谈', '校史文化整理'].filter(
		(name) => name.includes(query.value.trim())
	)
	result.value = matches.join('、') || '未找到相关任务'
}

// 固定域名由后缀插槽展示，输入框只编辑用户名。
const username = ref('campus')
// 预算模型始终保留未格式化的数字字符串。
const budget = ref('125000')
// 从右侧起每三位插入一个逗号。
const formatBudget = (value: string) => value.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
// 输入或粘贴带分隔符的金额时只保留数字。
const parseBudget = (value: string) => value.replace(/\D/g, '')
</script>
