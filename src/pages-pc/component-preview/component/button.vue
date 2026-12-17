<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">语义类型</span>
			<div class="cp-row">
				<el-button v-for="item in types" :key="item.label" :type="item.type">
					{{ item.label }}
				</el-button>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">朴素和圆角</span>
			<div class="cp-row">
				<el-button type="primary" plain>朴素按钮</el-button>
				<el-button type="primary" round>圆角按钮</el-button>
				<el-button plain>默认朴素</el-button>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">加载和禁用</span>
			<div class="cp-row">
				<el-button type="primary" loading>加载中</el-button>
				<el-button disabled>禁用状态</el-button>
				<el-button type="primary" disabled>暂不可用</el-button>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">带图标</span>
			<div class="cp-row">
				<el-button type="primary" plain>
					<el-icon><icon-plus /></el-icon>
					新建任务
				</el-button>
				<el-button type="danger" plain>
					<el-icon><icon-delete /></el-icon>
					删除
				</el-button>
				<el-button type="primary">
					发布
					<el-icon><icon-arrow-right /></el-icon>
				</el-button>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">文字和链接</span>
			<div class="cp-row">
				<el-button type="primary" text>查看详情</el-button>
				<el-button type="primary" text bg>编辑</el-button>
				<el-button type="primary" link>复制链接</el-button>
				<el-button type="danger" link>移除</el-button>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">按钮组</span>
			<div class="cp-row">
				<el-button-group>
					<el-button :disabled="page === 1" @click="page--">上一页</el-button>
					<el-button :disabled="page === 5" @click="page++">下一页</el-button>
				</el-button-group>
				<span class="cp-hint">第 {{ page }} / 5 页</span>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
	Plus as IconPlus,
	Delete as IconDelete,
	ArrowRight as IconArrowRight
} from '@element-plus/icons-vue'

// 从中间页开始，可向两侧翻页观察边界状态。
const page = ref(3)
// 六种语义配色，配合形态、状态与图标组合展示。
const types = [
	{ label: '默认', type: 'default' },
	{ label: '主要', type: 'primary' },
	{ label: '成功', type: 'success' },
	{ label: '警告', type: 'warning' },
	{ label: '危险', type: 'danger' },
	{ label: '信息', type: 'info' }
] as const
</script>
