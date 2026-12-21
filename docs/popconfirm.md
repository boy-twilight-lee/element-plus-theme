# 气泡确认框 Popconfirm

在触发元素附近确认操作，适合简短的二次确认。

---

### 操作确认

根据操作内容设置确认问题和按钮文字。

<demo-block>
	<div class="cp-row">
		<el-popconfirm
			v-for="item in examples"
			:key="item.label"
			:title="item.title"
			:width="260"
			:confirm-button-text="item.action"
			cancel-button-type="default"
			cancel-button-text="取消"
			@confirm="confirm"
		>
			<template #reference>
				<el-button :type="item.buttonType" plain>{{
					item.label
				}}</el-button>
			</template>
		</el-popconfirm>
	</div>
</demo-block>

### 操作插槽

使用 `actions` 插槽自定义操作区，确认与取消会显示不同结果。

<demo-block>
	<el-popconfirm
		:width="260"
		title="将当前记录移入归档吗？"
		@confirm="archive = '已归档'"
		@cancel="archive = '已保留'"
	>
		<template #reference>
			<el-button type="primary" plain>归档记录</el-button>
		</template>
		<template #actions="{ confirm: accept, cancel }">
			<el-button text @click="cancel">保留</el-button>
			<el-button type="primary" @click="accept">移入归档</el-button>
		</template>
	</el-popconfirm>
	<span class="cp-hint">{{ archive }}</span>
</demo-block>

### 触发器插槽

点击链接后先确认，再重新发送邀请。

<demo-block>
	<el-popconfirm
		:width="230"
		title="是否重新发送邀请？"
		confirm-button-text="发送"
		cancel-button-text="取消"
		@confirm="sent++"
	>
		<template #reference>
			<el-link type="primary">重新邀请</el-link>
		</template>
	</el-popconfirm>
	<span class="cp-hint"> 已发送 {{ sent }} 次</span>
</demo-block>

### 无图标

使用 `hide-icon` 隐藏图标，确认后切换置顶状态。

<demo-block>
	<el-popconfirm
		:title="pinned ? '取消置顶此任务？' : '将此任务置顶？'"
		:width="210"
		hide-icon
		@confirm="pinned = !pinned"
	>
		<template #reference>
			<el-button>{{ pinned ? '取消置顶' : '置顶任务' }}</el-button>
		</template>
	</el-popconfirm>
</demo-block>

### 危险操作与自定义图标

使用 `icon`、`icon-color` 和 `confirm-button-type` 强调删除操作。确认只会移除本例中的模拟记录。

<demo-block>
	<div class="cp-row">
		<el-popconfirm
			v-if="hasDraft"
			:icon="IconWarning"
			:width="230"
			icon-color="#c0392b"
			title="确定删除这份草稿吗？"
			confirm-button-text="删除"
			confirm-button-type="danger"
			cancel-button-text="保留"
			@confirm="hasDraft = false"
		>
			<template #reference>
				<el-button type="danger" plain>删除草稿</el-button>
			</template>
		</el-popconfirm>
		<el-button v-else type="primary" link @click="hasDraft = true">恢复草稿</el-button>
		<span class="cp-hint">{{ hasDraft ? '有一份草稿' : '草稿已移除' }}</span>
	</div>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { WarningFilled as IconWarning } from '@element-plus/icons-vue'

// 用单行和多行文案预览不同的确认操作。
const examples = [
	{
		label: '发布成果',
		buttonType: 'success',
		title: '审核已通过，确认发布成果？',
		action: '发布'
	},
	{
		label: '覆盖草稿',
		buttonType: 'warning',
		title: '已有一份实践报告草稿。确认用当前内容覆盖原草稿吗？',
		action: '覆盖'
	},
	{
		label: '删除记录',
		buttonType: 'danger',
		title: '确认删除这条实践记录？删除后将无法恢复。',
		action: '删除'
	},
	{
		label: '撤回提交',
		buttonType: 'info',
		title: '确认撤回提交？',
		action: '撤回'
	}
] as const
// 确认后给出轻量反馈。
const confirm = () => {
	ElMessage.success('操作已确认')
}

// 记录每种确认操作的本地结果。
const archive = ref('')
const sent = ref(0)
const pinned = ref(false)

// 本地模拟删除与恢复，不影响其他示例。
const hasDraft = ref(true)
</script>
