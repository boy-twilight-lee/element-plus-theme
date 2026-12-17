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
		<el-form-item label="可搜索、清空和滚动">
			<el-select
				v-model="selectedProjects"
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
			<el-select :model-value="projects[0]" disabled>
				<el-option :label="projects[0]" :value="projects[0]" />
			</el-select>
		</el-form-item>
		<el-form-item label="禁用 · 多选有值">
			<el-select :model-value="defaultProjects" multiple disabled>
				<el-option
					v-for="option in defaultProjects"
					:key="option"
					:label="option"
					:value="option"
				/>
			</el-select>
		</el-form-item>
		<el-form-item label="禁用 · 占位提示">
			<el-select placeholder="请选择实践任务" disabled />
		</el-form-item>
		<el-form-item label="选中标签插槽 · 显示场地和位置">
			<el-select v-model="venue" placeholder="选择活动场地" clearable>
				<template #label="{ label, value }">
					{{ label }} · {{ value }}
				</template>
				<el-option
					v-for="place in venues"
					:key="place.location"
					:label="place.name"
					:value="place.location"
				/>
			</el-select>
		</el-form-item>
		<el-form-item label="可创建选项 · 输入自定义标签后按回车">
			<el-select
				v-model="tags"
				:reserve-keyword="false"
				placeholder="输入或选择标签"
				multiple
				filterable
				allow-create
				default-first-option
				clearable
			>
				<el-option
					v-for="tag in ['摄影', '讲解', '调研']"
					:key="tag"
					:value="tag"
				/>
			</el-select>
		</el-form-item>
		<el-form-item label="下拉面板插槽 · 最多报名两项">
			<el-select
				v-model="limited"
				:multiple-limit="2"
				placeholder="选择报名项目"
				multiple
				clearable
			>
				<template #header>当前可选 {{ projects.length }} 项</template>
				<el-option v-for="name in projects" :key="name" :value="name" />
				<template #footer>
					<el-button type="primary" link @click="limited = []"
						>清空已选（{{ limited.length }}/2）</el-button
					>
				</template>
			</el-select>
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

// 选中场地后通过标签插槽补充位置。
const venues = [
	{ name: '校史馆', location: '东区' },
	{ name: '图书馆', location: '北区' },
	{ name: '社区服务中心', location: '校外' }
]
const venue = ref(venues[0].location)
// 自定义标签与限额报名分别保存选择结果。
const tags = ref(['摄影'])
const limited = ref([projects[0]])
</script>
