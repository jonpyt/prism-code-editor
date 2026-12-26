import { languages } from '../core.js';

languages.roboconf = {
	'comment': /#.*/,
	'keyword': /(?<!\S)(?:(?:external|import)\b|(?:facet|instance of)(?=[ \t]+[\w-]+[ \t]*\{))/,
	'component': {
		pattern: /[\w-]+(?=[ \t]*\{)/,
		alias: 'variable'
	},
	'property': /[\w.-]+(?=[ \t]*:)/,
	'value': {
		pattern: /(?<==[ \t]*(?![ \t]))[^,;]+/,
		alias: 'attr-value'
	},
	'optional': {
		pattern: /\(optional\)/,
		alias: 'builtin'
	},
	'wildcard': {
		pattern: /(?<=\.)\*/,
		alias: 'operator'
	},
	'punctuation': /[{}.,:;=]/
};
