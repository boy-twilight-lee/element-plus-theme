# 表格 Table

按行和列展示结构化数据，支持排序、勾选、筛选和展开详情。

---

### 基本用法

每列通过 `prop` 读取对应字段，点击积分列的表头可以排序。

<demo-block>
	<el-table :data="rows">
		<el-table-column prop="name" label="实践任务" min-width="120" />
		<el-table-column prop="status" label="状态" min-width="84" />
		<el-table-column prop="points" label="积分" min-width="60" sortable />
	</el-table>
</demo-block>

### 边框

设置表格高度后，滚动时表头会保持固定。点击一行即可高亮当前任务。

<demo-block>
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
</demo-block>

### 多选

勾选左侧复选框，表格上方会显示已选行数。

<demo-block>
	<span class="cp-hint">已选 {{ selectedCount }} 项</span>
	<el-table :data="rows" @selection-change="onSelectionChange">
		<el-table-column type="selection" width="48" />
		<el-table-column prop="name" label="实践任务" min-width="120" />
		<el-table-column prop="status" label="状态" min-width="84" />
		<el-table-column prop="points" label="积分" min-width="60" />
	</el-table>
</demo-block>

### 表头与单元格插槽

通过插槽在表头添加图标，在单元格中用标签展示状态。

<demo-block>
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
</demo-block>

### 展开行插槽

点击行首箭头展开任务详情。

<demo-block>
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
</demo-block>

### 筛选与空状态插槽

输入关键词筛选任务，没有匹配结果时可直接清空筛选条件。

<demo-block>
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
</demo-block>

### 默认排序与合计行

使用 `default-sort` 在首次展示时按积分降序排列。`show-summary` 自动汇总数值列，`sum-text` 设置合计行的标题。

<demo-block>
	<el-table
		:data="rows"
		:default-sort="{ prop: 'points', order: 'descending' }"
		sum-text="积分合计"
		show-summary
		border
	>
		<el-table-column prop="name" label="实践任务" min-width="140" />
		<el-table-column prop="points" label="积分" align="right" sortable />
	</el-table>
</demo-block>

### 列筛选与筛选图标

点击状态列旁的图标筛选记录，使用 `filter-method` 判断每行是否保留。`filter-icon` 插槽在面板打开时显示实心标记。

<demo-block>
	<el-table :data="rows" stripe>
		<el-table-column prop="name" label="实践任务" min-width="130" />
		<el-table-column
			:filters="statusOptions"
			:filter-method="filterStatus"
			:filter-multiple="false"
			prop="status"
			label="状态"
			min-width="110"
		>
			<template #filter-icon="{ filterOpened }">
				<span>{{ filterOpened ? '▲' : '▽' }}</span>
			</template>
		</el-table-column>
	</el-table>
</demo-block>

### 固定列与追加内容

左右滑动表格时，任务和操作列保持可见。点击 `append` 插槽中的按钮可以加载更多记录，长文本悬停时显示完整内容。

<demo-block>
	<el-table :data="allTasks.slice(0, shown)" row-key="name" border>
		<el-table-column prop="name" label="任务" width="136" fixed show-overflow-tooltip />
		<el-table-column prop="description" label="说明" min-width="300" show-overflow-tooltip />
		<el-table-column prop="status" label="状态" width="110" />
		<el-table-column prop="points" label="积分" width="90" />
		<el-table-column label="操作" width="80" fixed="right">
			<template #default="{ row }">
				<el-button type="primary" link @click="selectedTask = row.name">查看</el-button>
			</template>
		</el-table-column>
		<template #append>
			<el-button v-if="shown < allTasks.length" type="primary" text @click="shown += 2">
				加载更多
			</el-button>
			<span v-else class="cp-hint">已加载全部任务</span>
		</template>
	</el-table>
	<span v-if="selectedTask" class="cp-hint">当前查看 {{ selectedTask }}</span>
</demo-block>

### 按条件展开

`row-expandable` 只允许展开已开始的任务。通过 `expand` 插槽区分展开、收起和不可展开状态。

<demo-block>
	<el-table :data="rows" :row-expandable="canExpand" row-key="name">
		<el-table-column type="expand">
			<template #expand="{ expanded, expandable }">
				<span>{{ expandable ? (expanded ? '−' : '+') : '·' }}</span>
			</template>
			<template #default="{ row }">
				当前任务可获 {{ row.points }} 积分。
			</template>
		</el-table-column>
		<el-table-column prop="name" label="实践任务" min-width="130" />
		<el-table-column prop="status" label="状态" />
	</el-table>
</demo-block>

### 分组表头与合并单元格

嵌套 `el-table-column` 可创建多级表头。`span-method` 返回单元格占用的行数与列数，这里将同一天的两条记录合并到一个日期单元格。

<demo-block>
	<el-table :data="schedule" :span-method="mergeDay" border>
		<el-table-column prop="day" label="日期" width="90" />
		<el-table-column label="活动安排" align="center">
			<el-table-column prop="time" label="时段" width="90" />
			<el-table-column prop="name" label="任务" min-width="130" />
		</el-table-column>
	</el-table>
</demo-block>

### 树形数据与行样式

`row-key` 为每行指定唯一标识。`tree-props` 将 `tasks` 映射为子节点，`row-class-name` 为分组行添加背景色。点击箭头可以折叠小组。

<demo-block>
	<el-table
		:data="teams"
		:tree-props="{ children: 'tasks' }"
		:row-class-name="teamRow"
		row-key="name"
		class="cp-team-table"
		default-expand-all
	>
		<el-table-column prop="name" label="小组 / 任务" min-width="190" />
		<el-table-column prop="points" label="积分" align="right" />
	</el-table>
</demo-block>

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

// 从现有任务中提取可筛选的状态。
const statusOptions = rows.map(({ status }) => ({ text: status, value: status }))
// 表格逐行判断是否符合选中的状态。
const filterStatus = (value: string, row: (typeof rows)[number]) =>
	row.status === value

// 首次展示两项，追加时保留当前查看的任务。
const allTasks = [
	...rows,
	{ name: '青少年社区科学实验与环境保护宣传', status: '待开始', points: 10 }
].map((item) => ({
	...item,
	description: item.name + '：完成现场签到、分组实践、成果展示和活动报告提交。'
}))
const shown = ref(2)
const selectedTask = ref('')
// 尚未开始的任务没有可展开的积分详情。
const canExpand = (row: (typeof rows)[number]) => row.status !== '待开始'

// 每个活动日固定安排上午和下午两项任务。
const schedule = [
	{ day: '周六', time: '上午', name: '签到分组' },
	{ day: '周六', time: '下午', name: '社区走访' },
	{ day: '周日', time: '上午', name: '整理材料' },
	{ day: '周日', time: '下午', name: '小组汇报' }
]
// 日期列的首行跨两行，下一行不重复绘制。
const mergeDay = ({ columnIndex, rowIndex }: {
	columnIndex: number
	rowIndex: number
}) => {
	if (columnIndex === 0) return rowIndex % 2 === 0 ? [2, 1] : [0, 0]
}

// 将已有任务按小组组织为两级表格。
const teams = [
	{ name: '第一小组', tasks: rows.slice(0, 2) },
	{ name: '第二小组', tasks: rows.slice(2) }
]
// 仅给含有子任务的小组行添加底色。
const teamRow = ({ row }: {
	row: (typeof teams)[number] | (typeof rows)[number]
}) => 'tasks' in row ? 'cp-team-row' : ''
</script>

<style lang="less" scoped>
.cp-team-table {
	&:deep(.cp-team-row) {
		background-color: var(--el-fill-color-light);
		font-weight: 600;
	}
}
</style>
