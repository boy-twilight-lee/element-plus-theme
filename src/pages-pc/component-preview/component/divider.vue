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
	</el-form>
</template>
