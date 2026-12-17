<template>
	<el-form label-position="top">
		<el-form-item label="默认 · 悬停和聚焦">
			<el-input v-model="emptyInput" placeholder="请输入实践任务名称" />
		</el-form-item>
		<el-form-item label="已填写 · 悬停可清空">
			<el-input v-model="filledInput" clearable />
		</el-form-item>
		<el-form-item label="字数统计">
			<el-input v-model="countedInput" :maxlength="30" show-word-limit />
		</el-form-item>
		<el-form-item label="搜索 · 前置图标和清空">
			<el-input v-model="keyword" placeholder="搜索实践任务" clearable>
				<template #prefix>
					<el-icon>
						<icon-search />
					</el-icon>
				</template>
			</el-input>
		</el-form-item>
		<el-form-item label="密码显隐插槽 · 显示和隐藏">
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
		</el-form-item>
		<el-form-item label="禁用 · 有值">
			<el-input model-value="校史文化整理" disabled />
		</el-form-item>
		<el-form-item label="禁用 · 占位提示">
			<el-input placeholder="请输入实践任务名称" disabled />
		</el-form-item>
		<el-form-item label="复合输入 · 自定义前后缀">
			<el-input v-model="site" placeholder="输入子域名">
				<template #prepend>https://</template>
				<template #append>.example.com</template>
			</el-input>
		</el-form-item>
		<el-form-item
			:error="serial && !validSerial ? '请输入 6 位数字' : ''"
			label="即时校验 · 输入六位编号"
		>
			<el-input
				v-model="serial"
				:maxlength="6"
				placeholder="试试输入字母或数字"
				clearable
			/>
			<span v-if="validSerial" class="cp-hint">编号格式正确</span>
		</el-form-item>
		<el-form-item label="回车搜索 · 匹配任务名称">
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
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search as IconSearch } from '@element-plus/icons-vue'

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
</script>
