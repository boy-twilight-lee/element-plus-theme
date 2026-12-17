<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">点击触发 · 带图标与禁用项</span>
			<el-dropdown trigger="click">
				<el-button>
					展开操作菜单
					<el-icon><icon-caret-bottom /></el-icon>
				</el-button>
				<template #dropdown>
					<el-dropdown-menu>
						<el-dropdown-item>
							<el-icon>
								<icon-document />
							</el-icon>
							查看任务详情
						</el-dropdown-item>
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
	</div>
</template>

<script setup lang="ts">
import {
	CaretBottom as IconCaretBottom,
	Document as IconDocument
} from '@element-plus/icons-vue'
// 点击与悬停两种触发方式，展示图标、禁用与分组分隔线。
</script>
