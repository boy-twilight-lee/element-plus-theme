<template>
	<el-form label-position="top">
		<el-form-item label="默认 · 省市区三级联动">
			<el-cascader
				v-model="region"
				:options="regions"
				placeholder="请选择实践地区"
				clearable
			/>
		</el-form-item>
		<el-form-item label="多选、搜索和清空">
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
		</el-form-item>
		<el-form-item label="搜索地区 · 仅显示末级名称">
			<el-cascader
				v-model="district"
				:options="regions"
				:show-all-levels="false"
				placeholder="输入区名搜索"
				filterable
				clearable
			/>
		</el-form-item>
		<el-form-item label="选择任意层级 · 可直接选省或市">
			<el-cascader
				v-model="area"
				:options="regions"
				:props="{ checkStrictly: true }"
				placeholder="请选择省、市或区"
				clearable
			/>
		</el-form-item>
		<el-form-item label="禁用 · 已选地区">
			<el-cascader :model-value="defaultRegion" :options="regions" disabled />
		</el-form-item>
		<el-form-item label="悬停展开 · 自定义路径分隔符">
			<el-cascader
				v-model="hoverArea"
				:options="regions"
				:props="{ expandTrigger: 'hover' }"
				separator=" → "
				clearable
			/>
		</el-form-item>
		<el-form-item label="只返回末级值 · 显示区县编码">
			<div class="cp-row">
				<el-cascader
					v-model="districtCode"
					:options="regions"
					:props="{ emitPath: false }"
					clearable
				/>
				<span class="cp-hint">{{ districtCode || '未选择' }}</span>
			</div>
		</el-form-item>
		<el-form-item label="自定义节点 · 显示下级数量">
			<el-cascader v-model="countedArea" :options="regions" clearable>
				<template #default="{ node, data }">
					<span>{{ data.label }}</span>
					<span v-if="!node.isLeaf" class="cp-hint"
						>（{{ data.children.length }}）</span
					>
				</template>
			</el-cascader>
		</el-form-item>
	</el-form>
</template>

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
</script>
