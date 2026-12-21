# 数字输入 InputNumber

通过键盘或步进按钮输入数值，可限制范围、步长和小数位数。

---

### 基本用法

点击两侧的加减按钮调整人数。

<demo-block>
	<el-input-number v-model="participants" :min="1" :max="20" />
</demo-block>

### 右侧按钮

将 `controls-position` 设为 `right`，到达上下限时对应按钮会禁用。

<demo-block>
	<el-input-number
		v-model="rightParticipants"
		:min="1"
		:max="20"
		controls-position="right"
	/>
</demo-block>

### 禁用 · 两侧按钮

设置 `disabled` 后，输入和步进操作都会禁用。

<demo-block>
	<el-input-number :model-value="6" disabled />
</demo-block>

### 禁用 · 右侧按钮

禁用时仍保留右侧的步进按钮。

<demo-block>
	<el-input-number :model-value="6" controls-position="right" disabled />
</demo-block>

### 小数精度

配合 `precision` 和 `step`，每次增加或减少半小时。

<demo-block>
	<div class="cp-row">
		<el-input-number
			v-model="hours"
			:min="0"
			:max="24"
			:step="0.5"
			:precision="1"
		/>
		<span class="cp-hint">小时</span>
	</div>
</demo-block>

### 严格步进

使用 `step-strictly` 将人数限制为 5 的倍数。

<demo-block>
	<div class="cp-row">
		<el-input-number
			v-model="capacity"
			:min="5"
			:max="50"
			:step="5"
			step-strictly
		/>
		<span class="cp-hint">{{ capacity ? capacity / 5 : 0 }} 组</span>
	</div>
</demo-block>

### 前后缀插槽

通过 `prefix` 和 `suffix` 插槽显示货币符号和单位。

<demo-block>
	<el-input-number
		v-model="cost"
		:controls="false"
		:min="0"
		:precision="2"
		placeholder="输入预算"
	>
		<template #prefix>¥</template>
		<template #suffix>元</template>
	</el-input-number>
</demo-block>

### 自定义步进按钮

用 `decrease-icon` 和 `increase-icon` 标出每次调整的数量。清空并失去焦点后，`value-on-clear` 将数量恢复到最小值。

<demo-block>
	<el-input-number
		v-model="seats"
		:min="5"
		:max="50"
		:step="5"
		value-on-clear="min"
		step-strictly
	>
		<template #decrease-icon>−5</template>
		<template #increase-icon>+5</template>
	</el-input-number>
</demo-block>

### 只读与对齐

对比只读与可编辑的金额。隐藏步进按钮后，使用 `align` 让数字靠右对齐。

<demo-block>
	<div class="cp-row">
		<el-input-number
			:model-value="1200"
			:controls="false"
			align="right"
			readonly
		/>
		<el-input-number
			v-model="payment"
			:controls="false"
			:min="0"
			:precision="2"
			align="right"
			disabled-scientific
		/>
	</div>
</demo-block>

### 金额显示与数值解析

`formatter` 添加千位分隔符，`parser` 在输入时移除逗号。试着把金额改成 20000，下方仍会显示未格式化的数值。

<demo-block>
	<div class="cp-row">
		<el-input-number
			v-model="fund"
			:formatter="formatFund"
			:parser="parseFund"
			:min="0"
			:controls="false"
			:precision="0"
			inputmode="numeric"
		/>
		<span class="cp-hint">金额 {{ fund ?? '未填写' }}</span>
	</div>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
// 两种按钮布局独立维护人数，可输入边界值检查增加和减少按钮的禁用态。
const participants = ref(12)
const rightParticipants = ref(1)

// 工时、分组人数与预算各自使用不同的步长和精度。
const hours = ref(1.5)
const capacity = ref(15)
const cost = ref(128.5)

// 座位按组分配，付款金额独立编辑。
const seats = ref(15)
const payment = ref(360)

// 经费按整数元保存，输入框内显示千位分隔符。
const fund = ref(12500)
// 为整数金额添加分隔符。
const formatFund = (value: string) => value.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
// 去掉展示用逗号后，由数字输入框完成数值转换。
const parseFund = (value: string) => value.replace(/,/g, '')
</script>
