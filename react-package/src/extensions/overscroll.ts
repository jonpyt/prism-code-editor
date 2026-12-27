import { useEffect } from "react"
import { PrismEditor } from "../types"
import { getStyleValue } from "../utils/other"

/** Hook that allows the user to scroll past the last line. */
export const useOverscroll = (editor: PrismEditor) => {
	useEffect(() => {
		const wrapper = editor.wrapper!
		const container = editor.container!
		const observer = new ResizeObserver(() => {
			wrapper.style.paddingBottom = `${
				container.clientHeight -
				getStyleValue(wrapper, "marginBottom") -
				getStyleValue(wrapper, "lineHeight")
			}px`
		})
		observer.observe(container)

		return () => observer.disconnect()
	}, [])
}
