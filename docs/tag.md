# 标签 Tag

用简短的文字和颜色标记内容的分类、属性或状态。

---

### 标签效果

使用 `effect` 切换浅色填充、深色填充和描边效果。

<demo-block>
	<div v-for="effect in effects" :key="effect.value">
		<span class="cp-hint">{{ effect.label }}</span>
		<div class="cp-row">
			<el-tag
				v-for="status in statuses"
				:key="status.type"
				:type="status.type"
				:effect="effect.value"
			>
				{{ status.label }}
			</el-tag>
		</div>
	</div>
</demo-block>

### 圆形边角与边框高亮

使用 `round` 设置圆角，使用 `hit` 强调标签边框。

<demo-block>
	<div class="cp-row">
		<el-tag round>社区服务</el-tag>
		<el-tag hit>文化调研</el-tag>
		<el-tag round hit>校园讲解</el-tag>
	</div>
</demo-block>

### 可关闭

点击关闭图标移除标签，也可恢复初始列表。

<demo-block>
	<div class="cp-row">
		<el-tag
			v-for="(skill, index) in skills"
			:key="skill"
			closable
			@close="skills.splice(index, 1)"
		>
			{{ skill }}
		</el-tag>
		<span v-if="!skills.length" class="cp-hint">暂无标签</span>
		<el-button
			v-if="skills.length < initialSkills.length"
			type="primary"
			link
			@click="skills = [...initialSkills]"
		>
			恢复标签
		</el-button>
	</div>
</demo-block>

### 自定义背景与关闭动画

使用 `color` 传入自定义背景色，`disable-transitions` 可关闭标签的过渡动画。点击标签右侧的关闭图标试一试。

<demo-block>
	<div class="cp-row">
		<el-switch v-model="skipMotion" active-text="关闭动画" />
		<el-tag
			v-if="showTopic"
			:disable-transitions="skipMotion"
			color="#eef4ff"
			closable
			@close="showTopic = false"
		>
			科普活动
		</el-tag>
		<el-button v-else type="primary" link @click="showTopic = true">添加标签</el-button>
	</div>
</demo-block>

<script setup lang="ts">
import { ref } from 'vue'

// 三种标签效果使用相同的活动状态，方便对照不同主题的配色。
const effects = [
	{ value: 'light', label: '浅色填充' },
	{ value: 'dark', label: '深色填充' },
	{ value: 'plain', label: '描边' }
] as const
const statuses = [
	{ type: 'primary', label: '报名中' },
	{ type: 'success', label: '已通过' },
	{ type: 'info', label: '已结束' },
	{ type: 'warning', label: '待审核' },
	{ type: 'danger', label: '未通过' }
] as const
// 保留初始技能列表，方便恢复已移除的标签。
const initialSkills = ['摄影', '剪辑', '文案']
const skills = ref([...initialSkills])

// 对比同一个标签在开启和关闭动画时的表现。
const skipMotion = ref(false)
const showTopic = ref(true)
</script>
