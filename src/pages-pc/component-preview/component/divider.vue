<template>
	<el-form label-position="top">
		<el-form-item label="基础用法">
			<el-divider />
		</el-form-item>
		<el-form-item label="带文字 · 居中说明">
			<el-divider content-position="center">实践任务</el-divider>
		</el-form-item>
		<el-form-item label="带文字 · 左侧说明">
			<el-divider content-position="left">提交材料</el-divider>
		</el-form-item>
		<el-form-item label="虚线边框">
			<el-divider border-style="dashed" />
		</el-form-item>
		<el-form-item label="带文字 · 右侧说明">
			<el-divider content-position="right">审核记录</el-divider>
		</el-form-item>
		<el-form-item label="垂直分隔线">
			<div class="cp-row">
				<span>实践报告</span>
				<el-divider direction="vertical" />
				<span>现场照片</span>
				<el-divider direction="vertical" />
				<span>审核记录</span>
			</div>
		</el-form-item>
		<el-form-item label="点线 · 已完成的记录">
			<el-divider border-style="dotted">以上为已读记录</el-divider>
		</el-form-item>
		<el-form-item label="内容插槽 · 归档状态">
			<el-divider>
				<template #default>
					<el-tag type="success">已归档</el-tag>
				</template>
			</el-divider>
		</el-form-item>
		<el-form-item label="分组折叠 · 点击文字展开">
			<el-divider content-position="left">
				<el-link type="primary" @click="expanded = !expanded">{{
					expanded ? '收起附件' : '展开附件（2）'
				}}</el-link>
			</el-divider>
			<span v-if="expanded" class="cp-hint">签到表.pdf、现场照片.jpg</span>
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 分隔线标题控制附件区的展开状态。
const expanded = ref(false)
</script>
