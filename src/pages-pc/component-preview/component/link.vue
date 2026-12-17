<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">语义颜色 · 悬停查看反馈</span>
			<div class="cp-row">
				<el-link type="primary">主要链接</el-link>
				<el-link type="success">成功链接</el-link>
				<el-link type="warning">警告链接</el-link>
				<el-link type="danger">危险链接</el-link>
				<el-link type="info">信息链接</el-link>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">下划线与图标</span>
			<div class="cp-row">
				<el-link underline="always">始终下划线</el-link>
				<el-link underline="never">从不显示下划线</el-link>
				<el-link type="primary">
					实践任务
					<template #icon>
						<el-icon><icon-document /></el-icon>
					</template>
				</el-link>
				<el-link type="primary" class="cp-link-block">
					长文本链接超出容器宽度时自动省略显示，便于检查截断效果
				</el-link>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">禁用状态</span>
			<div class="cp-row">
				<el-link disabled>默认禁用</el-link>
				<el-link type="primary" disabled>主要禁用</el-link>
				<el-link type="danger" disabled>危险禁用</el-link>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">图标插槽 · 打开使用说明</span>
			<el-link
				type="primary"
				href="https://github.com/boy-twilight-lee/element-plus-theme#readme"
				target="_blank"
				rel="noopener"
			>
				查看主题文档
				<template #icon>
					<el-icon><icon-top-right /></el-icon>
				</template>
			</el-link>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">展开与收起 · 查看补充说明</span>
			<el-link type="primary" @click="expanded = !expanded">{{
				expanded ? '收起要求' : '查看提交要求'
			}}</el-link>
			<div v-if="expanded" class="cp-hint">请提交实践报告和两张现场照片。</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">条件禁用 · 阅读后解锁</span>
			<div class="cp-row">
				<el-checkbox v-model="accepted" @change="showList = false"
					>已阅读须知</el-checkbox
				>
				<el-link
					:disabled="!accepted"
					type="primary"
					@click="showList = !showList"
					>{{ showList ? '收起清单' : '查看材料清单' }}</el-link
				>
				<span v-if="accepted && showList" class="cp-hint"
					>报告、照片、签到表</span
				>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
	Document as IconDocument,
	TopRight as IconTopRight
} from '@element-plus/icons-vue'

// 控制补充说明与材料清单的显示。
const expanded = ref(false)
const accepted = ref(false)
const showList = ref(false)
</script>

<style lang="less" scoped>
.cp-link-block {
	width: 180px;
}
</style>
