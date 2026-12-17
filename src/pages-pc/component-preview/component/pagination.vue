<template>
	<el-form label-position="top">
		<el-form-item label="第一页 · 上一页禁用">
			<el-pagination
				v-model:current-page="firstPage"
				:total="96"
				:pager-count="5"
				layout="prev, pager, next"
			/>
		</el-form-item>
		<el-form-item label="最后一页 · 下一页禁用">
			<el-pagination
				v-model:current-page="lastPage"
				:total="96"
				:pager-count="5"
				layout="prev, pager, next"
			/>
		</el-form-item>
		<el-form-item label="总数、每页条数和跳转">
			<el-pagination
				v-model:current-page="detailPage"
				v-model:page-size="pageSize"
				:total="96"
				:page-sizes="[10, 20, 30]"
				layout="total, sizes, jumper"
			/>
		</el-form-item>
		<el-form-item label="省略页码 · 当前页居中">
			<el-pagination
				v-model:current-page="middlePage"
				:total="200"
				:pager-count="5"
				layout="prev, pager, next"
			/>
		</el-form-item>
		<el-form-item label="整体禁用 · 总数、条数和跳转">
			<el-pagination
				v-model:current-page="disabledPage"
				v-model:page-size="disabledPageSize"
				:total="96"
				:page-sizes="[10, 20, 30]"
				layout="total, sizes, jumper"
				disabled
			/>
		</el-form-item>
		<el-form-item label="默认插槽 · 自定义页码说明">
			<el-pagination
				v-model:current-page="briefPage"
				:total="80"
				layout="prev, slot, next"
			>
				<span class="cp-hint">第 {{ briefPage }} / 8 页</span>
			</el-pagination>
		</el-form-item>
		<el-form-item label="文字翻页 · 上一组和下一组">
			<el-pagination
				v-model:current-page="textPage"
				:total="45"
				prev-text="上一组"
				next-text="下一组"
				layout="prev, pager, next"
			/>
		</el-form-item>
		<el-form-item label="背景页码 · 联动当前记录范围">
			<el-pagination
				v-model:current-page="rangePage"
				:total="53"
				layout="prev, pager, next"
				background
			/>
			<span class="cp-hint"
				>当前显示第 {{ (rangePage - 1) * 10 + 1 }} 至
				{{ Math.min(rangePage * 10, 53) }} 条</span
			>
		</el-form-item>
	</el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 同时呈现两个边界页，直接比较前后翻页按钮的禁用态。
const firstPage = ref(1)
const lastPage = ref(10)
// 跳转与每页条数共用独立分页状态。
const detailPage = ref(2)
const pageSize = ref(10)
// 中间页用于比较选中、悬停与省略按钮。
const middlePage = ref(10)
// 即使禁用也保留双向绑定，满足分页器对受控页码和条数的契约。
const disabledPage = ref(2)
const disabledPageSize = ref(10)

// 分别体验自定义页码、文字翻页和末页不足十条的情况。
const briefPage = ref(3)
const textPage = ref(2)
const rangePage = ref(6)
</script>
