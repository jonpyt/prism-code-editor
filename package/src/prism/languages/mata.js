import { languages } from '../core.js';
import { clikePunctuation } from '../utils/patterns.js';

var orgType = /\b(?:(?:col|row)?vector|matrix|scalar)\b/.source;
var type = /\bvoid\b|<org>|\b(?:complex|numeric|pointer(?:\s*\([^()]*\))?|real|string|(?:class|struct)\s+\w+|transmorphic)(?:\s*<org>)?/.source
	.replace(/<org>/g, orgType);

languages.mata = {
	'comment': /\/\/.*|\/\*(?:[^*/]|\*(?!\/)|\/(?!\*)|\/\*(?:[^*]|\*(?!\/))*\*\/)*\*\//,
	'string': /"[^\n"]*"|[‘`']".*?"[’`']/g,

	'class-name': /(?<=\b(?:class|extends|struct)\s+\b)\w+(?=\s*(?:\{|\bextends\b))/,
	'type': {
		pattern: RegExp(type),
		alias: 'class-name',
		inside: {
			'punctuation': /[()]/,
			'keyword': /\b(?:class|function|struct|void)\b/
		}
	},
	'keyword': /\b(?:break|class|continue|do|else|end|extends|external|final|for|function|goto|if|pragma|private|protected|public|return|static|struct|unset|unused|version|virtual|while)\b/,
	'constant': /\bNULL\b/,

	'number': /(?<![\w.])(?:\d+(?:\.\d+)?(?:e[+-]?\d+)?|\d[a-f\d]*(?:\.[a-f\d]+)?x[+-]?\d+)i?(?![\w.])/i,
	'missing': {
		pattern: /(?<![\w.])(?:\.[a-z]?)(?![\w.])/,
		alias: 'symbol'
	},

	'function': /\b[a-z_]\w*(?=\s*\()/i,

	'operator': /\.\.|--|\+\+|&&|\|\||:?(?:[!=<>]=|[&|^:<>/*+-])|[!?=\\#’`']/,
	'punctuation': clikePunctuation
};
