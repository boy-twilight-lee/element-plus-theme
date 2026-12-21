# 骨架屏 Skeleton

在内容加载期间显示与实际页面结构相近的占位元素。

---

### 基础用法

使用 `rows` 指定占位行数，也可以用自定义模板组合头像和文字。

<demo-block>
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
</demo-block>

### 内容插槽

切换加载状态，比较占位元素和实际内容。

<demo-block>
	<el-switch v-model="loading" active-text="显示加载状态" />
	<el-skeleton :loading="loading" :rows="1" animated>
		<template #default>
			<div>社区文化访谈</div>
			<span class="cp-hint">周六 09:00 · 社区服务中心</span>
		</template>
	</el-skeleton>
</demo-block>

### 模板插槽

使用 `template` 插槽绘制封面、标题和正文占位。

<demo-block>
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
</demo-block>

### 列表占位

通过 `count` 重复渲染多行占位内容，开关控制动画。

<demo-block>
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
</demo-block>

### 延迟显示骨架屏

`throttle` 设置为 600 毫秒。开启加载后立即关闭，骨架屏不会闪现；保持开启则可以看到占位内容。

<demo-block>
	<el-switch v-model="waiting" active-text="模拟加载" />
	<el-skeleton :loading="waiting" :throttle="600" :rows="2" animated>
		<template #default>
			<div>实践安排已就绪，周六 09:00 在校门口集合。</div>
		</template>
	</el-skeleton>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'

// 内容切换和列表动画各自独立。
const loading = ref(true)
const animated = ref(true)

// 由开关控制等待时长，用于观察延迟渲染。
const waiting = ref(false)
</script>

<style lang="less" scoped>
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
</style>
