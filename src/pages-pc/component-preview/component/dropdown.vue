<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">点击触发 · 带图标与禁用项</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">悬停触发 · 带分组选项</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">分割按钮 · 切换默认操作</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">连续选择 · 点击后保持展开</span>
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
		</div>
		<div class="cp-cell">
			<span class="cp-caption">触发器插槽 · 链接切换排序</span>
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
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CaretBottom as IconCaretBottom } from '@element-plus/icons-vue'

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
</script>
