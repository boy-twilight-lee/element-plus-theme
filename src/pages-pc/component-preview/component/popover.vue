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
			<el-popover placement="bottom-start" :width="240" trigger="hover">
				<template #reference>
					<el-button type="primary" plain>悬停查看卡片</el-button>
				</template>
				<div class="cp-popover-body">
					<strong>社区志愿服务</strong>
					<p>10 月 12 日 · 进行中 · 已参与 24 人</p>
				</div>
			</el-popover>
		</div>
	</div>
</template>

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
