import { languages } from '../core.js';
import { boolean, clikeComment, clikeNumber, clikePunctuation } from '../utils/patterns.js';

var expression = {
	pattern: /[\s\S]+/
};

expression.inside = languages.haxe = {
	'comment': clikeComment,
	'string-interpolation': {
		pattern: /'(?:\\[\s\S]|[^\\'])*'/g,
		inside: {
			'interpolation': {
				pattern: /(?<!\\)\$(?:\w+|\{[^{}]+\})/,
				inside: {
					'interpolation-punctuation': {
						pattern: /^.\{?|\}$/g,
						alias: 'punctuation'
					},
					'expression': expression
				}
			},
			'string': /[\s\S]+/
		}
	},
	// Strings can be multi-line
	'string': /"(?:\\[\s\S]|[^\\"])*"/g,
	'regex': {
		pattern: /~\/(?:\\.|[^\\\n/])+\/[a-z]*/g,
		inside: {
			'regex-flags': /\w+$/,
			'regex-delimiter': /^~\/|\/$/,
			'regex-source': {
				pattern: /[\s\S]+/,
				alias: 'language-regex',
				inside: 'regex'
			},
		}
	},
	'class-name': /(?<=\b(?:abstract|class|enum|extends|implements|interface|new|typedef)\s+\b)[A-Z_]\w*|\b[A-Z]\w*/,
	'preprocessor': {
		pattern: /#(?:else|elseif|end|if)\b.*/,
		alias: 'property'
	},
	'metadata': {
		pattern: /@:?[\w.]+/,
		alias: 'symbol'
	},
	'reification': {
		pattern: /\$(?:\w+|(?=\{))/,
		alias: 'important'
	},
	// The final look-ahead prevents highlighting of keywords if expressions such as "haxe.macro.Expr"
	'keyword': /\bthis\b|\b(?:abstract|as|break|cas[et]|catch|class|continue|default|do|dynamic|else|enum|extends|extern|final|for|from|function|if|implements|import|in|inline|interface|macro|new|null|operator|overload|override|package|private|public|return|static|super|switch|throw|to|try|typedef|untyped|using|var|while)(?!\.)\b/,
	'boolean': boolean,
	'function': /\b[a-z_]\w*(?=\s*(?:<[^<>]*>\s*)?\()/gi,
	'number': clikeNumber,
	'operator': /--|\+\+|&&|\|\||->|=>|(?:<<?|>{1,3}|[%&|^!=/*+-])=?|[?:~]|\.{3}/,
	'punctuation': clikePunctuation
};
