<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">从右侧或底部打开</span>
			<div class="prev-row">
				<el-button @click="sideVisible = true">打开侧边抽屉</el-button>
				<el-button @click="bottomVisible = true">打开底部抽屉</el-button>
				<el-drawer
					v-model="sideVisible"
					title="实践任务详情"
					size="480px"
					append-to-body
				>
					<p>社区志愿服务 · 进行中</p>
					<template #footer>
						<el-button @click="sideVisible = false">关闭</el-button>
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
						<el-button type="primary" @click="bottomVisible = false">
							确认
						</el-button>
					</template>
				</el-drawer>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">标题插槽 · 从左侧打开目录</span>
			<el-button @click="menuOpen = true">查看活动目录</el-button>
			<el-drawer
				v-model="menuOpen"
				direction="ltr"
				size="min(88%, 380px)"
				append-to-body
			>
				<template #header>
					<span
						>活动目录 <el-tag>{{ chapters.length }} 项</el-tag>
					</span>
				</template>
				<el-radio-group v-model="chapter">
					<el-radio v-for="item in chapters" :key="item" :value="item">{{
						item
					}}</el-radio>
				</el-radio-group>
				<template #footer>当前选择 · {{ chapter }}</template>
			</el-drawer>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">顶部抽屉 · 搜索任务</span>
			<el-button @click="searchOpen = true">从顶部搜索</el-button>
			<el-drawer
				v-model="searchOpen"
				title="搜索任务"
				direction="ttb"
				size="min(80%, 320px)"
				append-to-body
			>
				<el-input v-model="search" placeholder="试试输入“社区”" clearable />
				<div v-for="task in results" :key="task">{{ task }}</div>
				<span v-if="!results.length">未找到相关任务</span>
			</el-drawer>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">底部插槽 · 编辑与重置</span>
			<el-button type="primary" plain @click="filterOpen = true"
				>设置筛选条件</el-button
			>
			<el-drawer
				v-model="filterOpen"
				title="任务状态"
				size="min(88%, 420px)"
				append-to-body
			>
				<el-checkbox-group v-model="filters">
					<el-checkbox
						v-for="state in ['待开始', '进行中', '已完成']"
						:key="state"
						:value="state"
						>{{ state }}</el-checkbox
					>
				</el-checkbox-group>
				<template #footer>
					<el-button @click="filters = []">清空筛选</el-button>
					<el-button type="primary" @click="filterOpen = false"
						>完成（{{ filters.length }}）</el-button
					>
				</template>
			</el-drawer>
			<span class="cp-hint">{{ filters.join('、') || '全部状态' }}</span>
		</div>
	</div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
// 侧边和底部是独立示例，分别对照普通抽屉和 btt 布局。
const sideVisible = ref(false)
const bottomVisible = ref(false)

// 目录、任务搜索和状态筛选使用独立抽屉。
const menuOpen = ref(false)
const searchOpen = ref(false)
const filterOpen = ref(false)
// 目录切换与筛选保留上次选择。
const chapters = ['活动介绍', '签到说明', '提交材料']
const chapter = ref(chapters[0])
const filters = ref(['进行中'])
// 根据抽屉内输入实时匹配任务。
const search = ref('')
const results = computed(() =>
	['社区走访', '校史调研', '社区服务'].filter((task) =>
		task.includes(search.value.trim())
	)
)
</script>
