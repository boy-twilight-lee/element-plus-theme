import { createApp } from 'vue'
import 'element-plus/dist/index.css'
import '/theme/preview.less'
import ComponentPreview from '@/pages-pc/component-preview'

// 独立预览直接挂载组件目录，无需路由和登录环境。
createApp(ComponentPreview).mount('#app')
