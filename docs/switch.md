# 开关 Switch

在两种状态之间切换，操作后立即生效。

---

### 基本用法

点击开关，在开启与关闭之间切换。

<demo-block>
	<el-switch v-model="enabled" />
</demo-block>

### 带文字

在开关两侧显示状态说明。

<demo-block>
	<el-switch
		v-model="labeledEnabled"
		active-text="开启"
		inactive-text="关闭"
	/>
</demo-block>

### 内嵌文字

使用 `inline-prompt` 将文字放在开关内部。

<demo-block>
	<el-switch
		v-model="published"
		active-text="发布"
		inactive-text="草稿"
		inline-prompt
	/>
</demo-block>

### 禁用 · 开启和关闭

设置 `disabled` 后只能查看当前状态。

<demo-block>
	<el-switch :model-value="true" disabled />
	<el-switch :model-value="false" disabled />
</demo-block>

### 滑块插槽

通过滑块插槽显示勾选和关闭图标。

<demo-block>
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
</demo-block>

### 两侧插槽

在开关两侧显示不同的通知方式。

<demo-block>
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
</demo-block>

### 自定义值

通过 `active-value` 和 `inactive-value` 绑定实际权限值。

<demo-block>
	<div class="cp-row">
		<el-switch
			v-model="visibility"
			active-value="所有人可见"
			inactive-value="仅自己可见"
		/>
		<span class="cp-hint">{{ visibility }}</span>
	</div>
</demo-block>

### 切换前确认

`before-change` 返回 `false` 时开关会保留原值。先勾选同意，再开启提醒；关闭提醒无需再次确认。

<demo-block>
	<div class="cp-row">
		<el-checkbox v-model="consent">同意接收提醒</el-checkbox>
		<el-switch
			v-model="reminders"
			:before-change="allowReminder"
			active-text="活动提醒"
		/>
		<span v-if="blocked && !consent" class="cp-hint">请先同意接收提醒</span>
	</div>
</demo-block>

### 加载状态与图标

点击按钮模拟保存状态。`loading` 开启时会暂时阻止切换，结束后恢复自定义图标。

<demo-block>
	<div class="cp-row">
		<el-switch
			v-model="alerts"
			:loading="saving"
			:active-icon="IconCheck"
			:inactive-icon="IconClose"
			inline-prompt
		/>
		<el-button @click="saving = !saving">{{ saving ? '结束保存' : '模拟保存' }}</el-button>
	</div>
</demo-block>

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

// 仅开启提醒需要授权，拒绝时就地解释原因。
const consent = ref(false)
const reminders = ref(false)
const blocked = ref(false)
// 允许用户随时关闭已经开启的提醒。
const allowReminder = () => {
	blocked.value = !reminders.value && !consent.value
	return !blocked.value
}

// 手动切换保存状态，便于持续观察加载图标。
const alerts = ref(true)
const saving = ref(false)
</script>
