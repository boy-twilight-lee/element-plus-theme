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
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 两种尺寸与内容结构的对话框。
const visible = ref(false)
const infoVisible = ref(false)
</script>

<style lang="less" scoped>
.cp-dialog-text {
	margin: 0;
	font-size: 13px;
	line-height: 1.7;
	color: var(--el-text-color-regular);
}
</style>
