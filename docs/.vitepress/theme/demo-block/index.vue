<template>
	<div class="demo-block">
		<div class="demo-stage vp-raw">
			<client-only>
				<slot />
			</client-only>
		</div>
		<div class="demo-actions">
			<button type="button" title="复制代码" @click="copySource">
				<icon-check v-if="copied" />
				<icon-copy v-else />
			</button>
			<button
				:class="{ active: expanded }"
				:title="expanded ? '收起代码' : '查看代码'"
				type="button"
				@click="expanded = !expanded"
			>
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.6"
				>
					<path d="m7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18" />
				</svg>
			</button>
		</div>
		<div v-show="expanded" ref="source" class="demo-source">
			<slot name="source" />
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { refAutoReset } from '@vueuse/core'
import { ElMessage } from 'element-plus/es/components/message/index'
import {
	Check as IconCheck,
	DocumentCopy as IconCopy
} from '@element-plus/icons-vue'

// 各示例独立展开，收起时仍可读取高亮代码的纯文本。
const expanded = ref(false)
const source = useTemplateRef<HTMLDivElement>('source')
// 成功图标和提示共用 1.5 秒的展示时间。
const feedbackDuration = 1500
const copied = refAutoReset(false, feedbackDuration)

// 未提供剪贴板 API 的浏览器通过选区复制，并检查命令是否成功。
const copySelection = (code: string) => {
	const field = document.createElement('textarea')
	field.value = code
	field.readOnly = true
	field.style.position = 'fixed'
	field.style.opacity = '0'
	document.body.appendChild(field)
	try {
		field.select()
		return document.execCommand('copy')
	} finally {
		field.remove()
	}
}
// 复制完整的 Vue 示例，浏览器拒绝访问剪贴板时展开代码供手动选择。
const copySource = async () => {
	try {
		const code = source.value!.querySelector('code')!.textContent!.trim()
		if (navigator.clipboard) {
			await navigator.clipboard.writeText(code)
		} else if (!copySelection(code)) {
			throw new Error('浏览器未能复制代码')
		}
	} catch {
		copied.value = false
		expanded.value = true
		ElMessage.error('复制失败，请手动选择下方代码')
		return
	}
	// 连续复制时合并成功提示，避免遮挡示例。
	copied.value = true
	ElMessage.success({
		message: '代码复制成功',
		duration: feedbackDuration,
		grouping: true
	})
}
</script>

<style lang="less" scoped>
@import './index.less';
</style>
