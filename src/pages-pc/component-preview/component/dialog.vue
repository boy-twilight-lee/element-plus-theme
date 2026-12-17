<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">带底部操作 · 提交确认</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">简洁信息 · 无底部操作</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">标题插槽 · 图标与状态标签</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">表单与底部插槽 · 编辑任务名称</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">可拖动 · 按住标题栏移动</span>
			<el-button @click="dragOpen = true">打开可拖动对话框</el-button>
			<el-dialog
				v-model="dragOpen"
				title="移动对话框"
				width="min(92%, 420px)"
				draggable
				append-to-body
				>按住标题栏拖动，松开后对话框停留在当前位置。</el-dialog
			>
		</div>
	</div>
</template>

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
</script>

<style lang="less" scoped>
.cp-dialog-text {
	margin: 0;
	font-size: 13px;
	line-height: 1.7;
	color: var(--el-text-color-regular);
}
</style>
