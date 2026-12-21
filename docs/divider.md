# 分隔线 Divider

用水平或垂直分隔线区分相邻的内容。

---

### 基础用法

水平分隔线默认占满容器宽度。

<demo-block>
	<el-divider />
</demo-block>

### 带文字 · 居中说明

在默认插槽中加入文字，说明下方的内容。

<demo-block>
	<el-divider content-position="center">实践任务</el-divider>
</demo-block>

### 带文字 · 左侧说明

设置 `content-position="left"` 将说明放在左侧。

<demo-block>
	<el-divider content-position="left">提交材料</el-divider>
</demo-block>

### 虚线边框

使用 `border-style="dashed"` 显示虚线。

<demo-block>
	<el-divider border-style="dashed" />
</demo-block>

### 带文字 · 右侧说明

设置 `content-position="right"` 将说明放在右侧。

<demo-block>
	<el-divider content-position="right">审核记录</el-divider>
</demo-block>

### 垂直分隔线

使用 `direction="vertical"` 分隔同一行内的操作。

<demo-block>
	<div class="cp-row">
		<span>实践报告</span>
		<el-divider direction="vertical" />
		<span>现场照片</span>
		<el-divider direction="vertical" />
		<span>审核记录</span>
	</div>
</demo-block>

### 点线

使用点线标记已读记录的结束位置。

<demo-block>
	<el-divider border-style="dotted">以上为已读记录</el-divider>
</demo-block>

### 内容插槽

将状态标签放入默认插槽。

<demo-block>
	<el-divider>
		<template #default>
			<el-tag type="success">已归档</el-tag>
		</template>
	</el-divider>
</demo-block>

### 分组折叠

点击分隔线上的文字展开或收起附件列表。

<demo-block>
	<el-divider content-position="left">
		<el-link type="primary" @click="expanded = !expanded">{{
			expanded ? '收起附件' : '展开附件（2）'
		}}</el-link>
	</el-divider>
	<span v-if="expanded" class="cp-hint">签到表.pdf、现场照片.jpg</span>
</demo-block>

### 动态位置与线型

切换 `content-position` 和 `border-style`，比较同一段标题在不同位置和线型下的显示。

<demo-block>
	<div class="cp-row">
		<el-radio-group v-model="position">
			<el-radio-button value="left">左侧</el-radio-button>
			<el-radio-button value="center">居中</el-radio-button>
			<el-radio-button value="right">右侧</el-radio-button>
		</el-radio-group>
		<el-switch v-model="dashed" active-text="虚线" />
	</div>
	<el-divider
		:content-position="position"
		:border-style="dashed ? 'dashed' : 'solid'"
	>
		下一阶段
	</el-divider>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'

// 分隔线标题控制附件区的展开状态。
const expanded = ref(false)

// 交互调整同一条分隔线的文字位置和边框类型。
const position = ref<'left' | 'center' | 'right'>('center')
const dashed = ref(false)
</script>
