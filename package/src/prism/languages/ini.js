import { languages } from '../core.js';

languages.ini = {

	/**
	 * The component mimics the behavior of the Win32 API parser.
	 *
	 * @see {@link https://github.com/PrismJS/prism/issues/2775#issuecomment-787477723}
	 */

	'comment': /(?<=^[ \f\t\v]*(?=[#;])).+/m,
	'section': {
		pattern: /(?<=^[ \f\t\v]*(?=\[))[^\n\]]+\]?/m,
		inside: {
			'section-name': {
				pattern: /(^\[[ \f\t\v]*)[^ \f\t\v\]]+(?:[ \f\t\v]+[^ \f\t\v\]]+)*/,
				lookbehind: true,
				alias: 'selector'
			},
			'punctuation': /[[\]]/
		}
	},
	'key': {
		pattern: /(^[ \f\t\v]*)[^ \f\n\t\v=]+(?:[ \f\t\v]+[^ \f\n\t\v=]+)*(?=[ \f\t\v]*=)/m,
		lookbehind: true,
		alias: 'attr-name'
	},
	'value': {
		pattern: /(=[ \f\t\v]*)[^ \f\n\t\v]+(?:[ \f\t\v]+[^ \f\n\t\v]+)*/,
		lookbehind: true,
		alias: 'attr-value',
		inside: {
			'inner-value': /(?<=^(["'])).+(?=\1$)/,
		}
	},
	'punctuation': /=/
};
