import { languages, tokenize, withoutTokenizer } from '../core.js';

var expressionDef = /\{[^\n[\]{}]*\}/g;

var params = {
	'quoted-string': {
		pattern: /"(?:\\.|[^\\"])*"/,
		alias: 'operator'
	},
	'command-param-id': {
		pattern: /(?<=\s)\w+:/,
		alias: 'property'
	},
	'command-param-value': [
		{
			pattern: expressionDef,
			alias: 'selector',
		},
		{
			pattern: /(?<=[ \t])\S+/g,
			alias: 'operator',
		},
		{
			pattern: /\S(?:.*\S)?/,
			alias: 'operator',
		}
	]
};

/**
 * @param {string} input
 * @returns {boolean}
 */
var isBadLine = input => {
	for (var brackets = '[]{}', stack = [], s = 0, i = 0, l = input.length; i < l; ) {
		var bracketsIndex = brackets.indexOf(input[i++]);
		if (bracketsIndex + 1) {
			if (bracketsIndex % 2) {
				if (stack[--s] != bracketsIndex) return true;
			} else stack[s++] = bracketsIndex + 1;
		}
	}
	return s;
}

languages.nani = languages.naniscript = {
	// ; ...
	'comment': /(?<=^[ \t]*(?=;)).+/m,
	// > ...
	// Define is a control line starting with '>' followed by a word, a space and a text.
	'define': {
		pattern: /^>.+/m,
		alias: 'tag',
		inside: {
			'value': {
				pattern: /(?<=^>\w+[ \t]+(?!\s))[^{}\n]+/,
				alias: 'operator'
			},
			'key': /(?<=^>)\w+/,
		}
	},
	// # ...
	'label': {
		pattern: /(?<=^[ \t]*(?=#))#[ \t]*\w+[ \t]*$/m,
		alias: 'regex'
	},
	'command': {
		pattern: /(?<=^[ \t]*(?=@))@\w+(?=[ \t]|$).*/m,
		alias: 'function',
		inside: {
			'command-name': /^@\w+/,
			'expression': {
				pattern: expressionDef,
				alias: 'selector'
			},
			'command-params': {
				pattern: /\s*\S[\s\S]*/,
				inside: params
			},
		}
	},
	// Generic is any line that doesn't start with operators: ;>#@
	'generic-text': {
		pattern: /(?<=^[ \t]*(?![#@>;\s])).+/m,
		alias: 'punctuation',
		inside: {
			// \{ ... \} ... \[ ... \] ... \"
			'escaped-char': /\\[[\]{}"]/,
			'expression': {
				pattern: expressionDef,
				alias: 'selector'
			},
			'inline-command': {
				pattern: /\[[ \t]*\w[^\n[\]]*\]/g,
				alias: 'function',
				inside: {
					'start-stop-char': /[[\]]/,
					'command-params': {
						pattern: /(?<=^[ \t]*\w+\b)[\s\S]+/,
						inside: params
					},
					'command-param-name': {
						pattern: /\w+/,
						alias: 'name',
					},
				}
			}
		}
	},
	[tokenize](code, grammar) {
		var tokens = withoutTokenizer(code, grammar);
		var position = 0;
		var i = 0, l = tokens.length;
		while (i < l) {
			var token = tokens[i++];
			var length = token.length;
			var content;

			if (token.type == 'generic-text') {
				content = code.slice(position, position + length);
				if (isBadLine(content)) {
					token.type = 'bad-line';
					token.content = content;
				}
			}

			position += length;
		}
		return tokens;
	}
};
