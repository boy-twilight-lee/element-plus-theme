<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">固定高度 · 滚动条常显</span>
			<el-scrollbar height="156px" always>
				<div v-for="item in 18" :key="item" class="cp-task">
					实践任务 {{ item }}
				</div>
			</el-scrollbar>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">横向滚动 · 悬停显示滚动条</span>
			<el-scrollbar>
				<div class="cp-months">
					<div v-for="month in 12" :key="month" class="cp-month">
						{{ month }} 月
					</div>
				</div>
			</el-scrollbar>
		</div>
	</div>
</template>

<style lang="less" scoped>
.cp-stack {
	.cp-task,
	.cp-month {
		padding: 8px 12px;
		background-color: var(--el-fill-color-light);
		border-radius: var(--el-border-radius-small);
	}
	.cp-task {
		& + .cp-task {
			margin-top: 6px;
		}
	}
	.cp-months {
		width: max-content;
		padding-bottom: 10px;
		display: flex;
		gap: 8px;
		.cp-month {
			width: 84px;
			text-align: center;
		}
	}
}
</style>
