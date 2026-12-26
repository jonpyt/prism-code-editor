import { languages } from '../core.js';
import { clikeComment } from '../utils/patterns.js';
import { nested, re } from '../utils/shared.js';
import './javascript.js';

var jsExpr = nested(/(?:[^\\()[\]{}"'/]|"(?:\\.|[^\\\n"])*"|'(?:\\.|[^\\\n'])*'|\/(?![*/])|\/\/.*(?!.)|\/\*(?:[^*]|\*(?!\/))*\*\/|\(<self>*\)|\[<self>*\]|\{<self>*\}|\\[\s\S])/.source, 2);

languages.qml = {
	'comment': clikeComment,
	'javascript-function': {
		pattern: re(/(?<=(?:^|;)[ \t]*\b)function\s+(?!\d)(?:(?!\s)[$\w\xa0-\uffff])+\s*\(<0>*\)\s*\{<0>*\}/.source, [jsExpr], 'mg'),
		alias: 'language-javascript',
		inside: languages.js
	},
	'class-name': /(?<=(?:^|[:;])[ \t]*\b)(?!\d)\w+(?=[ \t]*\{|[ \t]+on\b)/m,
	'property': [
		/(?<=(?:^|[;{])[ \t]*\b)(?!\d)\w+(?:\.\w+)*(?=[ \t]*:)/m,
		{
			pattern: /(?<=(?:^|[;{])[ \t]*\b)property[ \t]+(?!\d)\w+(?:\.\w+)*[ \t]+(?!\d)\w+(?:\.\w+)*(?=[ \t]*:)/m,
			inside: {
				'keyword': /^property/,
				'property': /\w+(?:\.\w+)*/
			}
		}
	],
	'javascript-expression': {
		pattern: re(/(?<=:[ \t]*(?![\s;}[]))(?:(?!$|[;}])<0>)+/.source, [jsExpr], 'mg'),
		alias: 'language-javascript',
		inside: languages.js
	},
	'string': /"(?:\\.|[^\\\n"])*"/g,
	'keyword': /\b(?:as|import|on)\b/,
	'punctuation': /[[\]{},:;]/
};
