<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">操作确认 · 自定义文案</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">操作插槽 · 自定义确认与取消</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">触发器插槽 · 文本链接</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">无图标 · 切换置顶状态</span>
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
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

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

// 记录每种确认操作的本地结果，重置示例时一并清除。
const archive = ref('')
const sent = ref(0)
const pinned = ref(false)
</script>
