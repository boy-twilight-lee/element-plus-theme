<template>
	<div class="cp-row">
		<el-button size="small" @click="notify('success')">成功通知</el-button>
		<el-button size="small" @click="notify('warning')">警告通知</el-button>
		<el-button size="small" @click="notify('error')">错误通知</el-button>
		<el-button size="small" @click="notify('info')">信息通知</el-button>
	</div>
</template>

<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { ElNotification } from 'element-plus'

// 按通知类型展示对应的实践报告处理结果。
const notices = {
	success: { title: '提交成功', message: '实践报告已提交，等待审核。' },
	warning: { title: '待补充材料', message: '请补充实践现场照片。' },
	error: { title: '提交失败', message: '网络连接中断，请稍后重试。' },
	info: { title: '审核进度', message: '你的实践报告正在审核中。' }
}
// 同时只保留一条通知，重复点击会先关闭上一条。
let current: ReturnType<typeof ElNotification> | undefined
// 切换通知时替换上一条，2.5 秒后自动关闭。
const notify = (type: keyof typeof notices) => {
	current?.close()
	current = ElNotification({
		type,
		...notices[type],
		duration: 2500
	})
}
// 离开示例时关闭当前通知。
onBeforeUnmount(() => current?.close())
</script>
