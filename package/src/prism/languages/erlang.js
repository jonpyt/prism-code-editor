import { languages } from '../core.js';
import { boolean } from '../utils/patterns.js';

languages.erlang = {
	'comment': /%.+/,
	'string': /"(?:\\.|[^\\\n"])*"/g,
	'quoted-function': {
		pattern: /'(?:\\.|[^\\\n'])+'(?=\()/,
		alias: 'function'
	},
	'quoted-atom': {
		pattern: /'(?:\\.|[^\\\n'])+'/,
		alias: 'atom'
	},
	'boolean': boolean,
	'keyword': /\b(?:after|begin|case|catch|end|fun|if|of|receive|try|when)\b/,
	'number': [
		/\$\\?./,
		/\b\d+#[a-z\d]+/i,
		/(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i
	],
	'function': /\b[a-z][\w@]*(?=\()/,
	// Look-behind is used to prevent wrong highlighting of atoms containing "@"
	'variable': /(?<!@)(?:\b|\?)[A-Z_][\w@]*/,
	'operator': /[:=<>/]=|=[:/]=|\+\+?|--?|[!=/*]|\b(?:andalso|b?and|b?not|b?x?or|bs[lr]|div|orelse|rem)\b|(?<!<)<(?!<)|(?<!>)>(?!>)/,
	'atom': /\b[a-z][\w@]*/,
	'punctuation': /[()[\]{}.,:;#|]|<<|>>/

};
