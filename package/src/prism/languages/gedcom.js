import { languages } from '../core.js';

languages.gedcom = {
	'line-value': {
		// Preceded by level, optional pointer, and tag
		pattern: /(?<=^[ \t]*\d+ +(?:@\w[\w!"$%&'()*+,./:;<=>?[\\\]^`{|}~\x80-\xfe #-]*@ +)?\w+ ).+/m,
		inside: {
			'pointer': {
				pattern: /^@\w[\w!"$%&'()*+,./:;<=>?[\\\]^`{|}~\x80-\xfe #-]*@$/,
				alias: 'variable'
			}
		}
	},
	'record': {
		// Preceded by level and optional pointer
		pattern: /(?<=^[ \t]*\d+ +(?:@\w[\w!"$%&'()*+,./:;<=>?[\\\]^`{|}~\x80-\xfe #-]*@ +)?\b)\w+/m,
		alias: 'tag'
	},
	'level': {
		pattern: /(?<=^[ \t]*\b)\d+/m,
		alias: 'number'
	},
	'pointer': {
		pattern: /@\w[\w!"$%&'()*+,./:;<=>?[\\\]^`{|}~\x80-\xfe #-]*@/,
		alias: 'variable'
	}
};
