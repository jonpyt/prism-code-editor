import { languages } from '../core.js';

languages.px = languages.pcaxis = {
	'string': /"[^"]*"/,
	'keyword': {
		pattern: /(?<=(?:^|;)\s*(?!\s))[-A-Z\d]+(?:\s*\[[-\w]+\])?(?:\s*\("[^"]*"(?:,\s*"[^"]*")*\))?(?=\s*=)/g,
		inside: {
			'keyword': /^[-A-Z\d]+/,
			'language': {
				pattern: /(?<=^\s*(?=\[))\[[-\w]+\]/,
				inside: {
					'punctuation': /^\[|\]$/,
					'property': /[-\w]+/
				}
			},
			'sub-key': {
				pattern: /(?<=^\s*(?!\s))[\s\S]+/,
				inside: {
					'parameter': {
						pattern: /"[^"]*"/,
						alias: 'property'
					},
					'punctuation': /^\(|\)$|,/
				}
			}
		}
	},
	'operator': /=/,
	'tlist': {
		pattern: /TLIST\s*\(\s*\w+(?:(?:\s*,\s*"[^"]*")+|\s*,\s*"[^"]*"-"[^"]*")?\s*\)/g,
		inside: {
			'function': /^TLIST/,
			'property': /(?<=^\s*\(\s*\b)\w+/,
			'string': /"[^"]*"/,
			'punctuation': /[(),]/,
			'operator': /-/
		}
	},
	'punctuation': /[;,]/,
	'number': /(?<!\S)\d+(?:\.\d+)?(?!\S)/,
	'boolean': /NO|YES/,
};
