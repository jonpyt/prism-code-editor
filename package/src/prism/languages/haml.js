import { languages } from '../core.js';
import { re } from '../utils/shared.js';
import './ruby.js';

var haml = languages.haml = {
	// Multiline stuff should appear before the rest

	'multiline-comment': {
		pattern: /(^[ \t]*)(?:\/|-#).*(?:$\s*?\n\1[ \t]+\S.*)*/m,
		lookbehind: true,
		alias: 'comment'
	},

	'multiline-code': {
		pattern: /(?<=^([ \t]*)(?:[~-]|[&!]?=)).*(?:,[ \t]*(?:\n\1[ \t].*,[ \t]*)*(?:\n\1[ \t].+)|\|[ \t]*(?:\n\1[ \t].*\|[ \t]*)*)/m,
		inside: 'ruby'
	}
};

var filter_pattern = /(^[ \t]*):<0>(?:$\s*?\n\1[ \t]+\S.*)+/.source;

// Non exhaustive list of available filters and associated languages
[
	'css',
	'coffee',
	'erb',
	'javascript',
	'less',
	'markdown',
	'ruby',
	'scss',
	'textile'
].forEach(filter => {
	var language = filter == 'coffee' ? 'coffeescript' : filter;
	haml['filter-' + filter] = {
		pattern: re(filter_pattern, [filter], 'm'),
		lookbehind: true,
		inside: {
			'filter-name': {
				pattern: /^:.+/,
				alias: 'symbol'
			},
			'text': {
				pattern: /[\s\S]+/,
				alias: 'language-' + language,
				inside: language
			}
		}
	};
})

Object.assign(haml, {
	'filter': {
		pattern: re(filter_pattern, ['[\\w-]+'], 'm'),
		lookbehind: true,
		inside: {
			'filter-name': {
				pattern: /^:.+/,
				alias: 'symbol'
			}
		}
	},

	'markup': {
		pattern: /(?<=^[ \t]*(?=<))<.+/m,
		inside: 'markup'
	},
	'doctype': /(?<=^[ \t]*(?=!))!!!(?: .+)?/m,
	'tag': {
		// Allows for one nested group of braces
		pattern: /(?<=^[ \t]*(?!\s))[%.#][\w#.-]*[\w-](?:\([^)]*\)|\{(?:[^{}]|\{[^}]*\})*\}|\[[^\]]*\])*[<>/]*/m,
		inside: {
			'attributes': [
				{
					// Lookbehind tries to prevent interpolations from breaking it all
					// Allows for one nested group of braces
					pattern: /(?<!#)\{(?:[^{}]|\{[^}]*\})*\}/,
					inside: 'ruby'
				},
				{
					pattern: /\([^)]+\)/,
					inside: {
						'attr-value': /(?<==\s*(?!\s))(?:"(?:\\.|[^\\\n"])*"|[^)\s]+)/,
						'attr-name': /[\w:-]+(?=\s*!?=|\s*[,)])/,
						'punctuation': /[=(),]/
					}
				},
				{
					pattern: /\[[^\]]+\]/,
					inside: 'ruby'
				}
			],
			'punctuation': /<|>/
		}
	},
	'code': {
		pattern: /(?<=^[ \t]*(?:[~-]|[&!]?=)).+/m,
		inside: 'ruby'
	},
	// Interpolations in plain text
	'interpolation': {
		pattern: /#\{[^}]+\}/,
		inside: {
			'delimiter': {
				pattern: /^..|\}$/g,
				alias: 'punctuation'
			},
			'ruby': {
				pattern: /[\s\S]+/,
				inside: 'ruby'
			}
		}
	},
	'punctuation': /(?<=^[ \t]*(?!\s))[~=&!-]+/m
});
