import { languages, tokenize } from '../core.js';
import { boolean, clikeString, dotPunctuation } from '../utils/patterns.js';
import { embeddedIn } from '../utils/templating.js';
import './markup.js';

var numberPattern = /\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b|\b0x[A-F\d]+\b/;

languages.soy = {
	'ignore-literal': /(?<=\{literal\})(?!\{\/literal\})[\s\S]+?(?=\{\/literal\})/g,
	'soy': {
		pattern: /\{\{.+?\}\}|\{.+?\}|(?<!\S)\/\/.*|\/\*[\s\S]*?\*\//g,
		alias: 'language-soy',
		inside: {
			'comment': /(?<!\S)\/\/.*|\/\*[\s\S]*?\*\//,
			'command-arg': {
				pattern: /(?<=\{+\/?\s*(?:alias|call|delcall|delpackage|deltemplate|namespace|template)\s+(?!\s))\.?[\w.]+/,
				alias: 'string',
				inside: dotPunctuation
			},
			'parameter': {
				pattern: /(?<=\{+\/?\s*@?param\??\s+(?!\s))\.?[\w.]+/,
				alias: 'variable'
			},
			'keyword': /(?<=\{+\/?[^\S\n]*(?![\s{]))(?:\\[nrt]|alias|call|case|css|default|delcall|delpackage|deltemplate|elseif|else|fallbackmsg|foreach|for|ifempty|if|lb|let|literal|msg|namespace|nil|@?param\??|rb|sp|switch|template|xid)|\b(?:any|as|attributes|bool|css|float|html|int?|js|list|map|null|number|string|uri)\b/,
			'delimiter': {
				pattern: /^\{+\/?|\/?\}+$/g,
				alias: 'punctuation'
			},
			'property': /\w+(?==)/,
			'variable': {
				pattern: /\$(?!\d)\w+(?:\??(?:\.\w+|\[[^\]]+\]))*/,
				inside: {
					'string': clikeString,
					'number': numberPattern,
					'punctuation': /[[\].?]/
				}
			},
			'string': clikeString,
			'function': /\w+(?=\()|(?<=\|[^\S\n]*\b)\w+/,
			'boolean': boolean,
			'number': numberPattern,
			'operator': /\?:?|[=<>]=?|!=|[%/*+-]|\b(?:and|not|or)\b/,
			'punctuation': /[()[\]{}.,:|]/
		}
	},
	[tokenize]: embeddedIn('html')
};
