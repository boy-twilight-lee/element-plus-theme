<template>
	<div class="prev-row">
		<el-button size="large" @click="sideVisible = true">打开侧边抽屉</el-button>
		<el-button size="large" @click="bottomVisible = true"
			>打开底部抽屉</el-button
		>
		<el-drawer
			v-model="sideVisible"
			title="实践任务详情"
			size="480px"
			append-to-body
		>
			<p>社区志愿服务 · 进行中</p>
			<template #footer>
				<el-button size="large" @click="sideVisible = false">关闭</el-button>
			</template>
		</el-drawer>
		<el-drawer
			v-model="bottomVisible"
			title="实践报告预览"
			direction="btt"
			size="420px"
			append-to-body
		>
			<p>社区志愿服务 · 实践内容和提交附件</p>
			<template #footer>
				<el-button size="large" type="primary" @click="bottomVisible = false">
					确认
				</el-button>
			</template>
		</el-drawer>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 侧边和底部是独立示例，分别对照普通抽屉和 btt 布局。
const sideVisible = ref(false)
const bottomVisible = ref(false)
</script>
