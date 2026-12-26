import { languages } from '../core.js';
import { boolean, clikeComment, clikePunctuation } from '../utils/patterns.js';

var interpolationExpression = {
	pattern: /[\s\S]+/
};

// based loosely upon: https://github.com/Azure/bicep/blob/main/src/textmate/bicep.tmlanguage
interpolationExpression.inside = languages.bicep = {
	'comment': clikeComment,
	'property': /(?<=\n[ \t]*(?!\s))(?:[a-z_]\w*(?=[ \t]*:)|'(?:\\.|\$(?!\{)|[^\\\n'$])*'(?=[ \t]*:))/gi,
	'string': /'''[^'][\s\S]*?'''|(?<![\\'])'(?:\\.|\$(?!\{)|[^\\\n'$])*'/g,
	'interpolated-string': {
		pattern: /(?<![\\'])'(?:\\.|\$(?:(?!\{)|\{[^{}\n]*\})|[^\\\n'$])*'/g,
		inside: {
			'interpolation': {
				pattern: /\$\{[^{}\n]*\}/,
				inside: {
					'punctuation': /^..|\}$/g,
					'expression': interpolationExpression,
				}
			},
			'string': /[\s\S]+/
		}
	},

	'datatype': {
		pattern: /(?<=\b(?:output|param)\b[ \t]+\w+[ \t]+\b)\w+/,
		alias: 'class-name'
	},

	'boolean': boolean,
	// https://github.com/Azure/bicep/blob/114a3251b4e6e30082a58729f19a8cc4e374ffa6/src/textmate/bicep.tmlanguage#L184
	'keyword': /\b(?:existing|for|if|in|module|null|output|param|resource|targetScope|var)\b/,

	'decorator': /@\w+/,
	'function': /\b[a-z_]\w*(?=[ \t]*\()/i,

	'number': /(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,
	'operator': /--|\+\+|=>|(?:\*\*|&&|\|\||\?\?|[!=]=|<<|>>>?|[%&|^!=<>/*+-])=?|\.{3}|\?\.?|[~:]/,
	'punctuation': clikePunctuation,
};
