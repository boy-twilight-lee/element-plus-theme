# 树形控件 Tree

按层级展示数据，支持节点展开、勾选和搜索。

---

### 基础树形

使用 `default-expand-all` 在首次渲染时展开全部节点。

<demo-block>
	<el-tree
		:data="data"
		:props="{ label: 'label', children: 'children' }"
		node-key="id"
		class="cp-tree"
		default-expand-all
	/>
</demo-block>

### 可勾选

通过 `default-checked-keys` 预先选中指定节点。

<demo-block>
	<el-tree
		:data="data"
		:default-checked-keys="['1-1', '2-2']"
		:props="{ label: 'label', children: 'children' }"
		node-key="id"
		class="cp-tree"
		default-expand-all
		show-checkbox
	/>
</demo-block>

### 手风琴模式

开启 `accordion` 后，同一层级只保留一个展开的节点。

<demo-block>
	<el-tree
		:data="data"
		:props="{ label: 'label', children: 'children' }"
		node-key="id"
		class="cp-tree"
		accordion
	/>
</demo-block>

### 节点插槽

根据节点类型切换图标，并在分组后显示任务数量。

<demo-block>
	<el-tree
		:data="data"
		class="cp-tree"
		default-expand-all
		highlight-current
	>
		<template #default="{ node }">
			<span class="cp-icon-label">
				<el-icon>
					<icon-document v-if="node.isLeaf" />
					<icon-folder v-else />
				</el-icon>
				<span>{{ node.label }}</span>
			</span>
			<span v-if="!node.isLeaf" class="cp-hint"
				>（{{ node.childNodes.length }}）</span
			>
		</template>
	</el-tree>
</demo-block>

### 父子独立勾选

设置 `check-strictly` 后，勾选父节点不会同步勾选子节点。

<demo-block>
	<el-tree
		:data="data"
		:default-checked-keys="['1', '2-1']"
		node-key="id"
		class="cp-tree"
		default-expand-all
		show-checkbox
		check-strictly
	/>
</demo-block>

### 搜索节点

输入关键词过滤节点，没有结果时可以清空搜索。

<demo-block>
	<el-input v-model="query" placeholder="搜索任务或小组" clearable />
	<el-tree :data="matches" class="cp-tree" default-expand-all>
		<template #empty
			>没有相关节点
			<el-button type="primary" link @click="query = ''"
				>清空筛选</el-button
			>
		</template>
	</el-tree>
</demo-block>

### 指定展开与高亮节点

通过 `default-expanded-keys` 展开第二组，`current-node-key` 指定当前任务。关闭 `expand-on-click-node` 后，点击文字只会高亮，点击箭头才会展开。

<demo-block>
	<el-tree
		:data="data"
		:default-expanded-keys="['2']"
		:expand-on-click-node="false"
		node-key="id"
		current-node-key="2-2"
		class="cp-tree"
		highlight-current
	/>
</demo-block>

### 内置节点过滤

输入“社区”或“调研”调用树实例的 `filter` 方法。`filter-node-method` 决定节点是否匹配，清空输入框即可恢复整棵树。

<demo-block>
	<el-input v-model="filterText" placeholder="筛选实践任务" clearable @input="applyFilter" />
	<el-tree
		:data="data"
		:filter-node-method="matchTask"
		ref="taskTree"
		node-key="id"
		empty-text="没有匹配的节点"
		class="cp-tree"
		default-expand-all
	/>
</demo-block>

### 同级拖动排序

启用 `draggable` 后，`allow-drag` 只允许拖动任务，`allow-drop` 将放置位置限制在同一小组内。试着交换两个任务的顺序。

<demo-block>
	<el-tree
		:data="sortedGroups"
		:allow-drag="allowTaskDrag"
		:allow-drop="allowTaskDrop"
		node-key="id"
		class="cp-tree"
		draggable
		default-expand-all
	/>
</demo-block>

### 按需加载子节点

启用 `lazy` 后，首次展开小组时才调用 `load` 加载其任务。本例通过本地数据模拟按需读取，重复展开同一组不会再次加载。点击任务文字即可勾选。

<demo-block>
	<el-tree
		:load="loadTasks"
		:props="{ isLeaf: 'leaf' }"
		node-key="id"
		class="cp-tree"
		lazy
		show-checkbox
		check-on-click-node
	/>
	<span class="cp-hint">已加载 {{ loadedGroups }} 个小组</span>
</demo-block>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
	Document as IconDocument,
	Folder as IconFolder
} from '@element-plus/icons-vue'
import {
	AllowDragFunction,
	AllowDropFunction,
	FilterNodeMethodFunction,
	LoadFunction,
	TreeInstance
} from 'element-plus'
// 两级实践组织树：基础展示、复选框勾选与手风琴模式。
const data = [
	{
		id: '1',
		label: '第一实践小组',
		children: [
			{ id: '1-1', label: '社区志愿服务' },
			{ id: '1-2', label: '校史文化整理' }
		]
	},
	{
		id: '2',
		label: '第二实践小组',
		children: [
			{ id: '2-1', label: '乡村教育调研' },
			{ id: '2-2', label: '红色寻访活动' }
		]
	}
]

// 匹配小组时保留整组，匹配任务时只展示对应的分支。
const query = ref('')
const matches = computed(() => {
	const keyword = query.value.trim()
	return data
		.map((group) =>
			group.label.includes(keyword)
				? group
				: {
						...group,
						children: group.children.filter((task) =>
							task.label.includes(keyword)
						)
					}
		)
		.filter((group) => group.children.length)
})

// 将输入内容交给树组件过滤，保持原始数据和节点结构不变。
const filterText = ref('')
const taskTree = ref<TreeInstance>()
// 根据任务名称匹配当前关键词。
const matchTask: FilterNodeMethodFunction = (value, node) =>
	node.label.includes(String(value).trim())
// 输入或清空时更新树中可见的节点。
const applyFilter = (value: string) => taskTree.value?.filter(value)

// 拖动只改变当前示例的顺序，避免其他示例共享树的子节点数组。
const sortedGroups = ref(structuredClone(data))
// 只有叶子任务可以拖动。
const allowTaskDrag: AllowDragFunction = (node) => node.level === 2
// 放到同级任务前后，禁止跨组或拖入任务内部。
const allowTaskDrop: AllowDropFunction = (from, to, position) =>
	from.parent === to.parent && position !== 'inner'

// 统计当前树实际读取过子节点的小组数量。
const loadedGroups = ref(0)
// 根节点仅返回小组标识和名称，展开后再补充带叶子标记的任务。
const loadTasks: LoadFunction = (node, resolve) => {
	if (node.level === 0) {
		resolve(data.map(({ id, label }) => ({ id, label })))
		return
	}
	const group = data.find((item) => item.id === node.data.id)!
	loadedGroups.value++
	resolve(group.children.map((task) => ({ ...task, leaf: true })))
}
</script>

<style lang="less" scoped>
.cp-tree {
	--el-tree-node-content-height: 28px;
	--el-tree-node-hover-bg-color: var(--el-fill-color-light);
	font-size: 13px;
}
</style>
