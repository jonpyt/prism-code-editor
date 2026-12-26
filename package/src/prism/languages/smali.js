import { languages } from '../core.js';

// Test files for the parser itself:
// https://github.com/JesusFreke/smali/tree/master/smali/src/test/resources/LexerTest

languages.smali = {
	'comment': /#.*/,
	'string': /"(?:\\.|[^\\\n"])*"|'(?:[^\\\n']|\\(?:.|u[a-fA-F\d]{4}))'/g,

	'class-name': {
		pattern: /(?<!L)L(?:(?:\w+|`[^\n`]*`)\/)*(?:[$\w]+|`[^\n`]*`)(?=\s*;)/,
		inside: {
			'class-name': /(?<=^L|\/)(?:[$\w]+|`[^\n`]*`)$/,
			'namespace': {
				pattern: /(?<=^L)(?:(?:\w+|`[^\n`]*`)\/)+/,
				inside: {
					'punctuation': /\//
				}
			},
			'builtin': /^L/
		}
	},
	// Reference: https://github.com/JesusFreke/smali/wiki/TypesMethodsAndFields#types
	'builtin': /(?<=[()[;])[BCDFIJSVZ]+|(?<=[$\w>]:)[BCDFIJSVZ]/,
	'keyword': [
		/(?<=\.end\s+(?!\s))[\w-]+/,
		/(?<![\w.-])(?:\.(?!\d)[\w-]+|(?:abstract|annotation|bridge|constructor|enum|final|interface|private|protected|public|runtime|static|synthetic|system|transient)(?![\w.-]))/
	],
	'function': /(?<![\w.-])(?:\w+|<[$\w-]+>)(?=\()/,

	'field': {
		pattern: /[$\w]+(?=:)/,
		alias: 'variable'
	},
	'register': {
		pattern: /(?<![\w.-])[vp]\d(?![\w.-])/,
		alias: 'variable'
	},

	'boolean': /(?<![\w.-])(?:false|true)(?![\w.-])/,
	'number': /(?<![\w./-])-?(?:NaN|Infinity|0x(?:[a-f\d]+(?:\.[a-f\d]*)?|\.[a-f\d]+)(?:p[+-]?[a-f\d]+)?|(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)[dflst]?(?![\w.-])/i,

	'label': {
		pattern: /(?<=:)\w+/,
		alias: 'property'
	},

	'operator': /->|\.\.|[[=]/,
	'punctuation': /[(){},:;]/
};
