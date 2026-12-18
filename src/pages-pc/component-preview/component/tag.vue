<template>
	<div class="cp-stack">
		<div v-for="effect in effects" :key="effect.value" class="cp-cell">
			<span class="cp-caption">{{ effect.label }}</span>
			<div class="cp-row">
				<el-tag
					v-for="status in statuses"
					:key="status.type"
					:type="status.type"
					:effect="effect.value"
				>
					{{ status.label }}
				</el-tag>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">尺寸</span>
			<div class="cp-row">
				<el-tag size="large">大号标签</el-tag>
				<el-tag>默认标签</el-tag>
				<el-tag size="small">小号标签</el-tag>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">圆形边角与边框高亮</span>
			<div class="cp-row">
				<el-tag round>社区服务</el-tag>
				<el-tag hit>文化调研</el-tag>
				<el-tag round hit>校园讲解</el-tag>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">可关闭 · 点击重置示例恢复标签</span>
			<div class="cp-row">
				<el-tag
					v-for="(skill, index) in skills"
					:key="skill"
					closable
					@close="skills.splice(index, 1)"
				>
					{{ skill }}
				</el-tag>
				<span v-if="!skills.length" class="cp-hint">暂无标签</span>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 三种标签效果使用相同的活动状态，方便对照不同主题的配色。
const effects = [
	{ value: 'light', label: '浅色填充' },
	{ value: 'dark', label: '深色填充' },
	{ value: 'plain', label: '描边' }
] as const
const statuses = [
	{ type: 'primary', label: '报名中' },
	{ type: 'success', label: '已通过' },
	{ type: 'info', label: '已结束' },
	{ type: 'warning', label: '待审核' },
	{ type: 'danger', label: '未通过' }
] as const
// 关闭标签只移除当前技能，重置示例时恢复初始列表。
const skills = ref(['摄影', '剪辑', '文案'])
</script>
