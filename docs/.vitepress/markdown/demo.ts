import { readFileSync } from 'node:fs'
import ts from 'typescript'
import { compileTemplate } from 'vue/compiler-sfc'
import { camelize, capitalize } from 'vue'

// 复制时带上模板用到的公共布局样式，与页面采用同一份 Less。
const sharedStyles = readFileSync(
	new URL('../theme/styles/examples.less', import.meta.url),
	'utf8'
)
	.trim()
	.split(/\r?\n(?=\.cp-)/)

// 从模板引用追溯当前示例用到的页面变量、事件和具名导入。
function getScript(template: string, file: ts.SourceFile) {
	const { code } = compileTemplate({
		source: template,
		filename: 'demo.vue',
		id: 'demo'
	})
	const used = new Set(
		Array.from(code.matchAll(/_ctx\.(\w+)/g), (match) => match[1])
	)
	// 标签名与模板引用不会全部出现在编译后的上下文访问中。
	for (const match of template.matchAll(/<([\w-]+)/g)) {
		used.add(capitalize(camelize(match[1])))
	}
	for (const match of template.matchAll(/\bref="(\w+)"/g)) used.add(match[1])

	// 保留生命周期清理逻辑，迭代补全处理函数间的间接依赖。
	const selected = new Set<ts.Statement>()
	let count
	do {
		count = used.size
		for (const node of file.statements) {
			if (ts.isImportDeclaration(node) || selected.has(node)) continue
			if (
				ts.isVariableStatement(node) &&
				!node.declarationList.declarations.some((decl) =>
					used.has(decl.name.getText(file))
				)
			)
				continue
			selected.add(node)
			for (const name of node.getText(file).match(/\b\w+\b/g) ?? []) {
				used.add(name)
			}
		}
	} while (used.size !== count)

	// 按页面声明顺序输出，省略不需要脚本的静态示例。
	const lines: string[] = []
	for (const node of file.statements) {
		if (ts.isImportDeclaration(node)) {
			const bindings = node.importClause?.namedBindings
			if (bindings && ts.isNamedImports(bindings)) {
				const names = bindings.elements
					.filter((item) => used.has(item.name.text))
					.map((item) => item.getText(file))
				if (names.length) {
					lines.push(
						`import { ${names.join(', ')} } from ${node.moduleSpecifier.getText(file)}`
					)
				}
			}
		} else if (selected.has(node)) {
			lines.push(node.getFullText(file).trim())
		}
	}
	return lines.length
		? `\n\n<script setup lang="ts">\n${lines.join('\n')}\n</script>`
		: ''
}

// Markdown 只维护一份可交互模板，构建时为每个示例追加独立的 Vue 源码插槽。
export function renderDemos(markdown: string) {
	if (!markdown.includes('<demo-block>')) return markdown
	const script =
		markdown.match(/<script setup lang="ts">([\s\S]*?)<\/script>/)?.[1] ?? ''
	const file = ts.createSourceFile('demo.ts', script, ts.ScriptTarget.Latest)
	const style = markdown
		.match(/<style lang="less" scoped>([\s\S]*?)<\/style>/)?.[1]
		.trim()
	return markdown.replace(
		/^<demo-block>\r?\n([\s\S]*?)\r?\n<\/demo-block>/gm,
		(_, template: string) => {
			const source = `<template>\n${template}\n</template>${getScript(template, file)}`
			const rules = sharedStyles.filter((rule) =>
				template.includes(rule.slice(1, rule.indexOf(' ')))
			)
			if (
				style &&
				Array.from(style.matchAll(/\.(cp-[\w-]+)/g)).some((match) =>
					template.includes(match[1])
				)
			) {
				rules.push(style)
			}
			const styles = rules.length
				? `\n\n<style lang="less" scoped>\n${rules.join('\n')}\n</style>`
				: ''
			return [
				'<demo-block>',
				template,
				'<template #source>',
				'',
				'```vue',
				source + styles,
				'```',
				'',
				'</template>',
				'</demo-block>'
			].join('\n')
		}
	)
}
