# 标签页 Tabs

在同一区域内切换相关的内容面板。

---

### 默认风格

切换标签时，当前面板会显示对应的任务列表。

<demo-block>
	<el-tabs v-model="activeTab">
		<el-tab-pane label="全部任务" name="all"
			>全部任务的实践内容列表。</el-tab-pane
		>
		<el-tab-pane label="进行中" name="active"
			>正在进行中的实践任务。</el-tab-pane
		>
		<el-tab-pane label="已归档" name="archived"
			>已结束并归档的任务。</el-tab-pane
		>
	</el-tabs>
</demo-block>

### 标签插槽

在 `label` 插槽中组合状态图标和待办数量。

<demo-block>
	<el-tabs v-model="inbox">
		<el-tab-pane name="pending">
			<template #label>
				<span class="cp-icon-label">
					<el-icon>
						<icon-clock />
					</el-icon>
					<span>待审核（3）</span>
				</span> </template
			>有 3 份报告等待审核。</el-tab-pane
		>
		<el-tab-pane name="done">
			<template #label>
				<span class="cp-icon-label">
					<el-icon>
						<icon-check />
					</el-icon>
					<span>已完成</span>
				</span> </template
			>本周已审核 8 份报告。</el-tab-pane
		>
	</el-tabs>
</demo-block>

### 卡片标签

关闭当前资料后回到任务概览，点击下方按钮可恢复已关闭的标签。

<demo-block>
	<el-tabs v-model="openTab" type="card" @tab-remove="removeTab">
		<el-tab-pane label="任务概览" name="overview"
			>当前打开 {{ documents.length }} 份资料。</el-tab-pane
		>
		<el-tab-pane
			v-for="doc in documents"
			:key="doc"
			:name="doc"
			:label="doc"
			closable
			>{{ doc }}的内容预览</el-tab-pane
		>
	</el-tabs>
	<el-button
		:disabled="documents.length === allDocs.length"
		type="primary"
		link
		@click="documents = [...allDocs]"
		>恢复已关闭标签</el-button
	>
</demo-block>

### 纵向标签

设置 `tab-position="left"` 将标签放在左侧，禁用的面板无法打开。

<demo-block>
	<el-tabs tab-position="left">
		<el-tab-pane label="基本信息">社区服务中心 · 周六上午</el-tab-pane>
		<el-tab-pane label="参与人员">签到人员共 12 人</el-tab-pane>
		<el-tab-pane label="结项记录" disabled>任务尚未结项</el-tab-pane>
	</el-tabs>
</demo-block>

### 动态新增与关闭

通过 `add-icon` 插槽定制新增按钮。点击加号新建草稿，各个标签独立保存编辑内容；关闭当前草稿时回到概览。

<demo-block>
	<el-tabs
		v-model="activeDraft"
		type="card"
		addable
		@tab-add="addDraft"
		@tab-remove="closeDraft"
	>
		<template #add-icon>
			<el-icon><icon-plus /></el-icon>
		</template>
		<el-tab-pane name="home" label="概览">草稿共 {{ drafts.length }} 份</el-tab-pane>
		<el-tab-pane
			v-for="item in drafts"
			:key="item.id"
			:name="item.id"
			:label="item.title"
			closable
			lazy
		>
			<el-input v-model="item.text" placeholder="输入草稿内容，再切换标签" />
		</el-tab-pane>
	</el-tabs>
</demo-block>

### 切换前校验

`before-leave` 返回 `false` 时会停留在当前面板。填写任务名称后即可切换到预览，`stretch` 让两个标签等分可用空间。

<demo-block>
	<el-tabs v-model="step" :before-leave="checkStep" stretch>
		<el-tab-pane name="edit" label="编辑">
			<el-input v-model="taskTitle" placeholder="请先填写任务名称" clearable />
			<span v-if="missingTitle && !taskTitle.trim()" class="cp-hint">请先填写任务名称</span>
		</el-tab-pane>
		<el-tab-pane name="preview" label="预览">{{ taskTitle }}</el-tab-pane>
	</el-tabs>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
import {
	Clock as IconClock,
	Check as IconCheck,
	Plus as IconPlus
} from '@element-plus/icons-vue'
// 初次打开时选中“全部任务”。
const activeTab = ref('all')

// 消息分类与可关闭的资料页独立维护。
const inbox = ref('pending')
const allDocs = ['活动方案', '签到表', '实践报告']
const documents = ref([...allDocs])
const openTab = ref(allDocs[0])
// 关闭当前资料时回到常驻的概览页。
const removeTab = (name: string | number) => {
	documents.value = documents.value.filter((doc) => doc !== name)
	if (openTab.value === name) openTab.value = 'overview'
}

// 用递增编号区分可编辑的草稿，关闭后不复用编号。
const activeDraft = ref('home')
const drafts = ref<{
	id: string
	title: string
	text: string
}[]>([])
let sequence = 0
// 新建时自动切换到新的编辑面板。
const addDraft = () => {
	const id = String(++sequence)
	drafts.value.push({ id, title: '草稿 ' + id, text: '' })
	activeDraft.value = id
}
// 移除指定草稿，保留其他草稿的编辑内容。
const closeDraft = (id: string | number) => {
	drafts.value = drafts.value.filter((item) => item.id !== id)
	if (activeDraft.value === id) activeDraft.value = 'home'
}

// 任务名称不能为空，首次进入编辑页时不显示校验提示。
const step = ref('edit')
const taskTitle = ref('')
const missingTitle = ref(false)
// 只在进入预览时校验，返回编辑页不受限制。
const checkStep = (next: string | number) => {
	missingTitle.value = next === 'preview' && !taskTitle.value.trim()
	return !missingTitle.value
}
</script>
