<template>
	<el-form label-position="top">
		<el-form-item label="默认 · 切换选中项、悬停和聚焦">
			<el-segmented v-model="active" :options="options" />
		</el-form-item>
		<el-form-item label="铺满容器 · 选项等分">
			<el-segmented
				v-model="blockActive"
				:options="options"
				class="cp-block"
				block
			/>
		</el-form-item>
		<el-form-item label="部分选项禁用">
			<el-segmented v-model="partialActive" :options="partialOptions" />
		</el-form-item>
		<el-form-item label="整体禁用 · 选中和未选中">
			<el-segmented model-value="all" :options="options" disabled />
		</el-form-item>
		<el-form-item label="全部选项禁用 · 已选项也禁用">
			<el-segmented model-value="active" :options="disabledOptions" />
		</el-form-item>
		<el-form-item label="选项插槽 · 图标与文字">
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
		</el-form-item>
		<el-form-item label="计数插槽 · 按审核状态分组">
			<el-segmented v-model="review" :options="reviews">
				<template #default="{ item }"
					>{{ item.label }}（{{ item.count }}）</template
				>
			</el-segmented>
		</el-form-item>
		<el-form-item label="联动内容 · 按周期切换统计">
			<div class="cp-row">
				<el-segmented v-model="period" :options="['本周', '本月', '本年']" />
				<span class="cp-hint">累计服务 {{ totals[period] }} 小时</span>
			</div>
		</el-form-item>
	</el-form>
</template>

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
</script>

<style lang="less" scoped>
.cp-block {
	width: 100%;
}
</style>
