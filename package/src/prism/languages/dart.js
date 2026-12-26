import { languages } from '../core.js';
import { boolean, clikeComment, clikeNumber, clikePunctuation, dotPunctuation } from '../utils/patterns.js';

var keywords = /\b(?:a?sync|yield)\b\*?|\b(?:abstract|assert|await|break|case|catch|class|const|continue|covariant|default|deferred|do|dynamic|else|enum|export|extends|extension|external|factory|final|finally|for|[gs]et|hide|if|implements|import|in|interface|library|mixin|new|null|on|operator|part|rethrow|return|show|static|super|switch|this|throw|try|typedef|var|void|while|with)\b/;

// Handles named imports, such as http.Client
var packagePrefix = /(?<![\w.])(?:[a-z]\w*\s*\.\s*)*(?:[A-Z]\w*\s*\.\s*)*[A-Z]/.source;

// based on the dart naming conventions
var className = {
	pattern: RegExp(packagePrefix + /(?:[\d_A-Z]*[a-z]\w*)?\b/.source),
	inside: {
		'namespace': {
			pattern: /^[a-z]\w*(?:\s*\.\s*[a-z]\w*)*(?:\s*\.)?/,
			inside: dotPunctuation
		},
	}
};

var expression = {
	pattern: /[\s\S]+/
};

expression.inside = languages.dart = {
	'comment': clikeComment,
	'string-literal': {
		pattern: /r?(?:("""|''')[\s\S]*?\1|(["'])(?:\\.|(?!\2)[^\\\n])*\2(?!\2))/g,
		inside: {
			'interpolation': {
				pattern: /(?<=(?<!\\)(?:\\\\)*(?=\$))\$(?:\w+|\{(?:[^{}]|\{[^}]*\})*\})/,
				inside: {
					'punctuation': /^.\{?|\}$/g,
					'expression': expression
				}
			},
			'string': /[\s\S]+/
		}
	},
	'metadata': {
		pattern: /@\w+/,
		alias: 'function'
	},
	'generics': {
		pattern: /<(?:[\w\s.,&?]|<(?:[\w\s.,&?]|<(?:[\w\s.,&?]|<[\w\s.,&?]*>)*>)*>)*>/,
		inside: {
			'class-name': className,
			'keyword': keywords,
			'punctuation': /[().,:<>]/,
			'operator': /[?&|]/
		}
	},
	'class-name': [
		className,
		{
			// variables and parameters
			// this to support class names (or generic parameters) which do not contain a lower case letter (also works for methods)
			pattern: RegExp(packagePrefix + /\w*(?=\s+\w+\s*[;,=()])/.source),
			inside: className.inside
		}
	],
	'keyword': keywords,
	'boolean': boolean,
	'function': /\b\w+(?=\()/,
	'number': clikeNumber,
	'operator': /\bis!|\b[ai]s\b|--|\+\+|&&|\|\||<<=?|>>=?|~\/=?|[*/%&^|!=<>+-]=?|[~?]/,
	'punctuation': clikePunctuation
}
