import { createEffect, on } from "solid-js"
import { Extension } from "../types"
import { template as _template } from "solid-js/web"
import { getIndentGuides } from "prism-code-editor/guides"

const template = /* @__PURE__ */ _template(
	"<div class=guide-indents style=inset-inline:var(--padding-left)auto;bottom:auto>\t",
)

const indentTemplate = /* @__PURE__ */ _template(
	"<div style=width:1px;position:absolute;background:var(--pce-guide-indent)>",
)

/** Extension adding indent guides to an editor. Does not work with word wrap. */
const indentGuides = (): Extension => editor => {
	let prevLength = 0
	let lineIndentMap: number[] = []
	let active: HTMLDivElement | undefined

	const container = template() as HTMLElement
	const lines: HTMLDivElement[] = []
	const indents: number[][] = []

	createEffect(
		on(
			() =>
				[
					editor.value,
					editor.props.tabSize || 2,
					editor.props.wordWrap,
					editor.selection(),
				] as const,
			([value, tabSize, wordWrap], prev) => {
				if (!wordWrap && !(prev && value == prev[0] && tabSize == prev[1])) {
					lineIndentMap = []
					const newIndents = getIndentGuides(value, tabSize)
					const l = newIndents.length

					for (let i = 0, prev: number[] = [], next = newIndents[0]; next; i++) {
						const style = (lines[i] ||= indentTemplate() as HTMLDivElement).style
						const [top, left, height] = next
						const old = indents[i]

						next = newIndents[i + 1]

						if (top != old?.[0]) style.top = top + "00%"
						if (left != old?.[1]) style.insetInlineStart = left + "00%"
						if (height != old?.[2]) style.height = height + "00%"

						const isSingleIndent = prev[0] != top && next?.[0] != top
						const isSingleOutdent =
							prev[0] + prev[1] != top + height && next?.[0] + next?.[1] != top + height

						for (let j = -isSingleIndent, l = height + (isSingleOutdent as any); j < l; j++)
							lineIndentMap[j + top] = i

						prev = indents[i] = newIndents[i]
					}

					for (let i = l; i < prevLength; ) lines[i++].remove()
					container.append(...lines.slice(prevLength, (prevLength = l)))
				}

				const newActive = lines[lineIndentMap[editor.activeLine - 1]]

				if (newActive != active) {
					if (active) active.className = ""
					if (newActive) newActive.className = "active-indent"
					active = newActive
				}

				container.style.display = wordWrap ? "none" : ""
			},
		),
	)

	return container
}

export { getIndentGuides, indentGuides }
