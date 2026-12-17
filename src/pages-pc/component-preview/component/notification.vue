<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">通知类型 · 右上角</span>
			<div class="cp-row">
				<el-button @click="notify('success')">成功通知</el-button>
				<el-button @click="notify('warning')">警告通知</el-button>
				<el-button @click="notify('error')">错误通知</el-button>
				<el-button @click="notify('info')">信息通知</el-button>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">出现位置 · 四角可选</span>
			<div class="cp-row">
				<el-button
					v-for="pos in positions"
					:key="pos.value"
					@click="notify('info', { position: pos.value })"
					>{{ pos.label }}</el-button
				>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">自定义内容 · 图文分行</span>
			<el-button type="primary" plain @click="showDetails"
				>查看活动安排</el-button
			>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">关闭方式 · 倒计时与手动关闭</span>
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
		</div>
	</div>
</template>

<script setup lang="ts">
import { h, onBeforeUnmount } from 'vue'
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
</script>
