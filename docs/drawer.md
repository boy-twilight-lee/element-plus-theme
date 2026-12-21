# 抽屉 Drawer

从屏幕边缘展开面板，保留当前页面的操作上下文。

---

### 从右侧或底部打开

通过 `direction` 设置面板从哪一侧滑入。

<demo-block>
	<div class="cp-row">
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
</demo-block>

### 标题插槽

从左侧打开目录，点击章节切换当前选择。

<demo-block>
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
</demo-block>

### 顶部抽屉

在顶部抽屉中输入关键词，实时筛选任务。

<demo-block>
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
</demo-block>

### 底部插槽

在底部插槽中放置筛选操作，便于修改或清空条件。

<demo-block>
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
</demo-block>

### 关闭时销毁内容

打开抽屉并切换标签，再关闭后重新打开。启用 `destroy-on-close` 后，内部标签页会重新创建并回到第一项。

<demo-block>
	<el-button @click="detailOpen = true">查看任务资料</el-button>
	<el-drawer
		v-model="detailOpen"
		title="任务资料"
		append-to-body
		destroy-on-close
	>
		<el-tabs>
			<el-tab-pane label="任务说明">整理访谈记录并提交小组总结。</el-tab-pane>
			<el-tab-pane label="附件">访谈记录表.pdf</el-tab-pane>
		</el-tabs>
	</el-drawer>
</demo-block>

### 自定义关闭入口

`with-header` 隐藏默认标题栏，`close-on-click-modal` 禁用遮罩关闭。可以通过底部按钮或 Esc 返回。

<demo-block>
	<el-button @click="reading = true">打开阅读面板</el-button>
	<el-drawer
		v-model="reading"
		:with-header="false"
		:close-on-click-modal="false"
		title="活动公告"
		direction="btt"
		append-to-body
	>
		<strong>集合地点变更</strong>
		<div>请在周六上午九点前到图书馆东门集合。</div>
		<template #footer>
			<el-button type="primary" @click="reading = false">返回列表</el-button>
		</template>
	</el-drawer>
</demo-block>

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

// 资料抽屉和阅读面板独立打开，资料页签由抽屉内部组件管理。
const detailOpen = ref(false)
const reading = ref(false)
</script>
