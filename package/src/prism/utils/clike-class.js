var clikeClass = () => ({
	pattern: /(?=\S)(?<=\b(?:class|extends|implements|instanceof|interface|new|trait)\s+(?!\s)|\bcatch\s+\()[\\\w.]+/i,
	inside: {
		'punctuation': /[\\.]/
	}
});

export { clikeClass }
