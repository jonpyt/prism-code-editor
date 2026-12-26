import { languages } from '../core.js';
import { re, replace } from '../utils/shared.js';

// Pascaligo is a layer 2 smart contract language for the tezos blockchain

var type = replace(/(?:\b\w+<0>?|<0>)/.source, [/\((?:[^()]|\((?:[^()]|\([^)]*\))*\))*\)/.source]);

var classNameInside = {};

var pascaligo = languages.pascaligo = {
	'comment': /\(\*[\s\S]+?\*\)|\/\/.*/,
	'string': /(["'`])(?:\\[\s\S]|(?!\1)[^\\])*\1|\^[a-z]/gi,
	'class-name': {
		pattern: re(/(?<=(?:\btype\s+\w+\s+is\s|:)\s*(?!\s))<0>|<0>(?=\s+is\b)/.source, [type], 'gi'),
		inside: classNameInside
	},
	'keyword': /(?<!&)\b(?:begin|block|case|const|else|end|fail|for|from|function|if|is|nil|of|remove|return|skip|then|type|var|while|with)\b/i,
	'boolean': /(?<!&)\b(?:false|true)\b/i,
	'builtin': /(?<!&)\b(?:bool|int|list|map|nat|record|string|unit)\b/i,
	'function': /\b\w+(?=\s*\()/,
	'number': [
		// Hexadecimal, octal and binary
		/%[01]+|&[0-7]+|\$[a-f\d]+/i,
		// Decimal
		/\b\d+(?:\.\d+)?(?:e[+-]?\d+)?(?:mtz|n)?/i
	],
	'operator': /->|=\/=|\.\.|\*\*|:=|<>|>>|<<|[<>/*+-]=?|[@|^=]|\b(?:and|mod|or)\b/,
	'punctuation': /\(\.|\.\)|[()[\]{}.,:;]/
};

['comment', 'keyword', 'builtin', 'operator', 'punctuation'].forEach(key => {
	classNameInside[key] = pascaligo[key];
});
