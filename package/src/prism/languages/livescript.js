import { languages, rest } from '../core.js';

var interpolationInside = {
	'interpolation-punctuation': {
		pattern: /^..|\}$/g,
		alias: 'variable'
	}
};

interpolationInside[rest] = languages.livescript = {
	'comment': /#.*|\/\*[\s\S]*?\*\//,
	'interpolated-string': {
		pattern: /"""(?:\\[\s\S]|[^\\])*?"""|"(?:\\[\s\S]|[^\\])*?"/g,
		inside: {
			'variable': /(?<!\\)#[a-z_](?:-?[a-z]|[\d_])*/m,
			'interpolation': {
				pattern: /(?<!\\)#\{[^}]+\}/m,
				inside: interpolationInside
			},
			'string': /[\s\S]+/
		}
	},
	'string': [
		/'''(?:\\[\s\S]|[^\\])*?'''|'(?:\\[\s\S]|[^\\])*?'|<\[[\s\S]*?\]>/g,
		/\\[^\s,;\])}]+/
	],
	'regex': [
		{
			pattern: /\/\/(?:\[[^\n\]]*\]|\\.|(?!\/\/)[^\\[])+\/\/[gimyu]{0,5}/g,
			inside: {
				'comment': /#.*/,
			}
		},
		/\/(?:\[[^\n\]]*\]|\\.|[^\\\n/[])+\/[gimyu]{0,5}/g
	],
	'keyword': /(?<!-)\b(?:break|case|catch|class|const|continue|default|do|else|extends|fallthrough|finally|for ever|for|function|if|implements|it|let|loop|new|null|otherwise|own|return|super|switch|that|[tw]hen|this|throw|try|unless|until|var|void|while|yield)(?!-)\b/m,
	'keyword-operator': {
		pattern: /(?<!-)\b(?:(?:delete|require|typeof)!|(?:and|by|delete|export|from|import all|import|in|instanceof|isnt|is not|is|not|of|til|to|typeof|with|x?or)(?!-)\b)/m,
		alias: 'operator'
	},
	'boolean': /(?<!-)\b(?:false|true|no|off|on|yes)(?!-)\b/m,
	'argument': {
		// Don't match .&. nor &&
		pattern: /(?<=^|(?!\.&\.)[^&])&(?!&)\d*/m,
		alias: 'variable'
	},
	'number': /\b(?:\d+~[a-z\d]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[a-z]\w*)?)/i,
	'identifier': /[a-z_](?:-?[a-z]|[\d_])*/i,
	// Full list, in order:
	// Spaced .
	// .= .~ .. ...
	// .&. .^. .<<. .>>. .>>>.
	// := :: ::=
	// &&
	// || |>
	// < << <<< <<<<
	// <- <-- <-! <--!
	// <~ <~~ <~! <~~!
	// <| <= <?
	// > >> >= >?
	// - -- -> -->
	// + ++
	// @ @@
	// % %%
	// * **
	// ! != !~=
	// !~> !~~>
	// !-> !-->
	// ~ ~> ~~> ~=
	// = ==
	// ^ ^^
	// / ?
	'operator': /(?<= )\.(?= )|\.[=~]|\.{2,3}|\.(?:[&|^]|>>>?|<<)\.|::?=|::|&&|\|[|>]|<--?!?|<~~?!?|<[|?=]|<{1,4}|>[>=?]?|--?>?|\+\+?|@@?|%%?|\*\*?|!--?>|!~?~>|!~?=?|~=|~~?>?|==?|\^\^?|[/?]/,
	'punctuation': /[()[\]{}.,:;|`]/
};
