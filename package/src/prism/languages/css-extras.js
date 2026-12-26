import { languages } from '../core.js';
import { insertBefore } from '../utils/language.js';
import './css.js';

var css = languages.css;

css.selector.inside = css['atrule'].inside['selector-function-argument'].inside = {
	'pseudo-element': /:(?:after|before|first-letter|first-line|selection)|::[-\w]+/,
	'pseudo-class': /:[-\w]+/,
	'class': /\.[-\w]+/,
	'id': /#[-\w]+/,
	'attribute': {
		pattern: /\[(?:[^[\]"']|(["'])(?:\\[\s\S]|(?!\1)[^\\\n])*\1)*\]/g,
		inside: {
			'punctuation': /^\[|\]$/,
			'case-sensitivity': {
				pattern: /(?<=\s)[si]$/i,
				alias: 'keyword'
			},
			'namespace': {
				pattern: /(?<=^\s*(?!\s))(?:(?!\s)[-*\w\xa0-\uffff])*\|(?!=)/,
				inside: {
					'punctuation': /\|$/
				}
			},
			'attr-name': /(?<=^\s*(?!\s))(?:(?!\s)[-\w\xa0-\uffff])+/,
			'attr-value': /(?<==\s*(?!\s))(?:(?!\s)[-\w\xa0-\uffff])+(?=\s*$)|(["'])(?:\\[\s\S]|(?!\1)[^\\\n])*\1/,
			'operator': /[|~*^$]?=/
		}
	},
	'n-th': [
		{
			pattern: /(?<=\(\s*(?!\s))[+-]?\d*[\dn](?:\s*[+-]\s*\d+)?(?=\s*\))/,
			inside: {
				'number': /[\dn]+/,
				'operator': /[+-]/
			}
		},
		/(?<=\(\s*\b)(?:even|odd)(?=\s*\))/i
	],
	'combinator': /[>+~]|\|\|/,

	// the `tag` token has been existed and removed.
	// because we can't find a perfect tokenize to match it.
	// if you want to add it, please read https://github.com/PrismJS/prism/pull/2373 first.

	'punctuation': /[(),]/
};

insertBefore(css, 'function', {
	'operator': /(?<=\s)[/*+-](?!\S)/,
	'hexcode': {
		pattern: /\B#[a-f\d]{3,8}\b/i,
		alias: 'color'
	},
	// it's important that there is no boundary assertion after the hex digits
	'entity': /\\[a-f\d]{1,8}/i,
	'unit': /(?<=\b\d+(?!\d))(?:%|[a-z]+(?![\w-]))/,
	// 123 -123 .123 -.123 12.3 -12.3
	'number': /(?<![\w.-])-?(?:\d+(?:\.\d+)?|\.\d+)/,
});
