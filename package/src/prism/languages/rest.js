import { languages } from '../core.js';

languages.rest = {
	'table': [
		{
			pattern: /(?<=^([ \t]*)(?!\s))(?:\+[=-]+)+\+\n(?:\1[+|].+[+|]\n)+\1(?:\+[=-]+)+\+/m,
			inside: {
				'punctuation': /\||(?:\+[=-]+)+\+/
			}
		},
		{
			pattern: /(?<=^([ \t]*)(?==))=+ [ =]*=(?:\n\1.+)+\n\1=+ [ =]*=(?=\n\n|\s*$)/m,
			inside: {
				'punctuation': /[=-]+/
			}
		}
	],

	// Directive-like patterns

	'substitution-def': {
		pattern: /(?<=^[ \t]*\.\. )\|(?:[^|\s](?:[^|]*[^|\s])?)\| [^:]+::/m,
		inside: {
			'substitution': {
				pattern: /^\|(?:[^|\s]|[^|\s][^|]*[^|\s])\|/,
				alias: 'attr-value',
				inside: {
					'punctuation': /^\||\|$/
				}
			},
			'directive': {
				pattern: /(?<= )(?! )[^:]+::/,
				alias: 'function',
				inside: {
					'punctuation': /::$/
				}
			}
		}
	},
	'link-target': [
		{
			pattern: /(?<=^[ \t]*\.\. )\[[^\]]+\]/m,
			alias: 'string',
			inside: {
				'punctuation': /^.|\]$/g
			}
		},
		{
			pattern: /(?<=^[ \t]*\.\. )_(?:`[^`]+`|(?:\\.|[^\\:])+):/m,
			alias: 'string',
			inside: {
				'punctuation': /^_+|:$/
			}
		}
	],
	'directive': {
		pattern: /(?<=^[ \t]*\.\. )[^:]+::/m,
		alias: 'function',
		inside: {
			'punctuation': /::$/
		}
	},
	// The two alternatives try to prevent highlighting of blank comments
	'comment': /(?<=^[ \t]*\.\.)(?:(?: .+)?(?:\n.+)+| .+)$/m,

	'title': [
		// Overlined and underlined
		{
			pattern: /^(([#$"'?@()[\]{}.,:;\\_`~%&|^!=<>/*+-])\2+)\n.+\n\1$/m,
			inside: {
				'punctuation': /^[#$"'?@()[\]{}.,:;\\_`~%&|^!=<>/*+-]+|[#$"'?@()[\]{}.,:;\\_`~%&|^!=<>/*+-]+$/,
				'important': /.+/
			}
		},

		// Underlined only
		{
			pattern: /(?<=^|\n\n).+\n([#$"'?@()[\]{}.,:;\\_`~%&|^!=<>/*+-])\1+(?=\n|$)/,
			inside: {
				'punctuation': /[#$"'?@()[\]{}.,:;\\_`~%&|^!=<>/*+-]+$/,
				'important': /.+/
			}
		}
	],
	'hr': {
		pattern: /(?<=\n\n)([#$"'?@()[\]{}.,:;\\_`~%&|^!=<>/*+-])\1{3,}(?=\n\n)/,
		alias: 'punctuation'
	},
	'field': {
		pattern: /(?<=^[ \t]*(?=:)):[^\n:]+:(?= )/m,
		alias: 'attr-name'
	},
	'command-line-option': {
		pattern: /(?<=^[ \t]*(?!\s))(?:[+-][a-z\d]|(?:--|\/)[a-z\d-]+)(?:[ =](?:[a-z][\w-]*|<[^<>]+>))?(?:, (?:[+-][a-z\d]|(?:--|\/)[a-z\d-]+)(?:[ =](?:[a-z][\w-]*|<[^<>]+>))?)*(?=\n? {2,}\S)/im,
		alias: 'symbol'
	},
	'literal-block': {
		pattern: /::\n\n([ \t]+)(?![ \t]).+(?:\n\1.+)*/,
		inside: {
			'literal-block-punctuation': {
				pattern: /^::/,
				alias: 'punctuation'
			}
		}
	},
	'quoted-literal-block': {
		pattern: /::\n\n([#$"'?@()[\]{}.,:;\\_`~%&|^!=<>/*+-]).*(?:\n\1.*)*/,
		inside: {
			'literal-block-punctuation': {
				pattern: /^(?:::|([#$"'?@()[\]{}.,:;\\_`~%&|^!=<>/*+-])\1*)/m,
				alias: 'punctuation'
			}
		}
	},
	'list-bullet': {
		pattern: /(?<=^[ \t]*(?!\s))(?:[*•‣⁃+-]|\(?(?:\d+|[a-z]|[ivxdclm]+)\)|(?:\d+|[a-z]|[ivxdclm]+)\.)(?= )/im,
		alias: 'punctuation'
	},
	'doctest-block': {
		pattern: /(?<=^[ \t]*(?=>))>>> .+(?:\n.+)*/m,
		inside: {
			'punctuation': /^>>>/
		}
	},

	'inline': [
		{
			pattern: /(?<=^|[\s:/"'<([{-])(?::[^:]+:`.*?`|`.*?`:[^:]+:|(\*\*?|``?|\|)(?!\s)(?:(?!\1).)*\S\1(?![^\s.,:;!?\\/"')\]}-]))/m,
			inside: {
				'bold': /(?<=^\*\*).+(?=..)/,
				'italic':  /(?<=^\*).+(?=.)/,
				'inline-literal': {
					pattern: /(?<=^``).+(?=..)/,
					alias: 'symbol'
				},
				'role': {
					pattern: /^:[^:]+:|:[^:]+:$/,
					alias: 'function',
					inside: {
						'punctuation': /^:|:$/
					}
				},
				'interpreted-text': {
					pattern: /(?<=^`).+(?=.)/,
					alias: 'attr-value'
				},
				'substitution': {
					pattern: /(?<=^\|).+(?=.)/,
					alias: 'attr-value'
				},
				'punctuation': /.+/
			}
		}
	],

	'link': [
		{
			pattern: /\[[^[\]]+\]_(?![^\s.,:;!?\\/"')\]}-])/,
			alias: 'string',
			inside: {
				'punctuation': /^\[|\]_$/
			}
		},
		{
			pattern: /(?:\b[a-z\d]+(?:[_.:+][a-z\d]+)*_?_|`[^`]+`_?_|_`[^`]+`)(?![^\s.,:;!?\\/"')\]}-])/i,
			alias: 'string',
			inside: {
				'punctuation': /^_?`|`$|`?_?_$/
			}
		}
	],

	// Line block start,
	// quote attribution,
	// explicit markup start,
	// and anonymous hyperlink target shortcut (__)
	'punctuation': /(?<=^[ \t]*(?!\s))(?:\|(?= |$)|(?:---?|—|\.\.|__)(?= )|\.\.$)/m
};
