# 分页 Pagination

将较长的数据列表分成多页，支持翻页、跳转和调整每页条数。

---

### 第一页

当前处于第一页时，上一页按钮自动禁用。

<demo-block>
	<el-pagination
		v-model:current-page="firstPage"
		:total="96"
		:pager-count="5"
		layout="prev, pager, next"
	/>
</demo-block>

### 最后一页

到达最后一页时，下一页按钮自动禁用。

<demo-block>
	<el-pagination
		v-model:current-page="lastPage"
		:total="96"
		:pager-count="5"
		layout="prev, pager, next"
	/>
</demo-block>

### 总数、每页条数和跳转

使用 `layout` 组合总条数、每页条数和跳转输入框。

<demo-block>
	<el-pagination
		v-model:current-page="detailPage"
		v-model:page-size="pageSize"
		:total="96"
		:page-sizes="[10, 20, 30]"
		layout="total, sizes, jumper"
	/>
</demo-block>

### 快速翻页

将指针移到省略号上显示双箭头，点击可跨页跳转。

<demo-block>
	<el-pagination
		v-model:current-page="middlePage"
		:total="200"
		:pager-count="5"
		layout="prev, pager, next"
	/>
</demo-block>

### 整体禁用

设置 `disabled` 后，每页条数和跳转控件也会禁用。

<demo-block>
	<el-pagination
		v-model:current-page="disabledPage"
		v-model:page-size="disabledPageSize"
		:total="96"
		:page-sizes="[10, 20, 30]"
		layout="total, sizes, jumper"
		disabled
	/>
</demo-block>

### 默认插槽

通过默认插槽显示当前页与总页数。

<demo-block>
	<el-pagination
		v-model:current-page="briefPage"
		:total="80"
		layout="prev, slot, next"
	>
		<span class="cp-hint">第 {{ briefPage }} / 8 页</span>
	</el-pagination>
</demo-block>

### 文字翻页

通过 `prev-text` 和 `next-text` 将箭头替换为文字。

<demo-block>
	<el-pagination
		v-model:current-page="textPage"
		:total="45"
		prev-text="上一组"
		next-text="下一组"
		layout="prev, pager, next"
	/>
</demo-block>

### 背景与自定义翻页图标

`background` 为页码添加背景。通过 `prev-icon` 和 `next-icon` 将翻页控件换成左右箭头。

<demo-block>
	<el-pagination
		v-model:current-page="iconPage"
		:page-count="5"
		:prev-icon="IconBack"
		:next-icon="IconNext"
		layout="prev, pager, next"
		background
	/>
</demo-block>

### 只有一页时隐藏

启用 `hide-on-single-page` 后，记录数不超过每页条数时会自动隐藏分页器。切换开关对比两种结果。

<demo-block>
	<div class="cp-row">
		<el-switch v-model="onlyMine" active-text="仅看我的记录" />
		<span class="cp-hint">共 {{ onlyMine ? 6 : 26 }} 条</span>
		<el-pagination
			:total="onlyMine ? 6 : 26"
			:page-size="10"
			layout="prev, pager, next"
			hide-on-single-page
		/>
	</div>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
import { Back as IconBack, Right as IconNext } from '@element-plus/icons-vue'
// 同时呈现两个边界页，直接比较前后翻页按钮的禁用态。
const firstPage = ref(1)
const lastPage = ref(10)
// 跳转与每页条数共用独立分页状态。
const detailPage = ref(2)
const pageSize = ref(10)
// 从中间页开始，同时展示前后两个快速翻页按钮。
const middlePage = ref(10)
// 即使禁用也保留双向绑定，满足分页器对受控页码和条数的契约。
const disabledPage = ref(2)
const disabledPageSize = ref(10)

// 自定义页码与文字翻页分别维护当前页。
const briefPage = ref(3)
const textPage = ref(2)

// 自定义图标示例从中间页开始，筛选示例根据记录数自动隐藏。
const iconPage = ref(3)
const onlyMine = ref(false)
</script>
