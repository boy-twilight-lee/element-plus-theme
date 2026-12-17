<template>
	<el-form label-position="top">
		<el-form-item label="默认 · 展开、悬停和选中">
			<el-select v-model="project" placeholder="请选择实践任务">
				<el-option
					v-for="option in projects"
					:key="option"
					:label="option"
					:value="option"
					:disabled="option === projects[2]"
				/>
			</el-select>
		</el-form-item>
		<el-form-item label="大号 · 可搜索、清空和滚动">
			<el-select
				v-model="selectedProjects"
				size="large"
				placeholder="请选择实践任务"
				multiple
				filterable
				clearable
			>
				<el-option
					v-for="option in projects"
					:key="option"
					:label="option"
					:value="option"
					:disabled="option === projects[2]"
				/>
			</el-select>
		</el-form-item>
		<el-form-item label="多选折叠 · 悬停查看其余选项">
			<el-select
				v-model="collapsed"
				placeholder="请选择实践任务"
				multiple
				collapse-tags
				collapse-tags-tooltip
				clearable
			>
				<el-option
					v-for="option in projects"
					:key="option"
					:label="option"
					:value="option"
				/>
			</el-select>
		</el-form-item>
		<el-form-item label="空列表 · 无数据图标和提示">
			<el-select v-model="emptyProject" placeholder="展开查看空态" clearable />
		</el-form-item>
		<el-form-item label="禁用 · 单选有值">
			<el-select :model-value="projects[0]" size="large" disabled>
				<el-option :label="projects[0]" :value="projects[0]" />
			</el-select>
		</el-form-item>
		<el-form-item label="禁用 · 多选有值">
			<el-select :model-value="defaultProjects" size="large" multiple disabled>
				<el-option
					v-for="option in defaultProjects"
					:key="option"
					:label="option"
					:value="option"
				/>
			</el-select>
		</el-form-item>
		<el-form-item label="禁用 · 占位提示">
			<el-select size="large" placeholder="请选择实践任务" disabled />
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 选项数量用于触发下拉滚动，长名称用于检查省略行为。
const projects = [
	'社区志愿服务',
	'乡村教育调研',
	'校史文化整理',
	'社区公共服务设施与无障碍环境建设专项调研',
	'环境保护宣传',
	'校园志愿讲解',
	'劳动实践记录',
	'社区文化访谈'
]
const project = ref('')
// 禁用多选固定展示前两项，可编辑示例使用副本以便对照。
const defaultProjects = projects.slice(0, 2)
const selectedProjects = ref([...defaultProjects])
// 无选项时直接展示下拉空态，不依赖远程请求。
const emptyProject = ref('')
// 预选三项，悬停折叠标签时查看完整列表。
const collapsed = ref(projects.slice(0, 3))
</script>
