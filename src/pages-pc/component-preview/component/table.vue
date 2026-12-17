<template>
	<el-form label-position="top">
		<el-form-item label="默认 · 表头、分隔线和行悬停">
			<el-table :data="rows">
				<el-table-column prop="name" label="实践任务" min-width="120" />
				<el-table-column prop="status" label="状态" min-width="84" />
				<el-table-column prop="points" label="积分" min-width="60" sortable />
			</el-table>
		</el-form-item>
		<el-form-item label="边框 · 固定表头、排序和当前行">
			<el-table
				:data="rows"
				:height="186"
				:current-row-key="rows[0].name"
				row-key="name"
				border
				highlight-current-row
			>
				<el-table-column prop="name" label="实践任务" min-width="120" />
				<el-table-column prop="status" label="状态" min-width="84" />
				<el-table-column prop="points" label="积分" min-width="60" sortable />
			</el-table>
		</el-form-item>
		<el-form-item :label="`多选 · 已选 ${selectedCount} 项`">
			<el-table :data="rows" @selection-change="onSelectionChange">
				<el-table-column type="selection" width="48" />
				<el-table-column prop="name" label="实践任务" min-width="120" />
				<el-table-column prop="status" label="状态" min-width="84" />
				<el-table-column prop="points" label="积分" min-width="60" />
			</el-table>
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 用多行真实长度的示例文本对照表头、分隔线和行悬停背景。
const rows = [
	{ name: '社区志愿服务', status: '进行中', points: 12 },
	{ name: '乡村教育调研', status: '待开始', points: 8 },
	{ name: '校史文化整理', status: '已结束', points: 16 }
]
// 预览单行勾选和表头全选对已选数量的影响。
const selectedCount = ref(0)
// 同步表格当前选择数量，取消勾选时一并更新。
const onSelectionChange = (selection: typeof rows) => {
	selectedCount.value = selection.length
}
</script>
