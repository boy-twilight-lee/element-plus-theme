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
	</div>
</template>

<script setup lang="ts">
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
</script>

<style lang="less" scoped>
.cp-tree {
	--el-tree-node-content-height: 28px;
	--el-tree-node-hover-bg-color: var(--el-fill-color-light);
	font-size: 13px;
}
</style>
