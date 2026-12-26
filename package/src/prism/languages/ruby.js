import { languages } from '../core.js';
import { boolean, clikeNumber } from '../utils/patterns.js';

var interpolationContent = {
	pattern: /[\s\S]+/
};

var percentExpression = /(?:([^a-zA-Z\d\s{([<=])(?:\\[\s\S]|(?!\1)[^\\])*\1|\((?:\\[\s\S]|[^\\()]|\((?:\\[\s\S]|[^\\()])*\))*\)|\{(?:\\[\s\S]|[^\\{}]|\{(?:\\[\s\S]|[^\\{}])*\})*\}|\[(?:\\[\s\S]|[^\\[\]]|\[(?:\\[\s\S]|[^\\[\]])*\])*\]|<(?:\\[\s\S]|[^\\<>]|<(?:\\[\s\S]|[^\\<>])*>)*>)/.source;

var symbolName = /(?:"(?:\\.|[^\\\n"])*"|(?:\b(?!\d)\w+|[^\s\0-\x7f]+)[?!]?|\$.)/.source;

var interpolation = {
	pattern: /(?<=(?<!\\)(?:\\\\)*(?=#))#\{(?:[^{}]|\{[^}]*\})*\}/,
	inside: {
		'delimiter': {
			pattern: /^..|\}$/g,
			alias: 'punctuation'
		},
		'content': interpolationContent
	}
}

interpolationContent.inside = languages.rb = languages.ruby = {
	'comment': /#.*|^=begin\s[\s\S]*?^=end/mg,
	'string-literal': [
		{
			pattern: RegExp(/%[qQiIwWs]?/.source + percentExpression + '|' + /(["'])(?:#\{[^}]+\}|#(?!\{)|\\[\s\S]|(?!\2)[^\\#\n])*\2/.source, 'g'),
			inside: {
				'interpolation': interpolation,
				'string': /[\s\S]+/
			}
		},
		{
			pattern: /<<[-~]?([a-z_]\w*)\n(?:.*\n)*?[ \t]*\1/gi,
			alias: 'heredoc-string',
			inside: {
				'delimiter': {
					pattern: /^<<[-~]?[a-z_]\w*|\b[a-z_]\w*$/i,
					inside: {
						'symbol': /\w+/,
						'punctuation': /^<<[-~]?/
					}
				},
				'interpolation': interpolation,
				'string': /[\s\S]+/
			}
		},
		{
			pattern: /<<[-~]?'([a-z_]\w*)'\n(?:.*\n)*?[ \t]*\1/gi,
			alias: 'heredoc-string',
			inside: {
				'delimiter': {
					pattern: /^<<[-~]?'[a-z_]\w*'|\b[a-z_]\w*$/i,
					inside: {
						'symbol': /\w+/,
						'punctuation': /^<<[-~]?'|'$/,
					}
				},
				'string': /[\s\S]+/
			}
		}
	],
	'command-literal': {
		pattern: RegExp(/%x/.source + percentExpression + '|' + /`(?:#\{[^}]+\}|#(?!\{)|\\[\s\S]|[^\\`#\n])*`/.source, 'g'),
		inside: {
			'interpolation': interpolation,
			'command': {
				pattern: /[\s\S]+/,
				alias: 'string'
			}
		}
	},
	'class-name': {
		pattern: /(?<=\b(?:class|module)\s+(?!\s)|\bcatch\s+\()[\w.\\]+|\b[A-Z_]\w*(?=\s*\.\s*new\b)/,
		inside: {
			'punctuation': /[\\.]/
		}
	},
	'regex-literal': {
		pattern: RegExp(
			/(?<!\/)\/(?!\/)(?:\[[^\n\]]+\]|\\.|[^\\\n/[])+\/[egimnosux]{0,6}(?=\s*(?:$|[\n,.;})#]))/.source +
			`|%r${percentExpression}[egimnosux]{0,6}`, 'g'
		),
		inside: {
			'interpolation': interpolation,
			'regex': /[\s\S]+/
		}
	},
	'variable': /[@$]+(?!\d)\w+(?:[?!]|\b)/,
	'symbol': RegExp(/(?<!:):/.source + symbolName + /|(?<=[\n{(,][ \t]*(?!\s))/.source + symbolName + /(?=:(?!:))/.source, 'g'),
	'method-definition': {
		pattern: /(?<=\bdef\s+\b)\w+(?:\s*\.\s*\w+)?/,
		inside: {
			'function': /\b\w+$/,
			'keyword': /^self\b/,
			'class-name': /^\w+/,
			'punctuation': /\./
		}
	},
	'keyword': /\b(?:BEGIN|END|alias|and|begin|break|case|class|def|define_method|defined|do|each|else|elsif|end|ensure|extend|f?or|if|in|include|module|new|next|nil|not|prepend|private|protected|public|raise|redo|require|rescue|retry|return|self|super|[tw]hen|throw|undef|unless|until|while|yield)\b/,
	'boolean': boolean,
	'builtin': /\b(?:Array|Bignum|Binding|Class|Continuation|Dir|Exception|FalseClass|File|Fixnum|Float|Hash|IO|Integer|MatchData|Method|Module|NilClass|Numeric|Object|Proc|Range|Regexp|Stat|String|Struct|Symbol|TMS|Thread|ThreadGroup|Time|TrueClass)\b/,
	'constant': /\b[A-Z][A-Z\d_]*(?:[?!]|\b)/,
	'number': clikeNumber,
	'double-colon': {
		pattern: /::/,
		alias: 'punctuation'
	},
	'operator': /\.{2,3}|&\.|===|<?=>|[!=]?~|(?:&&|\|\||<<|>>|\*\*|[%&|^!=<>/*+-])=?|[?:]/,
	'punctuation': /[()[\]{}.,;]/,
};
