<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">纵向滚动 · 滚动条常显</span>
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
		<div class="cp-cell">
			<span class="cp-caption">动态列表 · 追加签到记录</span>
			<div class="cp-row">
				<el-button @click="count += 3">增加 3 条</el-button>
				<el-button @click="count = 2">恢复 2 条</el-button>
				<span class="cp-hint">共 {{ count }} 条</span>
			</div>
			<el-scrollbar max-height="144px">
				<div v-for="n in count" :key="n" class="cp-task">签到记录 {{ n }}</div>
			</el-scrollbar>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">定位滚动 · 首条与末条</span>
			<div class="cp-row">
				<el-button @click="list?.setScrollTop(0)">回到首条</el-button>
				<el-button @click="scrollToEnd">前往末条</el-button>
			</div>
			<el-scrollbar ref="list" height="120px">
				<div v-for="n in 20" :key="n" class="cp-task">活动记录 {{ n }}</div>
			</el-scrollbar>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">滚动事件 · 实时查看位置</span>
			<span class="cp-hint">距顶部 {{ offset }} px</span>
			<el-scrollbar
				height="120px"
				@scroll="offset = Math.round($event.scrollTop)"
			>
				<div v-for="n in 12" :key="n" class="cp-task">审核记录 {{ n }}</div>
			</el-scrollbar>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ScrollbarInstance } from 'element-plus'

// 展示内容增长、手动定位及实时滚动距离。
const count = ref(2)
const list = ref<ScrollbarInstance>()
const offset = ref(0)
// 按实际内容高度定位末条，避免依赖列表行高。
const scrollToEnd = () => {
	const wrap = list.value?.wrapRef
	if (wrap) wrap.scrollTop = wrap.scrollHeight
}
</script>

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
