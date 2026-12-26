import { languages } from '../core.js';
import { boolean, clikeComment, clikePunctuation } from '../utils/patterns.js';

var interpolationExpression = {
	pattern: /[\s\S]+/
};

interpolationExpression.inside = languages.chaiscript = {
	'comment': clikeComment,
	'string-interpolation': {
		pattern: /(?<![\\])"(?:\\[\s\S]|[^\\$"]|\$(?!\{)|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})*\})*"/g,
		inside: {
			'interpolation': {
				pattern: /(?<=(?<![\\])(?:\\\\)*(?=\$))\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})*\}/,
				inside: {
					'interpolation-punctuation': {
						pattern: /^..|\}$/g,
						alias: 'punctuation'
					},
					'interpolation-expression': interpolationExpression,
				}
			},
			'string': /[\s\S]+/
		}
	},
	'string': /(?<![\\])'(?:\\[\s\S]|[^\\'])*'/g,
	// e.g. class Rectangle { ... }
	// e.g. attr Rectangle::height, def Rectangle::area() { ... }
	'class-name': /(?<=\bclass\s+\b)\w+|(?<=\b(?:attr|def)\s+\b)\w+(?=\s*::)/,
	'keyword': /\b(?:attr|auto|break|case|catch|class|continue|def|default|else|finally|for|fun|global|if|return|switch|this|try|var|while)\b/,
	'boolean': boolean,
	'function': /\b\w+(?=\()/,
	'number': [
		/(?:\b0b[01']+|\b0x(?:[a-f\d']+(?:\.[a-f\d']*)?|\.[a-f\d']+)(?:p[+-]?[\d']+)?|(?:\b[\d']+(?:\.[\d']*)?|\B\.[\d']+)(?:e[+-]?[\d']+)?)[ful]{0,4}/gi,
		/\b(?:Infinity|NaN)\b/
	],
	'parameter-type': {
		// e.g. def foo(int x, Vector y) {...}
		pattern: /(?<=[,(]\s*\b)\w+(?=\s+\w)/,
		alias: 'class-name'
	},
	'operator': /:[:=]|--|\+\+|&&|\|\||>>=?|<<=?|[%&|^!=<>/*+-]=?|[?:~]|`[^\n`]{1,4}`/,
	'punctuation': clikePunctuation,
};
