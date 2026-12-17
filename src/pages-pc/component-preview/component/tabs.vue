<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">默认风格</span>
			<el-tabs v-model="activeTab">
				<el-tab-pane label="全部任务" name="all"
					>全部任务的实践内容列表。</el-tab-pane
				>
				<el-tab-pane label="进行中" name="active"
					>正在进行中的实践任务。</el-tab-pane
				>
				<el-tab-pane label="已归档" name="archived"
					>已结束并归档的任务。</el-tab-pane
				>
			</el-tabs>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">标签插槽 · 图标与待办数</span>
			<el-tabs v-model="inbox">
				<el-tab-pane name="pending">
					<template #label>
						<span class="cp-icon-label">
							<el-icon>
								<icon-clock />
							</el-icon>
							<span>待审核（3）</span>
						</span> </template
					>有 3 份报告等待审核。</el-tab-pane
				>
				<el-tab-pane name="done">
					<template #label>
						<span class="cp-icon-label">
							<el-icon>
								<icon-check />
							</el-icon>
							<span>已完成</span>
						</span> </template
					>本周已审核 8 份报告。</el-tab-pane
				>
			</el-tabs>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">卡片标签 · 关闭与恢复</span>
			<el-tabs v-model="openTab" type="card" @tab-remove="removeTab">
				<el-tab-pane label="任务概览" name="overview"
					>当前打开 {{ documents.length }} 份资料。</el-tab-pane
				>
				<el-tab-pane
					v-for="doc in documents"
					:key="doc"
					:name="doc"
					:label="doc"
					closable
					>{{ doc }}的内容预览</el-tab-pane
				>
			</el-tabs>
			<el-button
				:disabled="documents.length === allDocs.length"
				type="primary"
				link
				@click="documents = [...allDocs]"
				>恢复已关闭标签</el-button
			>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">纵向标签 · 部分禁用</span>
			<el-tabs tab-position="left">
				<el-tab-pane label="基本信息">社区服务中心 · 周六上午</el-tab-pane>
				<el-tab-pane label="参与人员">签到人员共 12 人</el-tab-pane>
				<el-tab-pane label="结项记录" disabled>任务尚未结项</el-tab-pane>
			</el-tabs>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Clock as IconClock, Check as IconCheck } from '@element-plus/icons-vue'
// 初次打开或重置示例时选中“全部任务”。
const activeTab = ref('all')

// 消息分类与可关闭的资料页独立维护。
const inbox = ref('pending')
const allDocs = ['活动方案', '签到表', '实践报告']
const documents = ref([...allDocs])
const openTab = ref(allDocs[0])
// 关闭当前资料时回到常驻的概览页。
const removeTab = (name: string | number) => {
	documents.value = documents.value.filter((doc) => doc !== name)
	if (openTab.value === name) openTab.value = 'overview'
}
</script>
