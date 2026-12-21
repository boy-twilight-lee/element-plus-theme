# 分段控制器 Segmented

将一组互斥选项并排展示，适合切换视图或筛选条件。

---

### 基本用法

点击任一选项即可切换当前值。

<demo-block>
	<el-segmented v-model="active" :options="options" />
</demo-block>

### 铺满容器

设置 `block` 后，所有选项等分容器宽度。

<demo-block>
	<el-segmented
		v-model="blockActive"
		:options="options"
		class="cp-block"
		block
	/>
</demo-block>

### 部分选项禁用

为单个选项设置 `disabled`，其余选项仍可选择。

<demo-block>
	<el-segmented v-model="partialActive" :options="partialOptions" />
</demo-block>

### 整体禁用

禁用整个控件后，原选中项保持不变。

<demo-block>
	<el-segmented model-value="all" :options="options" disabled />
</demo-block>

### 全部选项禁用

分别禁用每个选项，包括当前选中项。

<demo-block>
	<el-segmented model-value="active" :options="disabledOptions" />
</demo-block>

### 选项插槽

在默认插槽中为不同视图搭配图标。

<demo-block>
	<el-segmented v-model="layout" :options="['列表', '日历']">
		<template #default="{ item }">
			<span class="cp-icon-label">
				<el-icon>
					<icon-list v-if="item === '列表'" />
					<icon-calendar v-else />
				</el-icon>
				<span>{{ item }}</span>
			</span>
		</template>
	</el-segmented>
</demo-block>

### 计数插槽

在选项名称旁显示各审核状态的数量。

<demo-block>
	<el-segmented v-model="review" :options="reviews">
		<template #default="{ item }"
			>{{ item.label }}（{{ item.count }}）</template
		>
	</el-segmented>
</demo-block>

### 联动内容

切换时间周期，查看对应的累计服务时长。

<demo-block>
	<div class="cp-row">
		<el-segmented v-model="period" :options="['本周', '本月', '本年']" />
		<span class="cp-hint">累计服务 {{ totals[period] }} 小时</span>
	</div>
</demo-block>

### 垂直排列与字段映射

`direction="vertical"` 适合窄栏筛选。用 `props` 映射业务字段，已关闭的报名阶段不可选。

<demo-block>
	<div class="cp-row">
		<el-segmented
			v-model="phase"
			:options="phases"
			:props="{ label: 'title', value: 'code', disabled: 'closed' }"
			direction="vertical"
		/>
		<span>当前阶段 {{ phase }}</span>
	</div>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
import {
	List as IconList,
	Calendar as IconCalendar
} from '@element-plus/icons-vue'
// 各示例独立维护选中项。
const options = [
	{ label: '全部', value: 'all' },
	{ label: '进行中', value: 'active' },
	{ label: '已归档任务', value: 'archived' }
]
const active = ref('all')
const blockActive = ref('all')
// 分别触发单项禁用和无可用选项的背景、文字与滑块样式。
const partialOptions = options.map((option) => ({
	...option,
	disabled: option.value === 'archived'
}))
const disabledOptions = options.map((option) => ({ ...option, disabled: true }))
const partialActive = ref('active')

// 展示视图与审核分组的自定义选项。
const layout = ref('列表')
const reviews = [
	{ label: '待审核', value: 'pending', count: 5 },
	{ label: '已通过', value: 'passed', count: 18 }
]
const review = ref('pending')
// 周期选择对应的累计服务时长。
const totals = { 本周: 4, 本月: 12, 本年: 56 }
const period = ref<keyof typeof totals>('本周')

// 以阶段编码作为选中值，展示自定义禁用字段。
const phases = [
	{ title: '报名', code: 'A', closed: true },
	{ title: '培训', code: 'B', closed: false },
	{ title: '实践', code: 'C', closed: false }
]
const phase = ref('B')
</script>

<style lang="less" scoped>
.cp-block {
	width: 100%;
}
</style>
