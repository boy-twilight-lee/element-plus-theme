# 文字提示 Tooltip

在悬停、聚焦或点击时显示简短说明。

---

### 四个方向

使用 `placement` 设置提示相对触发元素的位置。

<demo-block>
	<div class="cp-row">
		<el-tooltip content="顶部提示" placement="top">
			<el-button>上</el-button>
		</el-tooltip>
		<el-tooltip content="底部提示" placement="bottom">
			<el-button>下</el-button>
		</el-tooltip>
		<el-tooltip content="左侧提示" placement="left">
			<el-button>左</el-button>
		</el-tooltip>
		<el-tooltip content="右侧提示" placement="right">
			<el-button>右</el-button>
		</el-tooltip>
	</div>
</demo-block>

### 主题

通过 `effect` 在深色和浅色背景之间切换。

<demo-block>
	<div class="cp-row">
		<el-tooltip content="深色主题提示" effect="dark">
			<el-button>深色</el-button>
		</el-tooltip>
		<el-tooltip content="浅色主题提示" effect="light">
			<el-button>浅色</el-button>
		</el-tooltip>
	</div>
</demo-block>

### 长文本换行

悬停片刻后显示提示，较长的内容会自动换行。

<demo-block>
	<el-tooltip
		:show-after="300"
		content="提交后可在实践记录中查看审核进度与积分发放情况，请确保材料完整。"
		placement="top"
	>
		<el-button type="primary" plain>悬停查看长提示</el-button>
	</el-tooltip>
</demo-block>

### 内容插槽

在 `content` 插槽中分行显示材料清单。

<demo-block>
	<el-tooltip placement="top-start">
		<template #content>
			<div>请准备以下材料</div>
			<div>① 活动签到表</div>
			<div>② 现场照片</div>
		</template>
		<el-link type="primary">悬停查看材料</el-link>
	</el-tooltip>
</demo-block>

### 点击触发

点击图标查看提示内容。

<demo-block>
	<el-tooltip
		trigger="click"
		content="每次提交后会生成新的审核记录。"
		effect="light"
	>
		<el-button plain>
			<template #icon>
				<icon-info />
			</template>
			点击查看规则
		</el-button>
	</el-tooltip>
</demo-block>

### 动态禁用

通过开关控制悬停时是否显示提示。

<demo-block>
	<div class="cp-row">
		<el-switch v-model="enabled" active-text="启用提示" />
		<el-tooltip :disabled="!enabled" content="提示已开启">
			<el-button>悬停检查</el-button>
		</el-tooltip>
	</div>
</demo-block>

### 受控显示与主题

输入内容后，如果长度不足四个字符，通过 `visible` 显示提示。输入满四个字符或清空后提示自动消失。

<demo-block>
	<el-tooltip
		:visible="shortName.length > 0 && shortName.length < 4"
		:enterable="false"
		:offset="10"
		effect="light"
		placement="top-start"
		content="名称至少需要四个字符"
	>
		<el-input v-model="shortName" placeholder="输入活动名称" clearable />
	</el-tooltip>
</demo-block>

### 自动关闭

点击按钮显示无箭头提示。`auto-close` 使提示在两秒后自动隐藏。

<demo-block>
	<el-tooltip
		:auto-close="2000"
		:show-arrow="false"
		trigger="click"
		content="已加入稍后阅读"
	>
		<el-button type="primary" plain>稍后阅读</el-button>
	</el-tooltip>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
import { InfoFilled as IconInfo } from '@element-plus/icons-vue'

// 开关只控制本行提示是否响应悬停。
const enabled = ref(true)

// 提示状态由名称长度直接决定。
const shortName = ref('')
</script>
