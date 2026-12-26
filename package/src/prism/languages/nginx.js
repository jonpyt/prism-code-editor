import { languages } from '../core.js';

var variable = /\$(?:\w[a-z\d]*(?:_[^\0-\x1f\s"'\\()$]*)?|\{[^\\\s}"']+\})/i;

languages.nginx = {
	'comment': /(?<![^\s{};])#.*/g,
	'directive': {
		pattern: /(?<!\S)\w(?:\\.|[^\\\s"'{};]|"(?:\\.|[^\\"])*"|'(?:\\.|[^\\'])*'|\s+(?:#.*(?!.)|(?![#\s])))*?(?=\s*[;{])/g,
		inside: {
			'string': {
				pattern: /(?<=(?<![\\])(?:\\\\)*(?=["']))(?:"(?:\\.|[^\\"])*"|'(?:\\.|[^\\'])*')/g,
				inside: {
					'escape': {
						pattern: /\\["'\\nrt]/,
						alias: 'entity'
					},
					'variable': variable
				}
			},
			'comment': /(?<=\s)#.*/g,
			'keyword': /^\S+/g,

			// other patterns

			'boolean': /(?<=\s)(?:off|on)(?!\S)/,
			'number': /(?<=\s)\d+[a-z]*(?!\S)/i,
			'variable': variable
		}
	},
	'punctuation': /[{};]/
};
