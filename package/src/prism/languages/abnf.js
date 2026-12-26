import { languages } from '../core.js';

var coreRules = '(?:ALPHA|BIT|CR|CRLF|CTL|DIGIT|DQUOTE|HEXDIG|HTAB|LF|L?WSP|OCTET|SP|V?CHAR)';

languages.abnf = {
	'comment': /;.*/,
	'string': {
		pattern: /(?:%[is])?"[^\n"]*"/g,
		inside: {
			'punctuation': /^%./
		}
	},
	'range': {
		pattern: /%(?:b[01]+-[01]+|d\d+-\d+|x[a-f\d]+-[a-f\d]+)/i,
		alias: 'number'
	},
	'terminal': {
		pattern: /%(?:b[01]+(?:\.[01]+)*|d\d+(?:\.\d+)*|x[a-f\d]+(?:\.[a-f\d]+)*)/i,
		alias: 'number'
	},
	'repetition': {
		pattern: /(?<![\w-])(?:\d*\*\d*|\d+)/,
		alias: 'operator'
	},
	'definition': {
		pattern: /(?<=^[ \t]*(?!\s))(?:[a-z][\w-]*|<[^<>\n]*>)(?=\s*=)/m,
		alias: 'keyword',
		inside: {
			'punctuation': /<|>/
		}
	},
	'core-rule': {
		pattern: RegExp(`(?:(?<![\\w<-])${coreRules}|<${coreRules}>)(?![\\w-])`, 'i'),
		alias: 'rule constant',
		inside: {
			'punctuation': /<|>/
		}
	},
	'rule': {
		pattern: /(?<![\w<-])[a-z][\w-]*|<[^<>\n]*>/i,
		inside: {
			'punctuation': /<|>/
		}
	},
	'operator': /=\/?|\//,
	'punctuation': /[()[\]]/
};
