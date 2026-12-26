import { languages, rest } from '../core.js';
import { clikeString } from '../utils/patterns.js';

var stringSrc = clikeString.source;

var atruleInside = {
	'rule': /^@[\w-]+/,
	'selector-function-argument': {
		pattern: /(?<=\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^)]*\))*\))+(?=\s*\))/,
		alias: 'selector'
	},
	'keyword': /(?<![\w-])(?:and|not|only|or)(?![\w-])/
	// See rest below
};

atruleInside[rest] = languages.css = {
	'comment': /\/\*[\s\S]*?\*\//,
	'atrule': {
		pattern: RegExp(`@[\\w-](?:[^\\s;{"']|\\s+(?!\\s)|${stringSrc})*?(?:;|(?=\\s*\\{))`),
		inside: atruleInside
	},
	'url': {
		// https://drafts.csswg.org/css-values-3/#urls
		pattern: RegExp(`\\burl\\((?:${stringSrc}|(?:[^\\\\\n"')=]|\\\\[\\s\\S])*)\\)`, 'gi'),
		inside: {
			'function': /^url/i,
			'punctuation': /^\(|\)$/,
			'string': {
				pattern: /^["'][\s\S]+/,
				alias: 'url'
			}
		}
	},
	'selector': RegExp(`(?<![^{}\\s])[^\\s{}](?:[^\\s{};"']|\\s+(?![\\s{])|${stringSrc})*(?=\\s*\\{)`),
	'string': clikeString,
	'variable': /(?<![-\w\xa0-\uffff])--(?:(?!\s)[-\w\xa0-\uffff])*/,
	'property': /(?<![-\w\xa0-\uffff])(?!\d)(?:(?!\s)[-\w\xa0-\uffff])+(?=\s*:)/,
	'important': /!important\b/i,
	'function': /(?<![-a-z\d])[-a-z\d]+(?=\()/i,
	'punctuation': /[(){},:;]/
};
