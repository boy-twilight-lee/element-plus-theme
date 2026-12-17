<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">基础树形 · 默认展开全部</span>
			<el-tree
				:data="data"
				node-key="id"
				default-expand-all
				:props="{ label: 'label', children: 'children' }"
				class="cp-tree"
			/>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">可勾选 · 默认选中部分节点</span>
			<el-tree
				:data="data"
				node-key="id"
				default-expand-all
				show-checkbox
				:default-checked-keys="['1-1', '2-2']"
				:props="{ label: 'label', children: 'children' }"
				class="cp-tree"
			/>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">手风琴模式 · 同级只展开一个</span>
			<el-tree
				:data="data"
				node-key="id"
				accordion
				:props="{ label: 'label', children: 'children' }"
				class="cp-tree"
			/>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">节点插槽 · 区分小组与任务</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">父子独立勾选 · 互不影响</span>
			<el-tree
				:data="data"
				:default-checked-keys="['1', '2-1']"
				node-key="id"
				class="cp-tree"
				default-expand-all
				show-checkbox
				check-strictly
			/>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">搜索节点 · 无结果时清空筛选</span>
			<el-input v-model="query" placeholder="搜索任务或小组" clearable />
			<el-tree :data="matches" class="cp-tree" default-expand-all>
				<template #empty
					>没有相关节点
					<el-button type="primary" link @click="query = ''"
						>清空筛选</el-button
					>
				</template>
			</el-tree>
		</div>
	</div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
	Document as IconDocument,
	Folder as IconFolder
} from '@element-plus/icons-vue'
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
</script>

<style lang="less" scoped>
.cp-tree {
	--el-tree-node-content-height: 28px;
	--el-tree-node-hover-bg-color: var(--el-fill-color-light);
	font-size: 13px;
}
</style>
