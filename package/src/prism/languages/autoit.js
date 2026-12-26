import { languages } from '../core.js';

languages.autoit = {
	// The multi-line comments delimiters can actually be commented out with ";"
	'comment': /;.*|(?<=^[ \t]*(?=#))#(?:comments-start|cs)[\s\S]*?^[ \t]*#(?:ce|comments-end)/m,
	'url': /(?<=^[ \t]*#include\s+(?!\s))(?:<[^\n>]+>|"[^\n"]+")/m,
	'string': {
		pattern: /"(?:""|[^\n"])*"|'(?:''|[^\n'])*'/g,
		inside: {
			'variable': /([%$@])\w+\1/
		}
	},
	'directive': {
		pattern: /(?<=^[ \t]*(?=#))#[\w-]+/m,
		alias: 'keyword'
	},
	'function': /\b\w+(?=\()/,
	// Variables and macros
	'variable': /[$@]\w+/,
	'keyword': /\b(?:case|const|continue(?:case|loop)|default|dim|do|elseif|else|end(?:func|if|select|switch|with)|enum|exitloop|exit|for|func|global|if|in|local|next|null|redim|select|static|step|switch|then|to|until|volatile|wend|while|with)\b/i,
	'number': /\b(?:0x[a-f\d]+|\d+(?:\.\d+)?(?:e[+-]?\d+)?)\b/i,
	'boolean': /\b(?:false|true)\b/i,
	'operator': /<[=>]?|[=>&/*+-]=?|[?^]|\b(?:and|not|or)\b/i,
	'punctuation': /[()[\].,:]/
};
