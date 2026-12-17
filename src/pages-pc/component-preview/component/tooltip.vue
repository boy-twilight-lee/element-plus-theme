<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">四个方向</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">主题 · dark / light</span>
			<div class="cp-row">
				<el-tooltip content="深色主题提示" effect="dark">
					<el-button>深色</el-button>
				</el-tooltip>
				<el-tooltip content="浅色主题提示" effect="light">
					<el-button>浅色</el-button>
				</el-tooltip>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">长文本换行 · 延迟显示</span>
			<el-tooltip
				:show-after="300"
				content="提交后可在实践记录中查看审核进度与积分发放情况，请确保材料完整。"
				placement="top"
			>
				<el-button type="primary" plain>悬停查看长提示</el-button>
			</el-tooltip>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">内容插槽 · 多行说明</span>
			<el-tooltip placement="top-start">
				<template #content>
					<div>请准备以下材料</div>
					<div>① 活动签到表</div>
					<div>② 现场照片</div>
				</template>
				<el-link type="primary">悬停查看材料</el-link>
			</el-tooltip>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">点击触发 · 自定义图标</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">动态禁用 · 切换提示开关</span>
			<div class="cp-row">
				<el-switch v-model="enabled" active-text="启用提示" />
				<el-tooltip :disabled="!enabled" content="提示已开启">
					<el-button>悬停检查</el-button>
				</el-tooltip>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { InfoFilled as IconInfo } from '@element-plus/icons-vue'

// 开关只控制本行提示是否响应悬停。
const enabled = ref(true)
</script>
