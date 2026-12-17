<template>
	<div class="cp-row">
		<el-popconfirm
			v-for="item in examples"
			:key="item.label"
			:title="item.title"
			:icon="item.icon"
			:width="260"
			:confirm-button-text="item.action"
			cancel-button-type="default"
			cancel-button-text="取消"
			@confirm="confirm"
		>
			<template #reference>
				<el-button :type="item.buttonType" plain>{{ item.label }}</el-button>
			</template>
		</el-popconfirm>
	</div>
</template>

<script setup lang="ts">
import { h } from 'vue'
import { ElMessage } from 'element-plus'

// 用单行和多行文案预览四种消息图标与确认操作。
const examples = [
	{
		label: '发布成果',
		buttonType: 'success',
		icon: () => h('i', { class: 'popconfirm-success' }),
		title: '审核已通过，确认发布成果？',
		action: '发布'
	},
	{
		label: '覆盖草稿',
		buttonType: 'warning',
		icon: () => h('i', { class: 'popconfirm-warning' }),
		title: '已有一份实践报告草稿。确认用当前内容覆盖原草稿吗？',
		action: '覆盖'
	},
	{
		label: '删除记录',
		buttonType: 'danger',
		icon: () => h('i', { class: 'popconfirm-error' }),
		title: '确认删除这条实践记录？删除后将无法恢复。',
		action: '删除'
	},
	{
		label: '撤回提交',
		buttonType: 'info',
		icon: () => h('i', { class: 'popconfirm-info' }),
		title: '确认撤回提交？',
		action: '撤回'
	}
] as const
// 确认后给出轻量反馈。
const confirm = () => {
	ElMessage.success('操作已确认')
}
</script>
