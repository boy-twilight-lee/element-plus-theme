<template>
	<el-form label-position="top">
		<el-form-item label="默认 · 可切换">
			<el-switch v-model="enabled" />
		</el-form-item>
		<el-form-item label="带文字">
			<el-switch
				v-model="labeledEnabled"
				active-text="开启"
				inactive-text="关闭"
			/>
		</el-form-item>
		<el-form-item label="内嵌文字">
			<el-switch
				v-model="published"
				active-text="发布"
				inactive-text="草稿"
				inline-prompt
			/>
		</el-form-item>
		<el-form-item label="禁用 · 开启和关闭">
			<el-switch :model-value="true" disabled />
			<el-switch :model-value="false" disabled />
		</el-form-item>
		<el-form-item label="滑块插槽 · 勾选和关闭图标">
			<el-switch v-model="checked">
				<template #active-action>
					<el-icon>
						<icon-check />
					</el-icon>
				</template>
				<template #inactive-action>
					<el-icon>
						<icon-close />
					</el-icon>
				</template>
			</el-switch>
		</el-form-item>
		<el-form-item label="两侧插槽 · 通知方式">
			<el-switch v-model="sound">
				<template #active>
					<span class="cp-icon-label">
						<el-icon>
							<icon-bell />
						</el-icon>
						<span>提醒</span>
					</span>
				</template>
				<template #inactive>静音</template>
			</el-switch>
		</el-form-item>
		<el-form-item label="自定义值 · 显示当前权限">
			<div class="cp-row">
				<el-switch
					v-model="visibility"
					active-value="所有人可见"
					inactive-value="仅自己可见"
				/>
				<span class="cp-hint">{{ visibility }}</span>
			</div>
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
	Bell as IconBell,
	Check as IconCheck,
	Close as IconClose
} from '@element-plus/icons-vue'
// 默认和文字示例分别保存开关状态，初始展示开启和关闭两种样式。
const enabled = ref(true)
const labeledEnabled = ref(false)
// 演示开关内的发布状态文案。
const published = ref(true)

// 自定义滑块、通知方式与权限文案各自响应开关。
const checked = ref(true)
const sound = ref(false)
const visibility = ref('仅自己可见')
</script>
