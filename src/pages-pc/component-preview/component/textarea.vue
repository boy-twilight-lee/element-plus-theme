<template>
	<el-form label-position="top">
		<el-form-item label="默认 · 悬停和聚焦">
			<el-input
				v-model="emptyText"
				:rows="2"
				type="textarea"
				resize="none"
				placeholder="请输入实践内容"
			/>
		</el-form-item>
		<el-form-item label="已填写 · 清空和内置字数">
			<el-input
				v-model="filledText"
				:rows="2"
				:maxlength="100"
				type="textarea"
				resize="none"
				clearable
				show-word-limit
			/>
		</el-form-item>
		<el-form-item label="禁用 · 有值">
			<el-input
				:rows="2"
				model-value="记录志愿服务过程。"
				type="textarea"
				resize="none"
				disabled
			/>
		</el-form-item>
		<el-form-item label="禁用 · 占位提示">
			<el-input
				:rows="2"
				type="textarea"
				resize="none"
				placeholder="请输入实践内容"
				disabled
			/>
		</el-form-item>
		<el-form-item label="多行内容 · 实时统计有效行数">
			<el-input
				v-model="notes"
				type="textarea"
				resize="none"
				placeholder="每行填写一条记录"
			/>
			<span class="cp-hint">共 {{ lineCount }} 条记录</span>
		</el-form-item>
		<el-form-item label="只读 · 可选中复制">
			<el-input
				:rows="2"
				model-value="集合时间为周六上午 9 点，请提前 10 分钟签到。"
				type="textarea"
				readonly
			/>
		</el-form-item>
		<el-form-item label="快捷操作 · 插入总结模板">
			<el-input
				v-model="summary"
				type="textarea"
				resize="none"
				placeholder="输入总结或插入模板"
			/>
			<el-button
				type="primary"
				link
				@click="summary += '活动内容：\n个人收获：\n改进建议：\n'"
				>插入总结模板</el-button
			>
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
// 保留独立文本以对照占位、清空与字数计数。
const emptyText = ref('')
const filledText = ref('本周前往社区开展志愿服务并记录活动过程。')

// 记录与总结分别编辑，空行不计入记录数。
const notes = ref('第一天：确认路线。\n第二天：走访社区。')
const lineCount = computed(
	() => notes.value.split('\n').filter((line) => line.trim()).length
)
const summary = ref('')
</script>
