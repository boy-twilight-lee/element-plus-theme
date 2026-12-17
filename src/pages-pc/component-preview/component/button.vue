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
			<span class="cp-caption">图标插槽 · 操作按钮</span>
			<div class="cp-row">
				<el-button type="primary" plain>
					<template #icon>
						<icon-plus />
					</template>
					新建任务
				</el-button>
				<el-button type="danger" plain>
					<template #icon>
						<icon-delete />
					</template>
					删除
				</el-button>
				<el-button type="primary">
					<template #icon>
						<icon-arrow-right />
					</template>
					发布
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
		<div class="cp-cell">
			<span class="cp-caption">加载插槽 · 自定义同步动画</span>
			<div class="cp-row">
				<el-button type="primary" @click="syncing = !syncing">{{
					syncing ? '停止同步' : '开始同步'
				}}</el-button>
				<el-button :loading="syncing" type="primary" plain>
					<template #loading>
						<el-icon class="is-loading">
							<icon-refresh />
						</el-icon>
					</template>
					{{ syncing ? '同步中' : '等待同步' }}
				</el-button>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">圆形图标按钮 · 增减名额</span>
			<div class="cp-row">
				<el-button type="primary" title="增加名额" circle @click="quota++">
					<template #icon>
						<icon-plus />
					</template>
				</el-button>
				<el-button
					:disabled="!quota"
					type="danger"
					title="减少名额"
					circle
					plain
					@click="quota--"
				>
					<template #icon>
						<icon-minus />
					</template>
				</el-button>
				<span class="cp-hint">剩余 {{ quota }} 个名额</span>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">切换状态 · 收藏任务</span>
			<div class="cp-row">
				<el-button
					:type="saved ? 'success' : 'primary'"
					:plain="saved"
					@click="saved = !saved"
					>{{ saved ? '取消收藏' : '收藏任务' }}</el-button
				>
				<span class="cp-hint">{{ saved ? '已加入收藏' : '尚未收藏' }}</span>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
	Plus as IconPlus,
	Refresh as IconRefresh,
	Minus as IconMinus,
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

// 切换同步状态时显示自定义加载图标。
const syncing = ref(true)
// 名额和收藏分别展示按钮的边界与状态切换。
const quota = ref(2)
const saved = ref(false)
</script>
