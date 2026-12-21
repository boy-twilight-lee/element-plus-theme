# 多行输入 Textarea

输入或查看多行文本，适合填写说明、备注和活动总结。

---

### 基本用法

将 `type` 设为 `textarea`，使用 `rows` 设置可见行数。

<demo-block>
	<el-input
		v-model="emptyText"
		:rows="2"
		type="textarea"
		resize="none"
		placeholder="请输入实践内容"
	/>
</demo-block>

### 已填写

限制最多输入 100 个字符，在输入框内显示字数。

<demo-block>
	<el-input
		v-model="filledText"
		:rows="2"
		:maxlength="100"
		type="textarea"
		resize="none"
		clearable
		show-word-limit
	/>
</demo-block>

### 禁用 · 有值

禁用后只能查看已有文本。

<demo-block>
	<el-input
		:rows="2"
		model-value="记录志愿服务过程。"
		type="textarea"
		resize="none"
		disabled
	/>
</demo-block>

### 禁用 · 占位提示

未填写时显示占位提示。

<demo-block>
	<el-input
		:rows="2"
		type="textarea"
		resize="none"
		placeholder="请输入实践内容"
		disabled
	/>
</demo-block>

### 多行内容

按换行符拆分内容，统计非空记录。

<demo-block>
	<el-input
		v-model="notes"
		type="textarea"
		resize="none"
		placeholder="每行填写一条记录"
	/>
	<span class="cp-hint">共 {{ lineCount }} 条记录</span>
</demo-block>

### 只读

设置 `readonly` 后仍可选中和复制文本。

<demo-block>
	<el-input
		:rows="2"
		model-value="集合时间为周六上午 9 点，请提前 10 分钟签到。"
		type="textarea"
		readonly
	/>
</demo-block>

### 快捷操作

点击下方按钮，将总结模板追加到已有内容后。

<demo-block>
	<el-input
		v-model="summary"
		type="textarea"
		resize="none"
		placeholder="输入总结或插入模板"
	/>
	<el-button
		type="primary"
		link
		@click="summary += '活动内容：\n个人收获：\n改进建议：\n'"
		>插入总结模板</el-button
	>
</demo-block>

### 自适应高度

`autosize` 让输入框随内容增高。试着连续换行，超过六行后可在框内滚动。`word-limit-position` 将字数提示放在输入框外。

<demo-block>
	<el-input
		v-model="report"
		:autosize="{ minRows: 2, maxRows: 6 }"
		:maxlength="300"
		type="textarea"
		word-limit-position="outside"
		placeholder="每行输入一项活动安排"
		show-word-limit
	/>
</demo-block>

<script setup lang="ts">
import { computed, ref } from 'vue'
// 保留独立文本以对照占位、清空与字数计数。
const emptyText = ref('')
const filledText = ref('本周前往社区开展志愿服务并记录活动过程。')

// 记录与总结分别编辑，空行不计入记录数。
const notes = ref('第一天：确认路线。\n第二天：走访社区。')
const lineCount = computed(
	() => notes.value.split('\n').filter((line) => line.trim()).length
)
const summary = ref('')

// 预填两行，继续输入可观察自适应高度。
const report = ref('上午 9 点集合\n下午 2 点开展社区访谈')
</script>
