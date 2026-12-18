import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import less from 'less'

// 限定可构建的主题，避免从参数读取任意路径。
const color = process.argv[2]
const themes = ['red', 'blue', 'custom']
if (!themes.includes(color)) {
	throw new Error(`请选择主题（${themes.join('、')}）`)
}

// 内联色阶方法，让成品只依赖同级的 icons 目录。
const source = new URL('../theme/', import.meta.url)
const target = new URL(`../dist/${color}/`, import.meta.url)
const variables = readFileSync(new URL(`var-${color}.less`, source), 'utf8')
const palette = readFileSync(new URL('palette.less', source), 'utf8')
const reset = readFileSync(new URL('element-plus.less', source), 'utf8')
const theme =
	variables.replace("@import './palette.less';", palette.trimEnd()) + reset
const entry = new URL('element-plus.less', target)

// 在写入前校验最终拼出的 Less，避免发布无法编译的主题。
try {
	await less.render(theme, { filename: fileURLToPath(entry) })
} catch (error) {
	throw new Error(`${color} 主题编译失败，${error.message}`, { cause: error })
}
mkdirSync(target, { recursive: true })
cpSync(new URL('icons/', source), new URL('icons/', target), {
	recursive: true
})
writeFileSync(entry, theme)
