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
		<div class="cp-cell">
			<span class="cp-caption">内容插槽 · 加载与真实内容切换</span>
			<el-switch v-model="loading" active-text="显示加载状态" />
			<el-skeleton :loading="loading" :rows="1" animated>
				<template #default>
					<div>社区文化访谈</div>
					<span class="cp-hint">周六 09:00 · 社区服务中心</span>
				</template>
			</el-skeleton>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">模板插槽 · 图文内容占位</span>
			<el-skeleton animated>
				<template #template>
					<div class="cp-skeleton-card">
						<el-skeleton-item variant="image" class="cp-cover" />
						<div class="cp-skeleton-lines">
							<el-skeleton-item variant="h3" />
							<el-skeleton-item variant="text" />
							<el-skeleton-item variant="text" class="is-short" />
						</div>
					</div>
				</template>
			</el-skeleton>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">列表占位 · 切换动画</span>
			<el-switch v-model="animated" active-text="开启动画" />
			<el-skeleton :count="3" :animated="animated">
				<template #template>
					<div class="cp-skeleton-card">
						<el-skeleton-item variant="circle" class="cp-skeleton-avatar" />
						<el-skeleton-item variant="text" />
						<el-skeleton-item variant="button" />
					</div>
				</template>
			</el-skeleton>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 内容切换和列表动画各自独立，重置后恢复加载画面。
const loading = ref(true)
const animated = ref(true)
</script>

<style lang="less" scoped>
.cp-stack {
	.cp-skeleton-card {
		display: flex;
		align-items: center;
		gap: 10px;
		& + .cp-skeleton-card {
			margin-top: 12px;
		}
		.cp-cover {
			height: 76px;
			width: 112px;
		}
		.cp-skeleton-avatar {
			height: 32px;
			width: 32px;
			flex: none;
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
	}
}
</style>
