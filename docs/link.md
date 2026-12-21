# 链接 Link

文字链接用于页面跳转，也可以触发轻量的交互操作。

---

### 语义颜色

通过 `type` 区分不同操作，悬停时可查看颜色变化。

<demo-block>
	<div class="cp-row">
		<el-link type="primary">主要链接</el-link>
		<el-link type="success">成功链接</el-link>
		<el-link type="warning">警告链接</el-link>
		<el-link type="danger">危险链接</el-link>
		<el-link type="info">信息链接</el-link>
	</div>
</demo-block>

### 下划线与图标

通过 `underline` 控制下划线，也可在文字旁添加图标。

<demo-block>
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
</demo-block>

### 禁用状态

使用 `disabled` 阻止链接跳转。

<demo-block>
	<div class="cp-row">
		<el-link disabled>默认禁用</el-link>
		<el-link type="primary" disabled>主要禁用</el-link>
		<el-link type="danger" disabled>危险禁用</el-link>
	</div>
</demo-block>

### 图标插槽

通过 `icon` 插槽添加图标，点击链接打开项目说明。

<demo-block>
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
</demo-block>

### 展开与收起

点击文字链接展开或收起提交要求。

<demo-block>
	<el-link type="primary" @click="expanded = !expanded">{{
		expanded ? '收起要求' : '查看提交要求'
	}}</el-link>
	<div v-if="expanded" class="cp-hint">请提交实践报告和两张现场照片。</div>
</demo-block>

### 条件禁用

勾选已阅读后，即可查看材料清单。

<demo-block>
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
</demo-block>

### 快捷图标与外部链接

用 `icon` 属性直接传入图标组件。配合 `href` 和 `target`，点击链接会在新标签页打开 Element Plus 文档。

<demo-block>
	<el-link
		:icon="IconDocument"
		type="primary"
		href="https://element-plus.org/zh-CN/component/link.html"
		target="_blank"
		rel="noopener"
	>
		查看链接组件的 API
	</el-link>
</demo-block>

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
