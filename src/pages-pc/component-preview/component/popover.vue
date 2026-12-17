<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">点击触发 · 简洁内容</span>
			<el-popover
				:width="240"
				placement="bottom-start"
				trigger="click"
				content="实践任务可添加报告、照片和活动记录。"
			>
				<template #reference>
					<el-button>点击展开气泡卡片</el-button>
				</template>
			</el-popover>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">悬停触发 · 自定义内容</span>
			<el-popover :width="240" placement="bottom-start" trigger="hover">
				<template #reference>
					<el-button type="primary" plain>悬停查看卡片</el-button>
				</template>
				<div class="cp-popover-body">
					<strong>社区志愿服务</strong>
					<p>10 月 12 日 · 进行中 · 已参与 24 人</p>
				</div>
			</el-popover>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">触发器插槽 · 链接查看详情</span>
			<el-popover
				:width="250"
				title="活动地点"
				trigger="click"
				placement="right"
			>
				<template #reference>
					<el-link type="primary">点击查看集合地点</el-link> </template
				>社区服务中心一楼大厅，周六 08:50 集合。</el-popover
			>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">内容插槽 · 面板内筛选</span>
			<el-popover :width="260" trigger="click" title="选择任务状态">
				<template #reference>
					<el-button>筛选 · {{ state }}</el-button>
				</template>
				<el-radio-group v-model="state">
					<el-radio
						v-for="label in ['全部', '待开始', '已完成']"
						:key="label"
						:value="label"
						>{{ label }}</el-radio
					>
				</el-radio-group>
			</el-popover>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">受控显示 · 从卡片内关闭</span>
			<el-popover :visible="open" :width="240" placement="top-start">
				<template #reference>
					<el-button type="primary" plain @click="open = !open"
						>查看提示</el-button
					>
				</template>
				<div>保存草稿后可继续编辑。</div>
				<el-button type="primary" link @click="open = false">知道了</el-button>
			</el-popover>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 选择结果反映在触发按钮上，受控卡片可从内外两处关闭。
const state = ref('全部')
const open = ref(false)
</script>

<style lang="less" scoped>
.cp-popover-body {
	strong {
		font-size: 13px;
		color: var(--el-text-color-primary);
	}

	p {
		margin: 4px 0 0;
		font-size: 12px;
		line-height: 1.5;
		color: var(--el-text-color-secondary);
	}
}
</style>
