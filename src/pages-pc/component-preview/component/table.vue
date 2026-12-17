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
		<el-form-item label="表头与单元格插槽 · 状态标签">
			<el-table :data="rows" stripe>
				<el-table-column type="index" label="序号" width="76" />
				<el-table-column prop="name" label="实践任务" min-width="160" />
				<el-table-column min-width="130">
					<template #header>
						<span class="cp-icon-label">
							<el-icon>
								<icon-clock />
							</el-icon>
							<span>进度</span>
						</span>
					</template>
					<template #default="{ row }">
						<el-tag :type="row.status === '已结束' ? 'success' : 'primary'">{{
							row.status
						}}</el-tag>
					</template>
				</el-table-column>
			</el-table>
		</el-form-item>
		<el-form-item label="展开行插槽 · 查看任务详情">
			<el-table :data="rows" :expand-row-keys="expandedRows" row-key="name">
				<el-table-column type="expand">
					<template #default="{ row }">
						<span
							>「{{ row.name }}」当前{{ row.status }}，完成后可获
							{{ row.points }} 积分。</span
						>
					</template>
				</el-table-column>
				<el-table-column prop="name" label="实践任务" />
				<el-table-column prop="points" label="积分" />
			</el-table>
		</el-form-item>
		<el-form-item label="筛选与空状态插槽 · 清空搜索">
			<el-input
				v-model="keyword"
				placeholder="按任务名称筛选，试试输入“摄影”"
				clearable
			/>
			<el-table :data="filteredRows">
				<el-table-column prop="name" label="任务名称" />
				<el-table-column prop="points" label="积分" />
				<template #empty
					>没有匹配的任务
					<el-button type="primary" link @click="keyword = ''"
						>清空筛选</el-button
					>
				</template>
			</el-table>
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Clock as IconClock } from '@element-plus/icons-vue'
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

// 首行默认展开，筛选条件只影响下方表格。
const expandedRows = [rows[0].name]
const keyword = ref('')
const filteredRows = computed(() =>
	rows.filter((row) => row.name.includes(keyword.value.trim()))
)
</script>
