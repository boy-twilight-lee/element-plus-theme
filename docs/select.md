# 选择器 Select

从下拉列表中选择一项或多项，选项较多时可通过搜索缩小范围。

---

### 基本用法

点击输入框展开列表，选择一项后显示对应名称。

<demo-block>
	<el-select v-model="project" placeholder="请选择实践任务">
		<el-option
			v-for="option in projects"
			:key="option"
			:label="option"
			:value="option"
			:disabled="option === projects[2]"
		/>
	</el-select>
</demo-block>

### 可搜索、清空和滚动

开启多选、搜索和清空功能，输入关键词缩小候选范围。

<demo-block>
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
</demo-block>

### 多选折叠

开启 `collapse-tags-tooltip`，悬停时可查看其余选项。

<demo-block>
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
</demo-block>

### 空列表

没有可选项时，下拉面板显示空状态。

<demo-block>
	<el-select v-model="emptyProject" placeholder="展开查看空态" clearable />
</demo-block>

### 禁用 · 单选有值

禁用后仍可查看单选结果。

<demo-block>
	<el-select :model-value="projects[0]" disabled>
		<el-option :label="projects[0]" :value="projects[0]" />
	</el-select>
</demo-block>

### 禁用 · 多选有值

禁用后无法移除已选标签。

<demo-block>
	<el-select :model-value="defaultProjects" multiple disabled>
		<el-option
			v-for="option in defaultProjects"
			:key="option"
			:label="option"
			:value="option"
		/>
	</el-select>
</demo-block>

### 禁用 · 占位提示

没有选中值时显示占位提示。

<demo-block>
	<el-select placeholder="请选择实践任务" disabled />
</demo-block>

### 选中标签插槽

通过 `label` 插槽同时显示场地名称和位置。

<demo-block>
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
</demo-block>

### 可创建选项

输入列表以外的标签后按回车即可创建。

<demo-block>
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
</demo-block>

### 下拉面板插槽

使用 `multiple-limit` 限制最多报名两项，并在底部显示清空按钮。

<demo-block>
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
</demo-block>

### 搜索前缀与空状态

`prefix` 标明筛选范围，`empty` 在没有匹配结果时提供下一步提示。试着输入“摄影”。

<demo-block>
	<el-select
		v-model="searchVenue"
		placeholder="输入场地名称"
		filterable
		clearable
	>
		<template #prefix>场地</template>
		<el-option
			v-for="place in venues"
			:key="place.name"
			:value="place.name"
		>
			{{ place.name }} · {{ place.location }}
		</el-option>
		<template #empty>
			<el-empty :image-size="48" description="未找到场地，请换个关键词" />
		</template>
	</el-select>
</demo-block>

### 自定义多选标签

在 `tag` 插槽中遍历 `data`，点击关闭按钮调用 `deleteTag`，下拉选项和已选结果会同步更新。

<demo-block>
	<el-select v-model="roles" placeholder="请选择职责" multiple clearable>
		<template #tag="{ data, deleteTag }">
			<el-tag
				v-for="item in data"
				:key="item.value"
				type="success"
				effect="plain"
				closable
				@close="deleteTag($event, item)"
			>
				{{ item.currentLabel }}
			</el-tag>
		</template>
		<el-option
			v-for="role in ['领队', '记录', '摄影', '联络']"
			:key="role"
			:value="role"
		/>
	</el-select>
</demo-block>

### 加载插槽与选项映射

用开关模拟请求状态。开启后展开选择器查看 `loading` 插槽，关闭后通过 `options` 和 `props` 将场地名称与位置映射为选项。

<demo-block>
	<el-switch v-model="fetching" active-text="模拟加载" />
	<el-select
		v-model="campus"
		:loading="fetching"
		:options="venues"
		:props="{ label: 'name', value: 'location' }"
		placeholder="选择校区场地"
		clearable
	>
		<template #loading>
			<el-skeleton :rows="2" animated />
		</template>
	</el-select>
	<span class="cp-hint">场地位置 {{ campus || '未选择' }}</span>
</demo-block>

### 分组选项与对象绑定

按校区分组。将对象作为选项值时，使用 `value-key` 指定唯一字段，选中后可以直接读取对象中的其他信息。

<demo-block>
	<el-select v-model="selectedVenue" value-key="name" placeholder="选择场地" clearable>
		<el-option-group
			v-for="group in venueGroups"
			:key="group.label"
			:label="group.label"
		>
			<el-option
				v-for="place in group.items"
				:key="place.name"
				:label="place.name"
				:value="place"
			/>
		</el-option-group>
	</el-select>
	<span v-if="selectedVenue" class="cp-hint">
		{{ selectedVenue.location }} · {{ selectedVenue.name }}
	</span>
</demo-block>

### 远程搜索

使用 `remote-method` 接收查询词，`debounce` 限制触发频率。本例用本地任务列表模拟接口返回，不发送网络请求。输入“社区”或“校”查看结果。

<demo-block>
	<el-select
		v-model="resultTask"
		:remote-method="searchTasks"
		:debounce="300"
		placeholder="输入任务关键词"
		no-data-text="未找到匹配任务"
		filterable
		remote
		remote-show-suffix
		clearable
	>
		<el-option v-for="task in results" :key="task" :value="task" />
	</el-select>
	<span class="cp-hint">上次查询 {{ searchTerm || '无' }}</span>
</demo-block>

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

// 搜索、职责多选和加载面板分别维护自己的选择。
const searchVenue = ref('')
const roles = ref(['领队', '摄影'])
const fetching = ref(true)
const campus = ref('')
// 通过场地对象演示分组和对象值回显。
const venueGroups = [
	{ label: '校内', items: venues.slice(0, 2) },
	{ label: '校外', items: venues.slice(2) }
]
const selectedVenue = ref<(typeof venues)[number] | undefined>(venues[0])

// 展示最近一次查询和该查询返回的候选任务。
const resultTask = ref('')
const searchTerm = ref('')
const results = ref<string[]>([])
// 用本地数据模拟远程查询，清空关键词时收起候选列表。
const searchTasks = (query: string) => {
	searchTerm.value = query.trim()
	results.value = searchTerm.value
		? projects.filter((name) => name.includes(searchTerm.value))
		: []
}
</script>
