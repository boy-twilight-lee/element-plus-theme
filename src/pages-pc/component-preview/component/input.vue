<template>
	<el-form label-position="top">
		<el-form-item label="默认 · 悬停和聚焦">
			<el-input v-model="emptyInput" placeholder="请输入实践任务名称" />
		</el-form-item>
		<el-form-item label="大号 · 已填写 · 悬停可清空">
			<el-input v-model="filledInput" size="large" clearable />
		</el-form-item>
		<el-form-item label="字数统计">
			<el-input v-model="countedInput" :maxlength="30" show-word-limit />
		</el-form-item>
		<el-form-item label="搜索 · 前置图标和清空">
			<el-input v-model="keyword" placeholder="搜索实践任务" clearable>
				<template #prefix
					><el-icon><icon-search /></el-icon
				></template>
			</el-input>
		</el-form-item>
		<el-form-item label="密码 · 显示和隐藏">
			<el-input
				v-model="password"
				type="password"
				placeholder="请输入密码"
				show-password
			/>
		</el-form-item>
		<el-form-item label="禁用 · 有值">
			<el-input model-value="校史文化整理" size="large" disabled />
		</el-form-item>
		<el-form-item label="禁用 · 占位提示">
			<el-input placeholder="请输入实践任务名称" size="large" disabled />
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Search as IconSearch } from '@element-plus/icons-vue'

// 独立展示空输入框的聚焦和已有内容的清空操作。
const emptyInput = ref('')
const filledInput = ref('社区志愿服务')
// 预填项目名称，直接显示字数并支持编辑验证。
const countedInput = ref('红色寻访·初心之路')
// 搜索和密码单独绑定，便于分别操作清空与显隐。
const keyword = ref('')
const password = ref('example123')
</script>
