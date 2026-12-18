// 分段选择器的值同时用作本地保存的主题标识。
export const THEME_OPTIONS = [
	{ label: '红色', value: 'red' },
	{ label: '蓝色', value: 'blue' },
	{ label: '自定义', value: 'custom' }
]
// 预览主题单独持久化，首次访问默认使用红色。
export const PREVIEW_THEME_CONFIG = {
	storageKey: 'component-preview-theme',
	initialValue: 'red',
	// 空映射让 VueUse 只管理蓝色和自定义主题类，保留页面原有的 light 和 dark 类。
	modes: {
		red: '',
		blue: 'element-plus-theme-blue',
		custom: 'element-plus-theme-custom',
		light: '',
		dark: ''
	}
} as const

// 组件清单按 Element Plus 文档分类，条目 id 对应同名的示例文件。
export const PREVIEW_GROUPS = [
	{
		id: 'basic',
		label: '基础组件',
		items: [
			{ id: 'button', label: '按钮', name: 'Button' },
			{ id: 'link', label: '链接', name: 'Link' },
			{ id: 'divider', label: '分隔线', name: 'Divider' },
			{ id: 'scrollbar', label: '滚动条', name: 'Scrollbar' }
		]
	},
	{
		id: 'form',
		label: '表单组件',
		items: [
			{ id: 'input', label: '输入框', name: 'Input' },
			{ id: 'textarea', label: '多行输入', name: 'Textarea' },
			{ id: 'input-number', label: '数字输入', name: 'InputNumber' },
			{ id: 'input-otp', label: '验证码输入', name: 'InputOtp' },
			{ id: 'input-tag', label: '标签输入', name: 'InputTag' },
			{ id: 'select', label: '选择器', name: 'Select' },
			{ id: 'cascader', label: '级联选择器', name: 'Cascader' },
			{ id: 'date-picker', label: '日期选择', name: 'DatePicker' },
			{ id: 'time-picker', label: '时间选择', name: 'TimePicker' },
			{ id: 'time-select', label: '时间下拉', name: 'TimeSelect' },
			{ id: 'segmented', label: '分段控制器', name: 'Segmented' },
			{ id: 'radio', label: '单选框', name: 'Radio' },
			{ id: 'checkbox', label: '复选框', name: 'Checkbox' },
			{ id: 'switch', label: '开关', name: 'Switch' },
			{ id: 'slider', label: '滑块', name: 'Slider' },
			{ id: 'color-picker', label: '颜色选择器', name: 'ColorPicker' }
		]
	},
	{
		id: 'data',
		label: '数据展示',
		items: [
			{ id: 'table', label: '表格', name: 'Table' },
			{ id: 'pagination', label: '分页', name: 'Pagination' },
			{ id: 'tag', label: '标签', name: 'Tag' },
			{ id: 'tree', label: '树形控件', name: 'Tree' },
			{ id: 'progress', label: '进度条', name: 'Progress' },
			{ id: 'skeleton', label: '骨架屏', name: 'Skeleton' }
		]
	},
	{
		id: 'nav',
		label: '导航组件',
		items: [
			{ id: 'tabs', label: '标签页', name: 'Tabs' },
			{ id: 'dropdown', label: '下拉菜单', name: 'Dropdown' }
		]
	},
	{
		id: 'feedback',
		label: '反馈组件',
		items: [
			{ id: 'message', label: '消息提示', name: 'Message' },
			{ id: 'notification', label: '通知', name: 'Notification' },
			{ id: 'dialog', label: '对话框', name: 'Dialog' },
			{ id: 'drawer', label: '抽屉', name: 'Drawer' },
			{ id: 'popconfirm', label: '气泡确认框', name: 'Popconfirm' },
			{ id: 'popover', label: '气泡卡片', name: 'Popover' },
			{ id: 'tooltip', label: '文字提示', name: 'Tooltip' }
		]
	}
] as const

// 目录和预览卡片共用的组件信息。
export type PreviewItem = (typeof PREVIEW_GROUPS)[number]['items'][number]
