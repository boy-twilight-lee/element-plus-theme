<template>
	<div class="cp-stack">
		<div class="cp-cell">
			<span class="cp-caption">四个方向</span>
			<div class="cp-row">
				<el-tooltip content="顶部提示" placement="top">
					<el-button>上</el-button>
				</el-tooltip>
				<el-tooltip content="底部提示" placement="bottom">
					<el-button>下</el-button>
				</el-tooltip>
				<el-tooltip content="左侧提示" placement="left">
					<el-button>左</el-button>
				</el-tooltip>
				<el-tooltip content="右侧提示" placement="right">
					<el-button>右</el-button>
				</el-tooltip>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">主题 · dark / light</span>
			<div class="cp-row">
				<el-tooltip content="深色主题提示" effect="dark">
					<el-button>深色</el-button>
				</el-tooltip>
				<el-tooltip content="浅色主题提示" effect="light">
					<el-button>浅色</el-button>
				</el-tooltip>
			</div>
		</div>
		<div class="cp-cell">
			<span class="cp-caption">长文本换行 · 延迟显示</span>
			<el-tooltip
				content="提交后可在实践记录中查看审核进度与积分发放情况，请确保材料完整。"
				placement="top"
				:show-after="300"
			>
				<el-button type="primary" plain>悬停查看长提示</el-button>
			</el-tooltip>
		</div>
	</div>
</template>
