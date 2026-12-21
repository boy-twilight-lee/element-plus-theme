# 级联选择器 Cascader

从多级选项中逐层选择地区、分类等具有层级关系的数据。

---

### 基本用法

按省、市、区依次选择，已禁用的地区无法选中。

<demo-block>
	<el-cascader
		v-model="region"
		:options="regions"
		placeholder="请选择实践地区"
		clearable
	/>
</demo-block>

### 多选、搜索和清空

开启 `multiple` 后可选择多条路径，输入关键词可筛选地区。

<demo-block>
	<el-cascader
		v-model="selectedRegions"
		:options="regions"
		:props="{ multiple: true }"
		:show-all-levels="false"
		placeholder="请选择实践地区"
		filterable
		clearable
		collapse-tags
		collapse-tags-tooltip
	/>
</demo-block>

### 搜索地区

将 `show-all-levels` 设为 `false`，选中后只显示区县名。

<demo-block>
	<el-cascader
		v-model="district"
		:options="regions"
		:show-all-levels="false"
		placeholder="输入区名搜索"
		filterable
		clearable
	/>
</demo-block>

### 选择任意层级

开启 `checkStrictly` 后，省或市也可以作为最终选项。

<demo-block>
	<el-cascader
		v-model="area"
		:options="regions"
		:props="{ checkStrictly: true }"
		placeholder="请选择省、市或区"
		clearable
	/>
</demo-block>

### 禁用 · 已选地区

禁用后仍显示完整的已选路径。

<demo-block>
	<el-cascader :model-value="defaultRegion" :options="regions" disabled />
</demo-block>

### 悬停展开

指针移入选项即可展开下一级，`separator` 用于设置路径分隔符。

<demo-block>
	<el-cascader
		v-model="hoverArea"
		:options="regions"
		:props="{ expandTrigger: 'hover' }"
		separator=" → "
		clearable
	/>
</demo-block>

### 只返回末级值

将 `emitPath` 设为 `false`，只保存末级地区编码。

<demo-block>
	<div class="cp-row">
		<el-cascader
			v-model="districtCode"
			:options="regions"
			:props="{ emitPath: false }"
			clearable
		/>
		<span class="cp-hint">{{ districtCode || '未选择' }}</span>
	</div>
</demo-block>

### 自定义节点

在默认插槽中读取节点数据，显示下级地区数量。

<demo-block>
	<el-cascader v-model="countedArea" :options="regions" clearable>
		<template #default="{ node, data }">
			<span>{{ data.label }}</span>
			<span v-if="!node.isLeaf" class="cp-hint"
				>（{{ data.children.length }}）</span
			>
		</template>
	</el-cascader>
</demo-block>

### 搜索结果与空状态

在 `suggestion-item` 插槽里展示地区路径和编码。输入“杭州”可查看搜索结果，输入“上海”会显示 `empty` 插槽。

<demo-block>
	<el-cascader
		v-model="lookup"
		:options="regions"
		placeholder="输入城市或区县"
		filterable
		clearable
	>
		<template #prefix>地区</template>
		<template #suggestion-item="{ item }">
			<span>{{ item.text }}</span>
			<el-tag>{{ item.value }}</el-tag>
		</template>
		<template #empty>
			<el-empty :image-size="48" description="暂无匹配地区" />
		</template>
	</el-cascader>
</demo-block>

### 自定义标签与面板操作

`header` 显示所选数量，`footer` 提供批量清空。通过 `tag` 插槽只显示区县名，也可以单独删除一个选项。

<demo-block>
	<el-cascader
		v-model="serviceAreas"
		:options="regions"
		:props="{ multiple: true }"
		:show-all-levels="false"
		placeholder="请选择服务范围"
	>
		<template #header>已选 {{ serviceAreas.length }} 个地区</template>
		<template #tag="{ data, deleteTag }">
			<el-tag
				v-for="tag in data"
				:key="tag.key"
				type="primary"
				closable
				@close="deleteTag(tag)"
			>
				{{ tag.text }}
			</el-tag>
		</template>
		<template #footer>
			<el-button type="primary" link @click="serviceAreas = []">清空地区</el-button>
		</template>
	</el-cascader>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
// 按省、市、区展示实践地区，保留一个禁用选项供对照。
const regions = [
	{
		value: 'zhejiang',
		label: '浙江省',
		children: [
			{
				value: 'hangzhou',
				label: '杭州市',
				children: [
					{ value: 'xihu', label: '西湖区' },
					{ value: 'gongshu', label: '拱墅区' },
					{ value: 'binjiang', label: '滨江区', disabled: true }
				]
			},
			{
				value: 'ningbo',
				label: '宁波市',
				children: [
					{ value: 'haishu', label: '海曙区' },
					{ value: 'yinzhou', label: '鄞州区' }
				]
			}
		]
	},
	{
		value: 'jiangsu',
		label: '江苏省',
		children: [
			{
				value: 'nanjing',
				label: '南京市',
				children: [
					{ value: 'xuanwu', label: '玄武区' },
					{ value: 'gulou', label: '鼓楼区' }
				]
			}
		]
	}
]
// 单选初始为空，多选预选两个地区以展示标签折叠，禁用示例固定展示完整路径。
const region = ref<string[]>([])
const defaultRegion = ['zhejiang', 'hangzhou', 'xihu']
const selectedRegions = ref([defaultRegion, ['jiangsu', 'nanjing', 'gulou']])
// 搜索保留完整选中路径，任意层级示例初始选到市。
const district = ref<string[]>([])
const area = ref(['zhejiang', 'hangzhou'])

// 路径选择保留层级，区域编码示例只接收末级值。
const hoverArea = ref([...defaultRegion])
const districtCode = ref('gulou')
const countedArea = ref<string[]>([])

// 搜索结果保留完整路径，服务范围初始覆盖两个区县。
const lookup = ref<string[]>([])
const serviceAreas = ref([defaultRegion, ['jiangsu', 'nanjing', 'xuanwu']])
</script>
