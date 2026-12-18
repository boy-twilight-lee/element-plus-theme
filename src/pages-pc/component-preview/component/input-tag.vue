<template>
	<el-form label-position="top">
		<el-form-item label="基础用法 · 按回车添加，按退格删除">
			<el-input-tag v-model="tags" placeholder="请输入活动标签" clearable />
		</el-form-item>
		<el-form-item label="批量输入 · 用中文或英文逗号分隔，最多 5 项">
			<el-input-tag
				v-model="skills"
				:delimiter="/[,，]/"
				:max="5"
				placeholder="例如：摄影，剪辑，文案"
				clearable
			/>
		</el-form-item>
		<el-form-item label="拖动排序 · 长标签省略，多行换行">
			<el-input-tag v-model="projects" placeholder="请输入实践任务" draggable />
		</el-form-item>
		<el-form-item label="标签折叠 · 悬停查看其余标签">
			<el-input-tag
				v-model="venues"
				:max-collapse-tags="2"
				placeholder="请输入活动场地"
				collapse-tags
				collapse-tags-tooltip
				clearable
			/>
		</el-form-item>
		<el-form-item label="主题色 · 描边标签">
			<el-input-tag
				v-model="topics"
				tag-type="primary"
				tag-effect="plain"
				placeholder="请输入活动主题"
			/>
		</el-form-item>
		<el-form-item label="禁用 · 已有标签">
			<el-input-tag :model-value="['摄影', '讲解']" disabled />
		</el-form-item>
		<el-form-item label="禁用 · 占位提示">
			<el-input-tag placeholder="请输入活动标签" disabled />
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 基础输入和批量输入独立编辑，清空后组件返回 undefined。
const tags = ref<string[] | undefined>(['摄影', '讲解'])
const skills = ref<string[]>()
// 预置多个任务，展示长名称省略和跨行拖动。
const projects = ref([
	'社区志愿服务',
	'乡村教育调研',
	'社区公共服务设施与无障碍环境建设专项调研',
	'校史文化整理',
	'环境保护宣传',
	'校园志愿讲解'
])
// 场地仅展示前两项，其余项可在浮层中删除。
const venues = ref<string[] | undefined>([
	'校史馆',
	'图书馆',
	'体育馆',
	'报告厅'
])
// 描边标签随预览主题切换主色。
const topics = ref(['文化传承', '生态保护'])
</script>
