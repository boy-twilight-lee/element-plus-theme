# 通知 Notification

在页面角落展示带标题和详细内容的通知。

---

### 通知类型

通知默认从右上角出现，图标和颜色随类型变化。

<demo-block>
	<div class="cp-row">
		<el-button @click="notify('success')">成功通知</el-button>
		<el-button @click="notify('warning')">警告通知</el-button>
		<el-button @click="notify('error')">错误通知</el-button>
		<el-button @click="notify('info')">信息通知</el-button>
	</div>
</demo-block>

### 出现位置

通过 `position` 选择通知出现的角落。

<demo-block>
	<div class="cp-row">
		<el-button
			v-for="pos in positions"
			:key="pos.value"
			@click="notify('info', { position: pos.value })"
			>{{ pos.label }}</el-button
		>
	</div>
</demo-block>

### 自定义内容

使用自定义节点，将集合时间和地点分行展示。

<demo-block>
	<el-button type="primary" plain @click="showDetails"
		>查看活动安排</el-button
	>
</demo-block>

### 关闭方式

可以显示倒计时，也可以让通知一直保留到手动关闭。

<demo-block>
	<div class="cp-row">
		<el-button
			@click="notify('success', { progress: true, duration: 5000 })"
			>5 秒倒计时</el-button
		>
		<el-button @click="notify('warning', { duration: 0 })"
			>常驻通知</el-button
		>
		<el-button type="primary" link @click="current?.close()"
			>关闭通知</el-button
		>
	</div>
</demo-block>

### 点击通知查看详情

通过 `onClick` 响应通知正文的点击事件。点击通知后，下方会显示集合地点，通知同时关闭。

<demo-block>
	<div class="cp-row">
		<el-button @click="showLocation">发送地点提醒</el-button>
		<span class="cp-hint">{{ locationHint }}</span>
	</div>
</demo-block>

### 悬停与倒计时

开启或关闭 `pause-on-hover`，再将指针移入通知，比较进度条是否暂停。`showClose` 隐藏右上角的关闭按钮。

<demo-block>
	<div class="cp-row">
		<el-switch v-model="pauseTimer" active-text="悬停暂停" />
		<el-button @click="showCountdown">显示倒计时通知</el-button>
	</div>
</demo-block>

<script setup lang="ts">
import { h, onBeforeUnmount, ref } from 'vue'
import { ElNotification, NotificationOptions } from 'element-plus'

// 按通知类型展示对应的实践报告处理结果。
const notices = {
	success: { title: '提交成功', message: '实践报告已提交，等待审核。' },
	warning: { title: '待补充材料', message: '请补充实践现场照片。' },
	error: { title: '提交失败', message: '网络连接中断，请稍后重试。' },
	info: { title: '审核进度', message: '你的实践报告正在审核中。' }
}
// 同时只保留一条通知，重复点击会先关闭上一条。
let current: ReturnType<typeof ElNotification> | undefined
// 切换通知时替换上一条，默认 2.5 秒后自动关闭。
const notify = (
	type: keyof typeof notices,
	options: NotificationOptions = {}
) => {
	current?.close()
	current = ElNotification({
		type,
		...notices[type],
		duration: 2500,
		...options
	})
}
// 离开示例时关闭当前通知。
onBeforeUnmount(() => current?.close())

// 位置值对应通知组件支持的四个角落。
const positions = [
	{ label: '左上角', value: 'top-left' },
	{ label: '右上角', value: 'top-right' },
	{ label: '左下角', value: 'bottom-left' },
	{ label: '右下角', value: 'bottom-right' }
] as const
// 通过自定义节点将集合时间与地点分行显示。
const showDetails = () => {
	notify('info', {
		title: '周末志愿活动',
		message: h('div', [
			h('div', '集合时间 · 周六 08:50'),
			h('div', '集合地点 · 社区服务中心')
		])
	})
}

// 点击通知前保留操作提示，点击后显示活动地点。
const locationHint = ref('等待查看通知')
// 通知被点击时同步详情并关闭本次提醒。
const showLocation = () => {
	locationHint.value = '请点击通知正文'
	notify('info', {
		title: '集合地点已更新',
		message: '点击查看最新集合地点',
		duration: 0,
		onClick: () => {
			locationHint.value = '最新集合地点为图书馆东门'
			current?.close()
		}
	})
}

// 每次创建通知时读取开关的当前值。
const pauseTimer = ref(true)
// 用五秒进度条展示悬停时的计时行为。
const showCountdown = () => {
	notify('success', {
		duration: 5000,
		progress: true,
		pauseOnHover: pauseTimer.value,
		showClose: false
	})
}
</script>
