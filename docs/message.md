# 消息提示 Message

在页面中短暂显示操作结果，无需中断当前任务。

---

### 常用消息

点击按钮查看不同类型的提示，点击关闭图标可提前关闭。

<demo-block>
	<div class="cp-row">
		<el-button
			v-for="item in messages"
			:key="item.type"
			:type="item.buttonType"
			@click="showMessage(item.type, item.message)"
		>
			{{ item.label }}
		</el-button>
	</div>
</demo-block>

### 重复合并

连续点击同一个按钮，相同消息会合并并显示次数。

<demo-block>
	<el-button @click="showGrouped">重复提醒</el-button>
</demo-block>

### 自定义内容

使用自定义节点突出已提交的数量。

<demo-block>
	<el-button type="primary" plain @click="showSummary"
		>显示提交结果</el-button
	>
</demo-block>

### 底部常驻

将 `duration` 设为 0，消息会保留到手动关闭。

<demo-block>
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
</demo-block>

### 朴素提示与关闭回调

`plain` 使用浅色样式，`offset` 避开顶部导航。提示自动消失或手动关闭时，`onClose` 都会更新计数。

<demo-block>
	<div class="cp-row">
		<el-button type="success" plain @click="showSaved">保存草稿</el-button>
		<span class="cp-hint">已关闭 {{ closeCount }} 条保存提示</span>
	</div>
</demo-block>

<script setup lang="ts">
import { h, onBeforeUnmount, ref } from 'vue'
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

// 每条保存提示结束时累计一次，包括被下一条消息替换的情况。
const closeCount = ref(0)
// 展示可手动关闭的浅色消息，并在关闭时记录次数。
const showSaved = () => {
	showMessage('success', '草稿已保存', {
		plain: true,
		offset: 80,
		duration: 2000,
		onClose: () => {
			closeCount.value++
		}
	})
}
</script>
