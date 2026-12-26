import { languages, rest } from '../core.js';
import { boolean, clikeComment, clikeString, dotPunctuation } from '../utils/patterns.js';

var maybeClassName = {
	'maybe-class-name': /^[A-Z].*/
};

var parameter = {
	pattern: /(?<=function(?:\s+(?!\d)(?:(?!\s)[$\w\xa0-\uffff])+)?\s*\(\s*(?!\s))(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))|(?<=^|[^$\w\xa0-\uffff]|\s)(?!\d)(?:(?!\s)[$\w\xa0-\uffff])+(?=\s*=>)|(?<=\(\s*(?!\s))(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)|(?<=(?:(?:\b|\s|^)(?!(?:as|async|await|break|case|catch|continue|default|do|else|finally|for|if|return|switch|throw|try|while|yield|class|const|debugger|delete|enum|extends|function|[gs]et|export|from|import|implements|in|instanceof|interface|let|new|null|of|package|private|protected|public|static|super|this|typeof|undefined|var|void|with)(?![$\w\xa0-\uffff]))(?:(?!\d)(?:(?!\s)[$\w\xa0-\uffff])+\s*)\(\s*|\]\s*\(\s*)(?!\s))(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/
};

var interpolationInside = {
	'interpolation-punctuation': {
		pattern: /^..|\}$/g,
		alias: 'punctuation'
	}
};

parameter.inside = interpolationInside[rest] = languages.js = languages.javascript = {
	'doc-comment': {
		pattern: /\/\*\*(?!\/)[\s\S]*?(?:\*\/|$)/g,
		alias: 'comment',
		inside: 'jsdoc'
	},
	'comment': clikeComment,
	'hashbang': {
		pattern: /^#!.*/g,
		alias: 'comment'
	},
	'template-string': {
		pattern: /`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})*\}|(?!\$\{)[^\\`])*`/g,
		inside: {
			'template-punctuation': {
				pattern: /^`|`$/,
				alias: 'string'
			},
			'interpolation': {
				pattern: /(?<=(?<!\\)(?:\\\\)*(?=\$))\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})*\}/,
				inside: interpolationInside
			},
			'string': /[\s\S]+/
		}
	},
	'string-property': {
		pattern: /(?<=(?:^|[,{])[ \t]*(?!\s))(["'])(?:\\[\s\S]|(?!\1)[^\\\n])*\1(?=\s*:)/mg,
		alias: 'property'
	},
	'string': clikeString,
	'regex': {
		pattern: /(?<=(?:^|[^$\w\xa0-\uffff"'`.)\]\s]|\b(?:return|yield))\s*(?=\/))\/(?:(?:\[(?:\\.|[^\\\n\]])*\]|\\.|[^\\\n/[])+\/[dgimyus]{0,7}|(?:\[(?:\\.|[^\\\n[\]]|\[(?:\\.|[^\\\n[\]]|\[(?:\\.|[^\\\n[\]])*\])*\])*\]|\\.|[^\\\n/[])+\/[dgimyus]{0,7}v[dgimyus]{0,7})(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?!\/\*|[^()[\]{}.,:;?`\n%&|^!=<>/*+-]))/g,
		inside: {
			'regex-flags': /\w+$/,
			'regex-delimiter': /^\/|\/$/,
			'regex-source': {
				pattern: /.+/,
				alias: 'language-regex',
				inside: 'regex'
			}
		}
	},
	'class-name': [
		{
			pattern: /(?<=\b(?:class|extends|implements|instanceof|interface|new)\s+(?!\s))(?!\d)(?:(?!\s)[$\w\xa0-\uffff.])+/,
			inside: dotPunctuation
		},
		/(?<=^|[^$\w\xa0-\uffff]|\s)(?![a-z\d])(?:(?!\s)[$\w\xa0-\uffff])+(?=\.(?:constructor|prototype)\b)/
	],
	// This must be declared before keyword because we use "function" inside the look-forward
	'function-variable': {
		pattern: /#?(?!\d)(?:(?!\s)[$\w\xa0-\uffff])+(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^)]*\))*\)|(?!\d)(?:(?!\s)[$\w\xa0-\uffff])+)\s*=>))/,
		alias: 'function',
		inside: maybeClassName
	},
	'parameter': parameter,
	'constant': /\b[A-Z](?:[A-Z_]|\dx?)*\b/,
	'keyword': [
		{
			pattern: /(?<=^|[^.]|\.{3}\s*\b)\b(?:as|assert(?=\s*\{)|export|from(?!\s*[^\s"'])|import)\b/,
			alias: 'module'
		},
		{
			pattern: /(?<=^|[^.]|\.{3}\s*\b)\b(?:await|break|case|catch|continue|default|do|else|finally|for|if|return|switch|throw|try|while|yield)\b/,
			alias: 'control-flow'
		},
		/(?<=^|[^.]|\.{3}\s*\b)\b(?:async(?!\s*[^\s($\w\xa0-\uffff])|class|const|debugger|delete|enum|extends|function|[gs]et(?!\s*[^\s#[$\w\xa0-\uffff])|implements|in|instanceof|interface|let|new|null|of|package|private|protected|public|static|super|this|typeof|undefined|var|void|with)\b/
	],
	'boolean': boolean,
	// Allow for all non-ASCII characters (See http://stackoverflow.com/a/2008444)
	'function': {
		pattern: /#?(?!\d)(?:(?!\s)[$\w\xa0-\uffff])+(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,
		inside: maybeClassName
	},
	'number': /(?<![$\w])(?:NaN|Infinity|0[bB][01]+(?:_[01]+)*n?|0[oO][0-7]+(?:_[0-7]+)*n?|0[xX][a-fA-F\d]+(?:_[a-fA-F\d]+)*n?|\d+(?:_\d+)*n|(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?)(?![$\w])/,
	'literal-property': {
		pattern: /(?<=[\n,{][ \t]*(?!\s))(?!\d)(?:(?!\s)[$\w\xa0-\uffff])+(?=\s*:)/,
		alias: 'property'
	},
	'operator': [
		{
			pattern: /=>/,
			alias: 'arrow'
		},
		/--|\+\+|(?:\*\*|&&|\|\||[!=]=|>>>?|<<|[%&|^!=<>/*+-]|\?\?)=?|\.{3}|\?(?!\.)|~|:/
	],
	'property-access': {
		pattern: /(?<=\.\s*(?!\s))#?(?!\d)(?:(?!\s)[$\w\xa0-\uffff])+/,
		inside: maybeClassName
	},
	'maybe-class-name': /(?<![$\w\xa0-\uffff])[A-Z][$\w\xa0-\uffff]+/,
	'punctuation': /\?\.|[()[\]{}.,:;]/
};
