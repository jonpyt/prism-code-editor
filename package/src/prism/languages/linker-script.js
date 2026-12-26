import { languages } from '../core.js';

languages['ld'] = languages['linker-script'] = {
	'identifier': /"[^\n"]*"/,
	'comment': /(?<!\S)\/\*[\s\S]*?(?:$|\*\/)/g,

	'location-counter': {
		pattern: /\B\.\B/,
		alias: 'important'
	},

	'section': {
		pattern: /(?<![\w*])\.\w+/,
		alias: 'keyword'
	},
	'function': /\b[A-Z][A-Z_]*(?=\s*\()/,

	'number': /\b(?:0[xX][a-fA-F\d]+|\d+)[KM]?\b/,

	'operator': /->|--|\+\+|&&|\|\||::|[?:~]|>>=?|<<=?|[%&|^!=<>/*+-]=?/,
	'punctuation': /[(){},;]/
};
