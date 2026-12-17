<template>
	<div class="cp-stack">
		<el-skeleton :rows="2" animated />
		<el-skeleton animated>
			<template #template>
				<div class="cp-skeleton-card">
					<el-skeleton-item variant="circle" class="cp-skeleton-avatar" />
					<div class="cp-skeleton-lines">
						<el-skeleton-item variant="text" />
						<el-skeleton-item variant="text" class="is-short" />
					</div>
				</div>
			</template>
		</el-skeleton>
	</div>
</template>

<style lang="less" scoped>
.cp-skeleton-card {
	display: flex;
	align-items: center;
	gap: 10px;
}

.cp-skeleton-avatar {
	flex: none;
	width: 32px;
	height: 32px;
}

.cp-skeleton-lines {
	display: flex;
	flex: 1;
	flex-direction: column;
	gap: 6px;

	.is-short {
		width: 60%;
	}
}
</style>
