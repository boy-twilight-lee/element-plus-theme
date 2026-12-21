# 滚动条 Scrollbar

在有限的空间内滚动浏览内容，可控制滚动条的显示和当前位置。

---

### 纵向滚动

设置 `always` 后，即使指针移出也会显示滚动条。

<demo-block>
	<el-scrollbar height="156px" always>
		<div v-for="item in 18" :key="item" class="cp-task">
			实践任务 {{ item }}
		</div>
	</el-scrollbar>
</demo-block>

### 横向滚动

内容宽度超过容器时，可横向滚动查看其余月份。

<demo-block>
	<el-scrollbar>
		<div class="cp-months">
			<div v-for="month in 12" :key="month" class="cp-month">
				{{ month }} 月
			</div>
		</div>
	</el-scrollbar>
</demo-block>

### 动态列表

追加签到记录，列表高度超过 `max-height` 后开始滚动。

<demo-block>
	<div class="cp-row">
		<el-button @click="count += 3">增加 3 条</el-button>
		<el-button @click="count = 2">恢复 2 条</el-button>
		<span class="cp-hint">共 {{ count }} 条</span>
	</div>
	<el-scrollbar max-height="144px">
		<div v-for="n in count" :key="n" class="cp-task">签到记录 {{ n }}</div>
	</el-scrollbar>
</demo-block>

### 定位滚动

使用 `setScrollTop` 快速跳到第一条或最后一条记录。

<demo-block>
	<div class="cp-row">
		<el-button @click="list?.setScrollTop(0)">回到首条</el-button>
		<el-button @click="scrollToEnd">前往末条</el-button>
	</div>
	<el-scrollbar ref="list" height="120px">
		<div v-for="n in 20" :key="n" class="cp-task">活动记录 {{ n }}</div>
	</el-scrollbar>
</demo-block>

### 滚动事件

监听 `scroll` 事件，实时显示距顶部的像素数。

<demo-block>
	<span class="cp-hint">距顶部 {{ offset }} px</span>
	<el-scrollbar
		height="120px"
		@scroll="offset = Math.round($event.scrollTop)"
	>
		<div v-for="n in 12" :key="n" class="cp-task">审核记录 {{ n }}</div>
	</el-scrollbar>
</demo-block>

### 滚动到底部加载更多

`distance` 设置接近边界的距离，监听 `end-reached` 只在滚动到底部时追加下一批，最多展示 24 条。

<demo-block>
	<el-scrollbar
		:distance="8"
		height="148px"
		@end-reached="loadMore"
	>
		<div v-for="n in loaded" :key="n" class="cp-task">签到编号 {{ n }}</div>
	</el-scrollbar>
	<span class="cp-hint">已显示 {{ loaded }} / 24 条</span>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
import { ScrollbarInstance } from 'element-plus'

// 展示内容增长、手动定位及实时滚动距离。
const count = ref(2)
const list = ref<ScrollbarInstance>()
const offset = ref(0)
// 按实际内容高度定位末条，避免依赖列表行高。
const scrollToEnd = () => {
	const wrap = list.value?.wrapRef
	if (wrap) wrap.scrollTop = wrap.scrollHeight
}

// 每批追加八条签到记录，到达底部时检查是否还有下一批。
const loaded = ref(8)
// 忽略顶部和水平方向的边界事件。
const loadMore = (direction: string) => {
	if (direction === 'bottom' && loaded.value < 24) loaded.value += 8
}
</script>

<style lang="less" scoped>
.cp-task,
.cp-month {
	padding: 8px 12px;
	background-color: var(--el-fill-color-light);
	border-radius: var(--el-border-radius-small);
}
.cp-task {
	& + .cp-task {
		margin-top: 6px;
	}
}
.cp-months {
	width: max-content;
	padding-bottom: 10px;
	display: flex;
	gap: 8px;
	.cp-month {
		width: 84px;
		text-align: center;
	}
}
</style>
