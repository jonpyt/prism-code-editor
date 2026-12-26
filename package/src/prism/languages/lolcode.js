import { languages } from '../core.js';

languages.lolcode = {
	'comment': /\bOBTW\s[\s\S]*?\sTLDR\b|\bBTW.+/,
	'string': {
		pattern: /"(?::.|[^":])*"/g,
		inside: {
			'variable': /:\{[^}]+\}/,
			'symbol': [
				/:\([a-f\d]+\)/i,
				/:\[[^\]]+\]/,
				/:[)>o":]/
			]
		}
	},
	'number': /(?:\B-)?(?:\b\d+(?:\.\d*)?|\B\.\d+)/,
	'symbol': {
		pattern: /(?<!\S)(?:A )?(?:BUKKIT|NOOB|NUMBAR|NUMBR|TROOF|YARN)(?![^\s,])/,
		inside: {
			'keyword': /A(?!\S)/
		}
	},
	'label': {
		pattern: /(?<=(?<!\S)IM (?:IN|OUTTA) YR )[a-zA-Z]\w*/,
		alias: 'string'
	},
	'function': {
		pattern: /((?:^|\s)(?:HOW IZ I|I IZ|IZ) )[a-zA-Z]\w*/,
		lookbehind: true
	},
	'keyword': /(?:(?<!\S)(?:AN|FOUND YR|GIMMEH|GTFO|HAI|HAS A|HOW IZ I|I HAS A|I IZ|IF U SAY SO|IM IN YR|IM OUTTA YR|IS NOW(?: A)?|ITZ(?: A)?|IZ|KTHX|KTHXBYE|LIEK(?: A)?|MAEK|MEBBE|MKAY|NERFIN|NO WAI|O HAI IM|O RLY\?|OIC|OMG|OMGWTF|R|SMOOSH|SRS|TIL|UPPIN|VISIBLE|WILE|WTF\?|YA RLY|YR)|'Z)(?![^\s,])/,
	'boolean': /(?<!\S)(?:FAIL|WIN)(?![^\s,])/,
	'variable': /(?<!\S)IT(?![^\s,])/,
	'operator': /(?<!\S)(?:NOT|BOTH SAEM|DIFFRINT|(?:ALL|ANY|BIGGR|BOTH|DIFF|EITHER|MOD|PRODUKT|QUOSHUNT|SMALLR|SUM|WON) OF)(?![^\s,])/,
	'punctuation': /\.{3}|…|,|!/
};
