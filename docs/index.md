# 按钮 Button

按钮用于触发即时操作，例如提交表单、保存修改或切换状态。

---

### 基本用法

通过 `type` 设置按钮类型。默认按钮用于常规操作，`primary` 强调主要操作，`success`、`warning`、`danger` 和 `info` 分别表示不同状态。

<demo-block>
	<div class="cp-row">
		<el-button v-for="item in types" :key="item.label" :type="item.type">
			{{ item.label }}
		</el-button>
	</div>
</demo-block>

### 按钮形状

使用 `plain` 显示朴素按钮，使用 `round` 将两端设置为圆角。

<demo-block>
	<div class="cp-row">
		<el-button type="primary" plain>朴素按钮</el-button>
		<el-button type="primary" round>圆角按钮</el-button>
		<el-button plain>默认朴素</el-button>
	</div>
</demo-block>

### 加载与禁用

`loading` 显示加载图标，`disabled` 禁止点击。

<demo-block>
	<div class="cp-row">
		<el-button type="primary" loading>加载中</el-button>
		<el-button disabled>禁用状态</el-button>
		<el-button type="primary" disabled>暂不可用</el-button>
	</div>
</demo-block>

### 图标按钮

通过 `icon` 插槽在按钮文字前添加图标。

<demo-block>
	<div class="cp-row">
		<el-button type="primary" plain>
			<template #icon>
				<icon-plus />
			</template>
			新建任务
		</el-button>
		<el-button type="danger" plain>
			<template #icon>
				<icon-delete />
			</template>
			删除
		</el-button>
		<el-button type="primary">
			<template #icon>
				<icon-arrow-right />
			</template>
			发布
		</el-button>
	</div>
</demo-block>

### 文字和链接

使用 `text` 或 `link` 降低操作的视觉权重，文字按钮还可以通过 `bg` 添加背景。

<demo-block>
	<div class="cp-row">
		<el-button type="primary" text>查看详情</el-button>
		<el-button type="primary" text bg>编辑</el-button>
		<el-button type="primary" link>复制链接</el-button>
		<el-button type="danger" link>移除</el-button>
	</div>
</demo-block>

### 按钮组

使用 `el-button-group` 组合相关操作。翻到第一页或最后一页时，对应的按钮会被禁用。

<demo-block>
	<div class="cp-row">
		<el-button-group>
			<el-button :disabled="page === 1" @click="page--">上一页</el-button>
			<el-button :disabled="page === 5" @click="page++">下一页</el-button>
		</el-button-group>
		<span class="cp-hint">第 {{ page }} / 5 页</span>
	</div>
</demo-block>

### 自定义加载图标

点击左侧按钮切换同步状态。右侧按钮通过 `loading` 插槽替换默认加载图标。

<demo-block>
	<div class="cp-row">
		<el-button type="primary" @click="syncing = !syncing">{{
			syncing ? '停止同步' : '开始同步'
		}}</el-button>
		<el-button :loading="syncing" type="primary" plain>
			<template #loading>
				<el-icon class="is-loading">
					<icon-refresh />
				</el-icon>
			</template>
			{{ syncing ? '同步中' : '等待同步' }}
		</el-button>
	</div>
</demo-block>

### 圆形按钮

设置 `circle` 显示圆形图标按钮。下方的加减按钮可以调整剩余名额。

<demo-block>
	<div class="cp-row">
		<el-button type="primary" title="增加名额" circle @click="quota++">
			<template #icon>
				<icon-plus />
			</template>
		</el-button>
		<el-button
			:disabled="!quota"
			type="danger"
			title="减少名额"
			circle
			plain
			@click="quota--"
		>
			<template #icon>
				<icon-minus />
			</template>
		</el-button>
		<span class="cp-hint">剩余 {{ quota }} 个名额</span>
	</div>
</demo-block>

### 切换状态

点击按钮切换收藏状态，按钮的颜色和文字会同步更新。

<demo-block>
	<div class="cp-row">
		<el-button
			:type="saved ? 'success' : 'primary'"
			:plain="saved"
			@click="saved = !saved"
			>{{ saved ? '取消收藏' : '收藏任务' }}</el-button
		>
		<span class="cp-hint">{{ saved ? '已加入收藏' : '尚未收藏' }}</span>
	</div>
</demo-block>

### 自定义颜色与虚线

`color` 可为单个操作设置独立配色。`dashed` 使用虚线边框，`icon` 可以直接接收图标组件。

<demo-block>
	<div class="cp-row">
		<el-button color="#6d49ba">导出报告</el-button>
		<el-button color="#6d49ba" plain>保存副本</el-button>
		<el-button :icon="IconPlus" type="primary" dashed>添加成员</el-button>
	</div>
</demo-block>

### 提交表单

`native-type="submit"` 让按钮触发表单提交。输入活动名称后，点击按钮或按回车均可更新下方的预览。

<demo-block>
	<form class="cp-row" @submit.prevent="submitted = activity.trim()">
		<el-input v-model="activity" placeholder="输入活动名称" clearable />
		<el-button :disabled="!activity.trim()" type="primary" native-type="submit">
			提交
		</el-button>
		<span class="cp-hint">{{ submitted || '尚未提交' }}</span>
	</form>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
import {
	Plus as IconPlus,
	Refresh as IconRefresh,
	Minus as IconMinus,
	Delete as IconDelete,
	ArrowRight as IconArrowRight
} from '@element-plus/icons-vue'

// 从中间页开始，可向两侧翻页观察边界状态。
const page = ref(3)
// 六种语义配色，配合形态、状态与图标组合展示。
const types = [
	{ label: '默认', type: 'default' },
	{ label: '主要', type: 'primary' },
	{ label: '成功', type: 'success' },
	{ label: '警告', type: 'warning' },
	{ label: '危险', type: 'danger' },
	{ label: '信息', type: 'info' }
] as const

// 切换同步状态时显示自定义加载图标。
const syncing = ref(true)
// 名额和收藏分别展示按钮的边界与状态切换。
const quota = ref(2)
const saved = ref(false)

// 将输入草稿和最近一次提交的活动名称分开保存。
const activity = ref('社区文化访谈')
const submitted = ref('')
</script>
