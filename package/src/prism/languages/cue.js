import { languages } from '../core.js';
import { re } from '../utils/shared.js';

// https://cuelang.org/docs/references/spec/

var expression = {
	pattern: /[\s\S]+/
}

expression.inside = languages.cue = {
	'comment': /\/\/.*/,
	'string-literal': {
		pattern: re(`(?<![\\\\#"'])(#*)(?:"""(?:[^\\\\"]|"(?!""\\1)|<0>)*"""|'''(?:[^\\\\']|'(?!''\\1)|<0>)*'''|"(?:[^\\\\\n"]|"(?!\\1)|<0>)*"|'(?:[^\\\\\n']|'(?!\\1)|<0>)*')(?!["'])\\1`, [/\\(?:(?!\1)|\1(?:[^()\n]|\([^()]*\)))/.source], 'g'),
		inside: {
			// I'm using dirty hack here. We have to know the number hashes at the start of the string somehow,
			// but we can't look back. So instead, we will use a lookahead, go to the end of the string, and
			// capture the hashes at the end of the string.
			'escape': {
				pattern: /(?=[\s\S]*["'](#*)$)\\\1(?:U[a-fA-F\d]{1,8}|u[a-fA-F\d]{1,4}|x[a-fA-F\d]{1,2}|\d{2,3}|[^(])/g,
				alias: 'string'
			},
			'interpolation': {
				pattern: /(?=[\s\S]*["'](#*)$)\\\1\([^()]*\)/g,
				inside: {
					'punctuation': /^\\#*\(|\)$/,
					'expression': expression
				}
			},
			'string': /[\s\S]+/
		}
	},

	'keyword': /(?<![$\w])(?:for|if|import|in|let|null|package)(?![$\w])/,
	'boolean': /(?<![$\w])(?:false|true)(?![$\w])/,
	'builtin': /(?<![$\w])(?:bool|bytes|float(?:32|64)?|u?int(?:8|16|32|64|128)?|number|rune|string)(?![$\w])/,

	'attribute': {
		pattern: /@[$\w]+(?=\s*\()/,
		alias: 'function'
	},
	'function': /(?<![$\w])[a-z_$][$\w]*(?=\s*\()/i,

	'number': /(?<![$\w.])(?:0b[01]+(?:_[01]+)*|0o[0-7]+(?:_[0-7]+)*|0[xX][a-fA-F\d]+(?:_[a-fA-F\d]+)*|(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[eE][+-]?\d+(?:_\d+)*)?(?:[KMGTP]i?)?)(?![$\w])/,

	'operator': /\.{3}|_\|_|&&?|\|\|?|[!=]~|[<>!=]=?|[?/*+-]/,
	'punctuation': /[()[\]{}.,:]/
};
