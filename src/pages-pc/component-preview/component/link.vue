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
					<el-icon><icon-document /></el-icon>
					实践任务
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
	</div>
</template>

<script setup lang="ts">
import { Document as IconDocument } from '@element-plus/icons-vue'
// 语义色、下划线策略、图标与禁用状态。
</script>

<style lang="less" scoped>
.cp-link-block {
	width: 180px;
}
</style>
