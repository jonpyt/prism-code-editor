import { languages } from '../core.js';
import { clikeComment } from '../utils/patterns.js';

languages.aql = {
	'comment': clikeComment,
	'property': /(?<=[{,]\s*(?!\s))(?:(?!\d)\w+|(["'´`])(?:\\.|(?!\1)[^\\\n])*\1)(?=\s*:)/g,
	'string': /(["'])(?:\\.|(?!\1)[^\\\n])*\1/g,
	'identifier': /([´`])(?:\\.|(?!\1)[^\\\n])*\1/g,
	'variable': /@@?\w+/,
	'keyword': [
		/(?<=\with\s+\b)count(?=\s+into\b)/i,
		// pseudo keywords get a lookbehind to avoid false positives
		/\b(?:aggregate|all|an[dy]|asc|collect|desc|distinct|filter|f?or|graph|in|inbound|insert|into|k_paths|k_shortest_paths|let|like|limit|none|not|null|outbound|remove|replace|return|shortest_path|sort|update|upsert|window|with)\b|(?<![\w.[])(?:keep|prune|search|to)\b|\options(?=\s*\{)/i,
		/(?<![\w.[])(?:CURRENT|NEW|OLD)\b/,
	],
	'function': /\b(?!\d)\w+(?=\s*\()/,
	'boolean': /\b(?:false|true)\b/i,
	'range': {
		pattern: /\.\./,
		alias: 'operator'
	},
	'number': [
		/\b0b[01]+/i,
		/\b0x[a-f\d]+/i,
		/(?:\B\.\d+|\b(?:0|[1-9]\d*)(?:\.\d+)?)(?:e[+-]?\d+)?/i
	],
	'operator': /\*{2,}|[!=]~|[!=<>]=?|&&|\|\||[*/%+-]/,
	'punctuation': /::|[()[\]{}.,:;?]/
};
