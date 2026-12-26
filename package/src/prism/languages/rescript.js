import { languages, rest } from '../core.js';
import { boolean, clikeComment } from '../utils/patterns.js';

var interpolationInside = {
	'interpolation-punctuation': {
		pattern: /^..|\}$/g,
		alias: 'tag'
	}
};

interpolationInside[rest] = languages.res = languages.rescript = {
	'comment': clikeComment,
	'char': /'(?:[^\\\n]|\\(?:.|\w+))'/g,
	'template-string': {
		pattern: /`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})*\}|(?!\$\{)[^\\`])*`/g,
		inside: {
			'template-punctuation': {
				pattern: /^`|`$/,
				alias: 'string'
			},
			'interpolation': {
				pattern: /(?<=(?<!\\)(?:\\\\)*(?=\$))\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})*\}/,
				inside: interpolationInside
			},
			'string': /[\s\S]+/
		}
	},
	'string': /"(?:\\[\s\S]|[^\\\n"])*"/g,
	'class-name': /\b[A-Z]\w*|@[a-z.]*|#[a-zA-Z]\w*|#\d/,
	'function': /[a-zA-Z]\w*(?=\()|(?<=\.)[a-z]\w*/,
	'number': /(?:\b0x(?:[a-f\d]+(?:\.[a-f\d]*)?|\.[a-f\d]+)(?:p[+-]?\d+)?|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?)[ful]{0,4}/i,
	'boolean': boolean,
	'attr-value': /[a-zA-Z]\w*(?==)/,
	'constant': /(?<=\btype\s+\b)[a-z]\w*/,
	'tag': {
		pattern: /(?<=<)[a-z]\w*|(?:<\/)[a-z]\w*/,
		inside: {
			'operator': /[<>/]/
		}
	},
	'keyword': /\b(?:and|as|assert|begin|bool|class|constraint|do|done|downto|else|end|exception|external|float|f?or|fun|function|if|include|inherit|initializer|int?|lazy|let|method|module|mutable|new|nonrec|object|of|open|private|rec|string|switch|[tw]hen|to|try|type|while|with)\b/,
	'operator': /\.{3}|:[:=]?|\|>|->|=>|==?=?|<=?|>=?|[~|^!?'#`]|[/*+-]\.?|\b(?:asr|land|ls[lr]|lx?or|mod)\b/,
	'punctuation': /[()[\]{}.,;]/
};
