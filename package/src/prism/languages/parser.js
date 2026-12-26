import { languages } from '../core.js';
import { extend, insertBefore } from '../utils/language.js';
import { boolean } from '../utils/patterns.js';
import './markup.js';

var keyword = /(?<!\^)(?:\^(?:case|eval|for|if|switch|throw)\b|@(?:BASE|CLASS|GET(?:_DEFAULT)?|OPTIONS|SET_DEFAULT|USE)\b)/;

var variable = {
	pattern: /(?<!\^)\B\$(?:\w+|(?=[.{]))(?:(?:\.|::?)\w+)*(?:\.|::?)?/,
	inside: {
		'punctuation': /\.|:+/
	}
};

var func = {
	pattern: /(?<!\^)\B[@^]\w+(?:(?:\.|::?)\w+)*(?:\.|::?)?/,
	inside: {
		'keyword': /(?<=^@)(?:GET_|SET_)/,
		'punctuation': /\.|:+/
	}
};

var escape = {
	pattern: /\^(?:[$^;@()[\]{}"':]|#[a-f\d]*)/i,
	alias: 'builtin'
};

var punctuation = /[()[\]{};]/;

var expression = {
	// Allow for 3 levels of depth
	pattern: /(?<!\^)\((?:[^()]|\((?:[^()]|\([^)]*\))*\))*\)/g,
	inside: {
		'string': /(?<!^)(["'])(?:(?!\1)[^^]|\^[\s\S])*\1/,
		'keyword': keyword,
		'variable': variable,
		'function': func,
		'boolean': boolean,
		'number': /\b(?:0x[a-f\d]+|\d+(?:\.\d*)?(?:e[+-]?\d+)?)\b/i,
		'escape': escape,
		'operator': /[~/\\%*+]|!\|\|?|&&?|\|\|?|==|>>|<<|[!<>]=?|-[fd]?|\b(?:def|eq|[gl][et]|in|is|ne)\b/,
		'punctuation': punctuation
	}
};

var parser = languages.parser = extend('html', {
	'parser-comment': {
		pattern: /(?<=\s)#.*/,
		alias: 'comment'
	},
	'expression': expression,
	'keyword': keyword,
	'variable': variable,
	'function': func,
	'escape': escape,
	'punctuation': punctuation
});

insertBefore(parser['tag'].inside['attr-value'][2].inside, 'punctuation', {
	'expression': expression,
	'keyword': keyword,
	'variable': variable,
	'function': func,
	'escape': escape,
	'parser-punctuation': {
		pattern: punctuation,
		alias: 'punctuation'
	}
});

delete parser['markup-bracket'];
