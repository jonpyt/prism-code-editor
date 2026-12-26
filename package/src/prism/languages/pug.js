import { languages, rest } from '../core.js';
import { re } from '../utils/shared.js';
import './markup.js';
import './javascript.js';

// TODO:
// - Add CSS highlighting inside <style> tags
// - Add support for multi-line code blocks
// - Add support for interpolation #{} and !{}
// - Add support for tag interpolation #[]
// - Add explicit support for plain text using |
// - Add support for markup embedded in plain text

var js = languages.js;
var filter_pattern = /(?<=^([ \t]*)(?=:)):<0>(?:$\s*?\n\1[ \t]+\S.*)+/.source;

var langMap = {
	atpl: 'twig',
	coffee: 'coffeescript',
	sass: 'scss'
};

var pug = languages.pug = {

	// Multiline stuff should appear before the rest

	// This handles both single-line and multi-line comments
	'comment': /(?<=^([ \t]*)(?=\/))\/\/.*(?:$\s*?\n\1[ \t]+\S.*)*/m,

	// All the tag-related part is in lookbehind
	// so that it can be highlighted by the "tag" pattern
	'multiline-script': {
		pattern: /(?<=^([ \t]*)script\b.*\.[ \t]*$)(?:$\s*?\n\1[ \t]+\S.*)+/m,
		inside: js
	}
};

// Non exhaustive list of available filters
[
	'atpl',
	'coffee',
	'ejs',
	'handlebars',
	'less',
	'livescript',
	'markdown',
	'sass',
	'stylus'
].forEach(filter => {
	var language = langMap[filter] || filter;
	pug['filter-' + filter] = {
		pattern: re(filter_pattern, [filter], 'm'),
		inside: {
			'filter-name': {
				pattern: /^:.+/,
				alias: 'variable'
			},
			'text': {
				pattern: /\S[\s\S]*/,
				alias: 'language-' + language,
				inside: language
			}
		}
	};
});

Object.assign(pug, {
	'filter': {
		pattern: re(filter_pattern, ['.+'], 'm'),
		inside: {
			'filter-name': {
				pattern: /^:.+/,
				alias: 'variable'
			},
			'text': /\S[\s\S]*/,
		}
	},

	'multiline-plain-text': /(?<=^([ \t]*)[\w#.-]+\.[ \t]*$)(?:$\s*?\n\1[ \t]+\S.*)+/m,
	'markup': {
		pattern: /(?<=^[ \t]*(?=<))<.+/m,
		inside: languages.html
	},
	'doctype': /(?<=^[ \t]*\b)doctype(?: .+)?/m,

	// This handle all conditional and loop keywords
	'flow-control': {
		pattern: /(?<=^[ \t]*\b)(?:case|default|each|else|if|unless|when|while)\b(?: .+)?/m,
		inside: {
			'each': {
				pattern: /^each .+? in\b/,
				inside: {
					'keyword': /^\w+|in$/,
					'punctuation': /,/
				}
			},
			'branch': {
				pattern: /^\w+/,
				alias: 'keyword'
			},
			[rest]: js
		}
	},
	'keyword': /(?<=^[ \t]*\b)(?:append|block|extends|include|prepend)\b.+/m,
	'mixin': [
		// Declaration
		{
			pattern: /(?<=^[ \t]*\b)mixin .+/m,
			inside: {
				'keyword': /^mixin/,
				'function': /\b\w+(?!\s*[^\s(])/,
				'punctuation': /[().,]/
			}
		},
		// Usage
		{
			pattern: /(?<=^[ \t]*(?=\+))..+/m,
			inside: {
				'name': {
					pattern: /^\+\w+/,
					alias: 'function'
				},
				[rest]: js
			}
		}
	],
	'script': {
		pattern: /(?<=^[ \t]*script(?:(?:&[^(]+)?\([^)]+\))*[ \t]).+/m,
		inside: js
	},

	'plain-text': /(?<=^[ \t]*(?!-)[\w#.-]*[\w-](?:(?:&[^(]+)?\([^)]+\))*\/?[ \t]).+/m,
	'tag': {
		pattern: /(?<=^[ \t]*(?!\s|-))[\w#.-]*[\w-](?:(?:&[^(]+)?\([^)]+\))*\/?:?/m,
		inside: {
			'attributes': [
				{
					pattern: /&[^(]+\([^)]+\)/,
					inside: js
				},
				{
					pattern: /\([^)]+\)/,
					inside: {
						'attr-value': {
							pattern: /(?<==\s*(?!\s))(?:\{[^}]*\}|[^\n,)]+)/,
							inside: js
						},
						'attr-name': /[\w-]+(?=\s*!?=|\s*[,)])/,
						'punctuation': /[!=(),]+/
					}
				}
			],
			'punctuation': /:/,
			'attr-id': /#[\w-]+/,
			'attr-class': /\.[\w-]+/
		}
	},
	'code': {
		pattern: /(?<=^[ \t]*(?:-|!?=)).+/m,
		inside: js
	},
	'punctuation': /[.!=|-]+/
});
