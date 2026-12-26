import { languages, rest } from '../core.js';
import { clone } from '../utils/language.js';

/**
 * Functions to construct regular expressions
 * e.g. (interactive ... or (interactive)
 *
 * @param {string} name
 * @returns {RegExp}
 */
var simple_form = name => RegExp(`${par}(?:${name})(?=[\\s\\)])`);
/**
 * booleans and numbers
 *
 * @param {string} pattern
 * @returns {RegExp}
 */
var primitive = pattern => RegExp(`(?<=[\\s([])(?:${pattern})(?=[\\s)])`);

// Patterns in regular expressions

// Symbol name. See https://www.gnu.org/software/emacs/manual/html_node/elisp/Symbol-Type.html
// & and : are excluded as they are usually used for special purposes
var symbol = /(?!\d)[~@$%{}\w^!=<>/*+-]+/.source;
// symbol starting with & used in function arguments
var marker = '&' + symbol;
// Open parenthesis for look-behind
var par = '(?<=\\()';
var endpar = '(?=\\))';
// End the pattern with look-ahead space
var space = '(?=\\s)';
var nestedPar = /(?:[^()]|\((?:[^()]|\((?:[^()]|\((?:[^()]|\((?:[^()]|\([^)]*\))*\))*\))*\))*\))/.source;

var language = {
	// Three or four semicolons are considered a heading.
	// See https://www.gnu.org/software/emacs/manual/html_node/elisp/Comment-Tips.html
	'heading': {
		pattern: /;;;.*/,
		alias: 'comment title'
	},
	'comment': /;.*/,
	'string': {
		pattern: /"(?:\\.|[^\\"])*"/g,
		inside: {
			argument: /[-A-Z]+(?=[.,\s])/,
			symbol: RegExp('`' + symbol + "'")
		}
	},
	'quoted-symbol': {
		pattern: RegExp("#?'" + symbol),
		alias: 'variable symbol'
	},
	'lisp-property': {
		pattern: RegExp(':' + symbol),
		alias: 'property'
	},
	'splice': {
		pattern: RegExp(',@?' + symbol),
		alias: 'symbol variable'
	},
	'keyword': RegExp(par + '(?:and|(?:cl-)?letf|append|by|cl-loop|collect|con[ds]|concat|do|error|finally|for|if|in|(?:lexical-)?let\\*?|message|not|null|or|provide|require|return|setq|unless|use-package|when|while)' + space),
	'declare': {
		pattern: simple_form(/declare/.source),
		alias: 'keyword'
	},
	'interactive': {
		pattern: simple_form(/interactive/.source),
		alias: 'keyword'
	},
	'boolean': primitive(/nil|t/.source),
	'number': primitive(/[+-]?\d+(?:\.\d*)?/.source),
	'defvar': {
		pattern: RegExp(par + 'def(?:const|custom|group|var)\\s+' + symbol),
		inside: {
			'keyword': /^def[a-z]+/,
			'variable': RegExp(symbol)
		}
	},
	'defun': {
		pattern: RegExp(`${par}(?:cl-)?(?:defmacro|defun\\*?)\\s+${symbol}\\s+\\(${nestedPar}*\\)`, 'g'),
		inside: {
			'keyword': /^(?:cl-)?def\S+/,
			// See below, this property needs to be defined later so that it can
			// reference the language object.
			'arguments': null,
			'function': RegExp('(?<=^\\s)' + symbol),
			'punctuation': /[()]/
		}
	},
	'lambda': {
		pattern: RegExp(par + 'lambda\\s+\\(\\s*(?:&?' + symbol + '(?:\\s+&?' + symbol + ')*\\s*)?\\)', 'g'),
		inside: {
			'keyword': /^lambda/,
			// See below, this property needs to be defined later so that it can
			// reference the language object.
			'arguments': null,
			'punctuation': /[()]/
		}
	},
	'car': RegExp(par + symbol),
	// open paren, brackets, and close paren
	'punctuation': /['`,]\(|[()[\]]|(?<=\s)\.(?!\S)/
};

var arg = {
	'lisp-marker': RegExp(marker),
	'varform': {
		pattern: RegExp(`\\(${symbol}\\s+(?=\\S)${nestedPar}*\\)`),
		inside: language
	},
	'argument': {
		pattern: RegExp('(?<=^|[\\s(])' + symbol),
		alias: 'variable'
	},
	[rest]: language
};

var forms = '\\S+(?:\\s+\\S+)*';

var arglist = {
	pattern: RegExp(par + nestedPar + "+" + endpar),
	inside: {
		'rest-vars': {
			pattern: RegExp('&(?:body|rest)\\s+' + forms),
			inside: arg
		},
		'other-marker-vars': {
			pattern: RegExp('&(?:aux|optional)\\s+' + forms),
			inside: arg
		},
		'keys': {
			pattern: RegExp('&key\\s+' + forms + '(?:\\s+&allow-other-keys)?'),
			inside: arg
		},
		'argument': {
			pattern: RegExp(symbol),
			alias: 'variable'
		},
		'punctuation': /[()]/
	}
};

language['lambda'].inside.arguments = arglist;
(language['defun'].inside.arguments = clone(arglist)).inside.sublist = arglist;

languages['emacs-lisp'] = languages.emacs = languages.elisp = languages.lisp = language;
