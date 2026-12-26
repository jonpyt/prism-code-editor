import { languages } from '../core.js';

// https://go.dev/ref/mod#go-mod-file-module

languages['go-mod'] = languages['go-module'] = {
	'comment': /\/\/.*/,
	'version': {
		pattern: /(?<=^|[\s()[\],])v\d+\.\d+\.\d+(?:[+-][\w.+-]*)?(?![^\s()[\],])/,
		alias: 'number'
	},
	'go-version': {
		pattern: /(?<=(?<!\S)go\s+\b)\d+(?:\.\d+){1,2}/,
		alias: 'number'
	},
	'keyword': /(?<=^[ \t]*\b)(?:exclude|go|module|replace|require|retract)\b/m,
	'operator': /=>/,
	'punctuation': /[()[\],]/
};
