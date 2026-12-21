# 单选框 Radio

在一组互斥的选项中选择一项。

---

### 基础单选

同一组中的单选框共享一个选中值。

<demo-block>
	<el-radio-group v-model="format">
		<el-radio value="individual">个人</el-radio>
		<el-radio value="team">小组</el-radio>
		<el-radio value="class">班级</el-radio>
	</el-radio-group>
</demo-block>

### 按钮样式

使用 `el-radio-button` 将选项显示为一组按钮。

<demo-block>
	<el-radio-group v-model="format">
		<el-radio-button value="individual">个人</el-radio-button>
		<el-radio-button value="team">小组</el-radio-button>
		<el-radio-button value="class">班级</el-radio-button>
	</el-radio-group>
</demo-block>

### 带边框

设置 `border` 为每个选项添加边框。

<demo-block>
	<el-radio-group v-model="borderValue">
		<el-radio value="public" border>公开</el-radio>
		<el-radio value="private" border>仅组内</el-radio>
	</el-radio-group>
</demo-block>

### 禁用 · 选中和未选中

禁用后保留当前选项，无法切换。

<demo-block>
	<el-radio-group model-value="individual" disabled>
		<el-radio value="individual">个人</el-radio>
		<el-radio value="team">小组</el-radio>
	</el-radio-group>
</demo-block>

### 默认插槽

通过默认插槽同时展示参与方式和地点。

<demo-block>
	<el-radio-group v-model="delivery">
		<el-radio value="online">
			<template #default
				>线上 <span class="cp-hint">（视频会议）</span></template
			>
		</el-radio>
		<el-radio value="offline">
			<template #default
				>现场 <span class="cp-hint">（报告厅）</span></template
			>
		</el-radio>
	</el-radio-group>
</demo-block>

### 部分禁用

设置单项的 `disabled` 属性，禁止选择已满的场次。

<demo-block>
	<el-radio-group v-model="session">
		<el-radio-button value="上午">上午</el-radio-button>
		<el-radio-button value="下午">下午</el-radio-button>
		<el-radio-button value="晚间（已满）" disabled
			>晚间（已满）</el-radio-button
		>
	</el-radio-group>
</demo-block>

### 其他选项

选择其他选项后可输入补充说明。

<demo-block>
	<el-radio-group v-model="source">
		<el-radio value="公告">公告</el-radio>
		<el-radio value="推荐">推荐</el-radio>
		<el-radio value="其他">其他</el-radio>
	</el-radio-group>
	<el-input
		v-if="source === '其他'"
		v-model="detail"
		placeholder="填写消息来源"
		clearable
	/>
</demo-block>

### 选项映射与只读对照

`options` 可直接接收业务数据，通过 `props` 指定文字、值和禁用字段。下方的禁用单选组同步显示当前选择。

<demo-block>
	<el-radio-group
		v-model="level"
		:options="levels"
		:props="{ label: 'title', value: 'code', disabled: 'locked' }"
	/>
	<div>
		<el-radio-group v-model="level" disabled>
			<el-radio-button v-for="item in levels" :key="item.code" :value="item.code">
				{{ item.title }}
			</el-radio-button>
		</el-radio-group>
	</div>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
// 基础单选、按钮样式、带边框与禁用状态。
const format = ref('individual')
const borderValue = ref('public')

// 参与方式、场次和消息来源分别选择，切换来源时保留自填内容。
const delivery = ref('online')
const session = ref('上午')
const source = ref('其他')
const detail = ref('')

// 业务字段由单选组映射，已满的进阶班不可选。
const levels = [
	{ title: '体验班', code: 1, locked: false },
	{ title: '基础班', code: 2, locked: false },
	{ title: '进阶班', code: 3, locked: true }
]
const level = ref(1)
</script>
