<template>
	<div class="demo-block">
		<div class="demo-stage vp-raw">
			<client-only>
				<slot />
			</client-only>
		</div>
		<div class="demo-actions">
			<span v-if="copied" class="demo-feedback">已复制</span>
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
import { useClipboard } from '@vueuse/core'
import { ElMessage } from 'element-plus/es/components/message/index'
import {
	Check as IconCheck,
	DocumentCopy as IconCopy
} from '@element-plus/icons-vue'

// 各示例独立展开，收起时仍可读取高亮代码的纯文本。
const expanded = ref(false)
const source = useTemplateRef<HTMLDivElement>('source')
const { copy, copied } = useClipboard({ legacy: true })
// 复制完整的 Vue 示例，浏览器拒绝访问剪贴板时展开代码供手动选择。
const copySource = async () => {
	try {
		await copy(source.value!.querySelector('code')!.textContent!.trim())
	} catch {
		expanded.value = true
		ElMessage.error('复制失败，请手动选择下方代码')
	}
}
</script>

<style lang="less" scoped>
@import './index.less';
</style>
