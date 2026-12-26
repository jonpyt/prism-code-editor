import { languages, tokenize } from '../core.js';
import { embeddedIn } from '../utils/templating.js';
import './markup.js';

var expression = {
	pattern: /[\s\S]+/
};

var smarty = expression.inside = {
	'string': [
		{
			pattern: /"(?:\\.|[^\\\n"])*"/g,
			inside: {
				'interpolation': {
					pattern: /\{[^{}]*\}|`[^`]*`/,
					inside: {
						'interpolation-punctuation': {
							pattern: /^.|[`}]$/g,
							alias: 'punctuation'
						},
						'expression': expression
					}
				},
				'variable': /\$\w+/
			}
		},
		/'(?:\\.|[^\\\n'])*'/g,
	],
	'keyword': /(?<=^\{\/?)[a-z_]\w*\b(?!\()/gi,
	'delimiter': {
		pattern: /^\{\/?|\}$/g,
		alias: 'punctuation'
	},
	'number': /\b0x[a-fA-F\d]+|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:[Ee][+-]?\d+)?/,
	'variable': /\$(?!\d)\w+|#(?!\d)\w+#|(?<=\.|->|\w\s*=)(?!\d)\w+\b(?!\()|(?<=\[)(?!\d)\w+(?=\])/,
	'function': /(?<=\|\s*(?!\s))@?[a-z_]\w*|\b[a-z_]\w*(?=\()/i,
	'attr-name': /\b[a-z_]\w*(?=\s*=)/i,
	'boolean': /\b(?:false|true|no|off|on|yes)\b/,
	'punctuation': /[()[\]{}.,:`]|->/,
	'operator': [
		/[%/*+-]|===|[!=<>]=?|&&|\|\|?/,
		/\bis\s+(?:not\s+)?(?:div|even|odd)(?:\s+by)?\b/,
		/\b(?:and|eq|[gl][te]|[gl]te|mod|neq?|not|or)\b/,
	]
};

languages.smarty = {
	'ignore-literal': /(?<=\{literal\})(?!\{\/literal\})[\s\S]+?(?=\{\/literal\})/g,
	'embedded-php': {
		pattern: /(?<=\{php\})(?!\{\/php\})[\s\S]+?(?=\{\/php\})/g,
		alias: 'language-php',
		inside: 'php'
	},
	'smarty-comment': {
		pattern: /\{\*[\s\S]*?\*\}/g,
		alias: 'comment'
	},
	'smarty': {
		pattern: RegExp('<>|<>|<>)*})*})*}'.replace(/<>/g, `{(?:[^{}"']|"(?:\\\\.|[^\\\\\n"])*"|'(?:\\\\.|[^\\\\\n'])*'`), 'g'),
		alias: 'language-smarty',
		inside: smarty
	},
	[tokenize]: embeddedIn('html')
}
