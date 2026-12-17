<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">基础单选</span>
			<el-radio-group v-model="format">
				<el-radio value="individual">个人</el-radio>
				<el-radio value="team">小组</el-radio>
				<el-radio value="class">班级</el-radio>
			</el-radio-group>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">按钮样式</span>
			<el-radio-group v-model="format">
				<el-radio-button value="individual">个人</el-radio-button>
				<el-radio-button value="team">小组</el-radio-button>
				<el-radio-button value="class">班级</el-radio-button>
			</el-radio-group>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">带边框</span>
			<el-radio-group v-model="borderValue">
				<el-radio value="public" border>公开</el-radio>
				<el-radio value="private" border>仅组内</el-radio>
			</el-radio-group>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">禁用 · 选中和未选中</span>
			<el-radio-group model-value="individual" disabled>
				<el-radio value="individual">个人</el-radio>
				<el-radio value="team">小组</el-radio>
			</el-radio-group>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">默认插槽 · 参与方式与地点</span>
			<el-radio-group v-model="delivery">
				<el-radio value="online">
					<template #default
						>线上 <span class="cp-hint">（视频会议）</span></template
					>
				</el-radio>
				<el-radio value="offline">
					<template #default
						>现场 <span class="cp-hint">（报告厅）</span></template
					>
				</el-radio>
			</el-radio-group>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">部分禁用 · 已满的场次不可选</span>
			<el-radio-group v-model="session">
				<el-radio-button value="上午">上午</el-radio-button>
				<el-radio-button value="下午">下午</el-radio-button>
				<el-radio-button value="晚间（已满）" disabled
					>晚间（已满）</el-radio-button
				>
			</el-radio-group>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">其他选项 · 补充自定义内容</span>
			<el-radio-group v-model="source">
				<el-radio value="公告">公告</el-radio>
				<el-radio value="推荐">推荐</el-radio>
				<el-radio value="其他">其他</el-radio>
			</el-radio-group>
			<el-input
				v-if="source === '其他'"
				v-model="detail"
				placeholder="填写消息来源"
				clearable
			/>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// 基础单选、按钮样式、带边框与禁用状态。
const format = ref('individual')
const borderValue = ref('public')

// 参与方式、场次和消息来源分别选择，切换来源时保留自填内容。
const delivery = ref('online')
const session = ref('上午')
const source = ref('其他')
const detail = ref('')
</script>
