<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">常用消息 · 可手动关闭</span>
			<div class="prev-row">
				<el-button
					v-for="item in messages"
					:key="item.type"
					:type="item.buttonType"
					@click="showMessage(item.type, item.message)"
				>
					{{ item.label }}
				</el-button>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">重复合并 · 连续点击查看次数</span>
			<el-button @click="showGrouped">重复提醒</el-button>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">自定义内容 · 强调提交数量</span>
			<el-button type="primary" plain @click="showSummary"
				>显示提交结果</el-button
			>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">底部常驻 · 手动关闭</span>
			<div class="cp-row">
				<el-button
					@click="
						showMessage('warning', '请检查尚未保存的内容。', {
							placement: 'bottom',
							duration: 0
						})
					"
					>底部提示</el-button
				>
				<el-button type="primary" link @click="previewMessage?.close()"
					>关闭提示</el-button
				>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { h, onBeforeUnmount } from 'vue'
import {
	ElMessage,
	MessageType,
	ButtonProps,
	MessageOptions
} from 'element-plus'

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
const showMessage = (
	type: MessageType,
	message: MessageOptions['message'],
	options: MessageOptions = {}
) => {
	grouped?.close()
	previewMessage?.close()
	previewMessage = ElMessage({
		type,
		message,
		showClose: true,
		...options
	})
}

// 相同文案交给组件合并，离开预览时一并关闭。
let grouped: ReturnType<typeof ElMessage> | undefined
// 保留上一条同文案消息，使连续点击能叠加次数。
const showGrouped = () => {
	previewMessage?.close()
	grouped = ElMessage({
		message: '同一任务请勿重复提交。',
		grouping: true,
		type: 'warning',
		showClose: true
	})
}
// 用自定义节点突出成功数量。
const showSummary = () => {
	showMessage('success', h('span', ['已提交 ', h('strong', '3'), ' 份材料。']))
}
// 离开页面时关闭本预览触发的消息。
onBeforeUnmount(() => {
	previewMessage?.close()
	grouped?.close()
})
</script>
