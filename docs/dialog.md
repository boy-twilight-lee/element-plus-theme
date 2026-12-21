# 对话框 Dialog

在浮层中展示重要信息、确认操作或编辑表单。

---

### 带底部操作

通过 `footer` 插槽放置取消和确认按钮。

<demo-block>
	<el-button type="primary" @click="visible = true">
		打开提交对话框
	</el-button>
	<el-dialog
		v-model="visible"
		title="提交实践报告"
		width="520px"
		append-to-body
	>
		<p class="cp-dialog-text">
			确认实践内容与附件已填写完整，提交后可在实践记录中查看进度。
		</p>
		<template #footer>
			<el-button @click="visible = false">取消</el-button>
			<el-button type="primary" @click="visible = false">
				确认提交
			</el-button>
		</template>
	</el-dialog>
</demo-block>

### 简洁信息

仅展示说明文字，可点击右上角的关闭按钮退出。

<demo-block>
	<el-button @click="infoVisible = true">打开说明对话框</el-button>
	<el-dialog
		v-model="infoVisible"
		title="实践任务说明"
		width="420px"
		append-to-body
	>
		<p class="cp-dialog-text">
			实践任务需在截止时间前提交报告与现场照片，逾期将无法参与积分结算。
		</p>
	</el-dialog>
</demo-block>

### 标题插槽

通过 `header` 插槽在标题旁显示图标和审核状态。

<demo-block>
	<el-button @click="statusOpen = true">查看审核状态</el-button>
	<el-dialog v-model="statusOpen" width="min(92%, 480px)" append-to-body>
		<template #header>
			<div class="cp-row">
				<el-icon>
					<icon-clock />
				</el-icon>
				审核进度 <el-tag type="warning">待审核</el-tag>
			</div> </template
		>已提交实践报告，等待指导老师审核。</el-dialog
	>
</demo-block>

### 表单与底部插槽

打开对话框修改任务名称，点击保存才会更新原值。

<demo-block>
	<div class="cp-row">
		<el-button type="primary" plain @click="editName">修改名称</el-button>
		<span class="cp-hint">{{ name }}</span>
	</div>
	<el-dialog
		v-model="editing"
		title="修改任务名称"
		width="min(92%, 480px)"
		append-to-body
	>
		<el-input
			v-model="draft"
			:maxlength="30"
			placeholder="输入任务名称"
			clearable
			show-word-limit
		/>
		<template #footer>
			<el-button @click="editing = false">取消</el-button>
			<el-button :disabled="!draft.trim()" type="primary" @click="saveName"
				>保存</el-button
			>
		</template>
	</el-dialog>
</demo-block>

### 可拖动

设置 `draggable` 后，按住标题栏即可移动对话框。

<demo-block>
	<el-button @click="dragOpen = true">打开可拖动对话框</el-button>
	<el-dialog
		v-model="dragOpen"
		title="移动对话框"
		width="min(92%, 420px)"
		draggable
		append-to-body
		>按住标题栏拖动，松开后对话框停留在当前位置。</el-dialog
	>
</demo-block>

### 关闭前确认

输入备注后点击右上角、遮罩或按 Esc。`before-close` 会暂时阻止关闭，在对话框内确认是否放弃修改。底部的取消按钮也使用相同逻辑。

<demo-block>
	<el-button @click="noteOpen = true">编辑临时备注</el-button>
	<el-dialog
		v-model="noteOpen"
		:before-close="requestClose"
		title="临时备注"
		width="min(92%, 460px)"
		append-to-body
		align-center
	>
		<el-input v-model="note" type="textarea" placeholder="输入备注后尝试关闭" />
		<div v-if="confirmDiscard">关闭后会丢弃这段备注，确定要离开吗？</div>
		<template #footer>
			<template v-if="confirmDiscard">
				<el-button @click="confirmDiscard = false">继续编辑</el-button>
				<el-button type="danger" @click="discard">放弃修改</el-button>
			</template>
			<el-button v-else @click="requestClose">取消</el-button>
		</template>
	</el-dialog>
</demo-block>

### 仅通过操作按钮关闭

关闭 `show-close`、`close-on-click-modal` 和 `close-on-press-escape`，要求用户明确确认。`center` 将标题和底部操作居中。

<demo-block>
	<el-button type="primary" plain @click="noticeOpen = true">查看签到须知</el-button>
	<el-dialog
		v-model="noticeOpen"
		:show-close="false"
		:close-on-click-modal="false"
		:close-on-press-escape="false"
		title="签到须知"
		width="min(92%, 420px)"
		append-to-body
		center
	>
		签到时请出示活动通行码，并确认个人信息无误。
		<template #footer>
			<el-button type="primary" @click="noticeOpen = false">我已了解</el-button>
		</template>
	</el-dialog>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
import { Clock as IconClock } from '@element-plus/icons-vue'
// 确认与说明对话框分别打开。
const visible = ref(false)
const infoVisible = ref(false)

// 三个弹窗分别展示自定义标题、编辑表单与拖动交互。
const statusOpen = ref(false)
const editing = ref(false)
const dragOpen = ref(false)
// 草稿与已保存的任务名称分开，取消时不影响原值。
const name = ref('社区志愿服务')
const draft = ref('')
// 每次打开都从已保存的名称开始编辑。
const editName = () => {
	draft.value = name.value
	editing.value = true
}
// 保存去除首尾空格的名称并返回示例。
const saveName = () => {
	name.value = draft.value.trim()
	editing.value = false
}

// 临时备注只保留到用户确认放弃为止。
const noteOpen = ref(false)
const note = ref('')
const confirmDiscard = ref(false)
// 空备注直接关闭，有内容时切换到确认操作。
const requestClose = () => {
	if (note.value) {
		confirmDiscard.value = true
		return
	}
	noteOpen.value = false
}
// 放弃修改后清空输入和确认状态，以便再次打开。
const discard = () => {
	note.value = ''
	confirmDiscard.value = false
	noteOpen.value = false
}

// 须知对话框只允许通过底部确认按钮关闭。
const noticeOpen = ref(false)
</script>

<style lang="less" scoped>
.cp-dialog-text {
	margin: 0;
	font-size: 13px;
	line-height: 1.7;
	color: var(--el-text-color-regular);
}
</style>
