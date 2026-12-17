<template>
	<div class="prev-row">
		<el-button
			v-for="item in messages"
			:key="item.type"
			:type="item.buttonType"
			size="large"
			@click="showMessage(item.type, item.message)"
		>
			{{ item.label }}
		</el-button>
	</div>
</template>

<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { ElMessage, MessageType, ButtonProps } from 'element-plus'

// 预览四种常用消息的图标和语义颜色。
const messages: {
	type: MessageType
	buttonType: ButtonProps['type']
	label: string
	message: string
}[] = [
	{
		type: 'success',
		buttonType: 'success',
		label: '成功提示',
		message: '实践报告已提交。'
	},
	{
		type: 'warning',
		buttonType: 'warning',
		label: '警告提示',
		message: '请补充实践报告附件。'
	},
	{
		type: 'error',
		buttonType: 'danger',
		label: '错误提示',
		message: '提交失败，请稍后重试。'
	},
	{
		type: 'info',
		buttonType: 'info',
		label: '信息提示',
		message: '实践报告仍在审核中。'
	}
]
// 仅保存本预览打开的消息，重复触发时可以替换上一条。
let previewMessage: ReturnType<typeof ElMessage> | undefined
// 按所选类型展示消息，保留关闭按钮供检查交互状态。
const showMessage = (type: MessageType, message: string) => {
	previewMessage?.close()
	previewMessage = ElMessage({
		type,
		message,
		showClose: true
	})
}
// 离开页面时关闭本预览触发的消息。
onBeforeUnmount(() => previewMessage?.close())
</script>
