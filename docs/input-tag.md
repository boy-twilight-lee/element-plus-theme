# 标签输入 InputTag

把输入的内容转换成标签，支持批量添加、删除和拖动排序。

---

### 基础用法 · 按回车添加，按退格删除

输入内容后按回车添加标签，输入框为空时按退格删除标签。

<demo-block>
	<el-input-tag v-model="tags" placeholder="请输入活动标签" clearable />
</demo-block>

### 批量输入

用中文或英文逗号分隔多个标签，最多添加 5 项。

<demo-block>
	<el-input-tag
		v-model="skills"
		:delimiter="/[,，]/"
		:max="5"
		placeholder="例如：摄影，剪辑，文案"
		clearable
	/>
</demo-block>

### 拖动排序

拖动标签调整顺序，空间不足时标签会自动换行。

<demo-block>
	<el-input-tag v-model="projects" placeholder="请输入实践任务" draggable />
</demo-block>

### 标签折叠

悬停在折叠数量上查看其余标签。

<demo-block>
	<el-input-tag
		v-model="venues"
		:max-collapse-tags="2"
		placeholder="请输入活动场地"
		collapse-tags
		collapse-tags-tooltip
		clearable
	/>
</demo-block>

### 主题色

使用描边效果突出当前主题色。

<demo-block>
	<el-input-tag
		v-model="topics"
		tag-type="primary"
		tag-effect="plain"
		placeholder="请输入活动主题"
	/>
</demo-block>

### 禁用 · 已有标签

禁用后不能添加或移除标签。

<demo-block>
	<el-input-tag :model-value="['摄影', '讲解']" disabled />
</demo-block>

### 禁用 · 占位提示

未选择标签时显示占位提示。

<demo-block>
	<el-input-tag placeholder="请输入活动标签" disabled />
</demo-block>

### 标签内容与前后缀

`tag` 插槽提供标签值和下标。拖动标签可以更新序号，`prefix` 和 `suffix` 分别显示字段名与已用名额。

<demo-block>
	<el-input-tag
		v-model="members"
		:max="4"
		placeholder="添加成员"
		draggable
		clearable
	>
		<template #prefix>成员</template>
		<template #tag="{ value, index }">{{ index + 1 }}. {{ value }}</template>
		<template #suffix>
			<span class="cp-hint">{{ members?.length || 0 }}/4</span>
		</template>
	</el-input-tag>
</demo-block>

### 失焦保存

设置 `save-on-blur` 后，输入关键词再点击框外也会生成标签。`maxlength` 限制单个关键词的长度。

<demo-block>
	<el-input-tag
		v-model="keywords"
		:maxlength="8"
		placeholder="输入后点击框外"
		save-on-blur
	/>
</demo-block>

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

// 成员列表允许清空，输入关键词时在失焦后提交。
const members = ref<string[] | undefined>(['林晓', '陈宁'])
const keywords = ref(['志愿服务'])
</script>
