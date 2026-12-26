import { languages } from '../core.js';

/** @param {string} pattern */
var value = pattern => RegExp('(?<=[ \t])(?:' + pattern + ')(?![^\\s;])', 'i');

languages.csp = {
	'directive': {
		pattern: /(?<=^|[\s;])(?:base-uri|block-all-mixed-content|(?:child|connect|default|font|frame|img|manifest|media|object|prefetch|script|style|worker)-src|disown-opener|form-action|frame-(?:ancestors|options)|input-protection(?:-(?:clip|selectors))?|navigate-to|plugin-types|policy-uri|referrer|reflected-xss|report-(?:to|uri)|require-sri-for|sandbox|(?:script|style)-src-(?:attr|elem)|upgrade-insecure-requests)(?![^\s;])/i,
		alias: 'property'
	},
	'scheme': value(/[a-z][a-z\d.+-]*:/.source),
	'none': {
		pattern: value(/'none'/.source),
		alias: 'keyword'
	},
	'nonce': {
		pattern: value(/'nonce-[\w=/+-]+'/.source),
		alias: 'number'
	},
	'hash': {
		pattern: value(/'sha(?:256|384|512)-[\w=/+-]+'/.source),
		alias: 'number'
	},
	'host': {
		pattern: value(
			/[a-z][a-z\d.+-]*:\/\/[^\s;,']*|\*[^\s;,']*|[a-z\d-]+(?:\.[a-z\d-]+)+(?::[\d*]+)?(?:\/[^\s;,']*)?/.source
		),
		alias: 'url',
		inside: {
			'important': /\*/
		}
	},
	'keyword': [
		{
			pattern: value(/'unsafe-[a-z-]+'/.source),
			alias: 'unsafe'
		},
		{
			pattern: value(/'[a-z-]+'/.source),
			alias: 'safe'
		},
	],
	'punctuation': /;/
};
