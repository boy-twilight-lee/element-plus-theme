# 颜色选择器 ColorPicker

从色板中选择颜色，支持透明度、预设色和多种颜色格式。

---

### 基础选色

点击色块打开选色面板，确认后更新颜色。

<demo-block>
	<div class="cp-row">
		<el-color-picker v-model="color" />
		<span class="cp-hint">{{ color || '未选择' }}</span>
	</div>
</demo-block>

### 透明度和预设色

开启 `show-alpha` 调整透明度，使用 `predefine` 提供常用颜色。

<demo-block>
	<div class="cp-row">
		<el-color-picker v-model="overlay" :predefine="predefine" show-alpha />
		<span class="cp-hint">{{ overlay || '未选择' }}</span>
	</div>
</demo-block>

### 禁用

设置 `disabled` 后只能查看当前颜色。

<demo-block>
	<el-color-picker :model-value="predefine[0]" disabled />
</demo-block>

### 实时预览

选择不同颜色，观察预览文字的变化。

<demo-block>
	<div class="cp-row">
		<el-color-picker v-model="textColor" :predefine="predefine" />
		<span :style="{ color: textColor || undefined }">社区志愿服务</span>
	</div>
</demo-block>

### RGB 格式

设置 `color-format` 后，选中的颜色以 RGB 格式输出。

<demo-block>
	<div class="cp-row">
		<el-color-picker v-model="rgb" color-format="rgb" />
		<span class="cp-hint">{{ rgb || '未选择' }}</span>
	</div>
</demo-block>

### 清空与恢复

清空当前选择后，可以恢复预设的主色。

<demo-block>
	<div class="cp-row">
		<el-color-picker v-model="brand" />
		<el-button type="primary" link @click="brand = predefine[0]"
			>恢复主色</el-button
		>
		<el-button link @click="brand = null">清空颜色</el-button>
	</div>
</demo-block>

### 清空行为与空值

左侧选择器关闭了 `clearable`。右侧使用 `value-on-clear=""`，点击清空后，表单保存空字符串。

<demo-block>
	<div class="cp-row">
		<el-color-picker v-model="fixedColor" :clearable="false" />
		<el-color-picker v-model="resetColor" value-on-clear="" clearable />
		<span class="cp-hint">右侧绑定值 {{ JSON.stringify(resetColor) }}</span>
	</div>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
// 预设色取主题常用色值。
const predefine = ['#a61b2b', '#d08a1e', '#4a9e5c', '#557ca7', '#8c7a72']
// 分别演示十六进制色值与带透明度的颜色。
const color = ref(predefine[0])
const overlay = ref('rgba(85, 124, 167, 0.65)')

// 实时文字、RGB 输出和可恢复的预设色互不影响。
const textColor = ref(predefine[3])
const rgb = ref('rgb(74, 158, 92)')
const brand = ref<string | null>(predefine[0])

// 两个选色器分别演示禁止清空与清空后的空字符串。
const fixedColor = ref('#a61b2b')
const resetColor = ref('#008060')
</script>
