# 下拉菜单 Dropdown

将一组操作收纳到菜单中，点击或悬停时展开。

---

### 点击触发

点击按钮展开菜单，已禁用的选项不可执行。

<demo-block>
	<el-dropdown trigger="click">
		<el-button>
			<template #icon>
				<icon-caret-bottom />
			</template>
			展开操作菜单
		</el-button>
		<template #dropdown>
			<el-dropdown-menu>
				<el-dropdown-item> 查看任务详情 </el-dropdown-item>
				<el-dropdown-item>编辑实践信息</el-dropdown-item>
				<el-dropdown-item disabled>撤回提交</el-dropdown-item>
				<el-dropdown-item divided>导出实践记录</el-dropdown-item>
			</el-dropdown-menu>
		</template>
	</el-dropdown>
</demo-block>

### 悬停触发

将指针移到触发器上，通过分隔线区分不同操作。

<demo-block>
	<el-dropdown trigger="hover">
		<el-button type="primary" plain>更多操作</el-button>
		<template #dropdown>
			<el-dropdown-menu>
				<el-dropdown-item>实践任务</el-dropdown-item>
				<el-dropdown-item>实践记录</el-dropdown-item>
				<el-dropdown-item divided>我的积分</el-dropdown-item>
			</el-dropdown-menu>
		</template>
	</el-dropdown>
</demo-block>

### 分割按钮

在菜单中选择操作，再点击主按钮执行。

<demo-block>
	<div class="cp-row">
		<el-dropdown
			type="primary"
			trigger="click"
			split-button
			@click="lastAction = action"
			@command="action = $event"
		>
			<span>{{ action }}</span>
			<template #dropdown>
				<el-dropdown-menu>
					<el-dropdown-item
						v-for="item in actions"
						:key="item"
						:command="item"
						>{{ item }}</el-dropdown-item
					>
				</el-dropdown-menu>
			</template>
		</el-dropdown>
		<span class="cp-hint">{{
			lastAction ? '已执行：' + lastAction : '先选操作，再点左侧按钮'
		}}</span>
	</div>
</demo-block>

### 连续选择

关闭 `hide-on-click` 后，可连续勾选多个选项。

<demo-block>
	<el-dropdown
		:hide-on-click="false"
		trigger="click"
		@command="toggleColumn"
	>
		<el-button>显示列（{{ columns.length }}）</el-button>
		<template #dropdown>
			<el-dropdown-menu>
				<el-dropdown-item
					v-for="col in allColumns"
					:key="col"
					:command="col"
					>{{ col }}
					{{ columns.includes(col) ? '✓' : '' }}</el-dropdown-item
				>
			</el-dropdown-menu>
		</template>
	</el-dropdown>
</demo-block>

### 触发器插槽

使用文字链接作为触发器，选择后更新排序方式。

<demo-block>
	<el-dropdown trigger="click" @command="sort = $event">
		<el-link type="primary">
			{{ sort }}
			<template #icon>
				<el-icon><icon-caret-bottom /></el-icon>
			</template>
		</el-link>
		<template #dropdown>
			<el-dropdown-menu>
				<el-dropdown-item
					v-for="item in ['最新提交', '最早提交', '积分优先']"
					:key="item"
					:command="item"
					>{{ item }}</el-dropdown-item
				>
			</el-dropdown-menu>
		</template>
	</el-dropdown>
</demo-block>

### 菜单图标与命令回显

使用菜单项的 `icon` 插槽放置图标，`command` 事件统一处理选择。切换开关可禁用整个菜单。

<demo-block>
	<div class="cp-row">
		<el-switch v-model="locked" active-text="锁定操作" />
		<el-dropdown
			:disabled="locked"
			:show-arrow="false"
			placement="bottom-start"
			trigger="click"
			@command="chosen = $event"
		>
			<el-button :disabled="locked">文件操作</el-button>
			<template #dropdown>
				<el-dropdown-menu>
					<el-dropdown-item command="复制">
						<template #icon><icon-copy /></template>
						复制
					</el-dropdown-item>
					<el-dropdown-item command="下载">
						<template #icon><icon-download /></template>
						下载
					</el-dropdown-item>
				</el-dropdown-menu>
			</template>
		</el-dropdown>
		<span class="cp-hint">当前命令 {{ chosen || '未选择' }}</span>
	</div>
</demo-block>

### 可滚动菜单

`max-height` 限制菜单可见区域，展开后滚动选择月份。

<demo-block>
	<el-dropdown :max-height="160" trigger="click" @command="month = $event">
		<el-button>{{ month }} 月报表</el-button>
		<template #dropdown>
			<el-dropdown-menu>
				<el-dropdown-item v-for="n in 12" :key="n" :command="n">
					{{ n }} 月
				</el-dropdown-item>
			</el-dropdown-menu>
		</template>
	</el-dropdown>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'
import {
	CaretBottom as IconCaretBottom,
	DocumentCopy as IconCopy,
	Download as IconDownload
} from '@element-plus/icons-vue'

// 分割按钮选择命令后，由主按钮执行当前操作。
const actions = ['保存草稿', '保存副本', '提交审核']
const action = ref(actions[0])
const lastAction = ref('')
// 连续选择时更新可见列，排序条件由链接独立展示。
const allColumns = ['名称', '时间', '积分']
const columns = ref([...allColumns])
const sort = ref('最新提交')
// 切换菜单项的勾选状态并保持下拉面板打开。
const toggleColumn = (column: string) => {
	if (columns.value.includes(column))
		columns.value = columns.value.filter((item) => item !== column)
	else columns.value.push(column)
}

// 命令示例仅回显选择，不实际读写文件。
const locked = ref(false)
const chosen = ref('')
// 从年初开始选择报表月份。
const month = ref(1)
</script>
