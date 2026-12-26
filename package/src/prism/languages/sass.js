import { languages } from '../core.js';
import { extend, insertBefore } from '../utils/language.js';
import './css.js';

var variable = /\$[-\w]+|#\{\$[-\w]+\}/;
var operator = /[%/*+]|[!=]=|<=?|>=?|\b(?:and|not|or)\b|(?<=\s)-(?!\S)/;

var sass = languages.sass = extend('css', {
	// Sass comments don't need to be closed, only indented
	'comment': /(?<=^([ \t]*)(?=\/))\/[/*].*(?:$\s*?\n\1[ \t]+\S.*)*/mg
});

insertBefore(sass, 'atrule', {
	// We want to consume the whole line
	'atrule-line': {
		// Includes support for = and + shortcuts
		pattern: /^(?:[ \t]*)[@+=].+/mg,
		inside: {
			'atrule': /(?:@[\w-]+|[+=])/
		}
	}
});
delete sass.atrule;

insertBefore(sass, 'property', {
	// We want to consume the whole line
	'variable-line': {
		pattern: /^[ \t]*\$.+/mg,
		inside: {
			'punctuation': /:/,
			'variable': variable,
			'operator': operator
		}
	},
	// We want to consume the whole line
	'property-line': {
		pattern: /^[ \t]*(?:[^:\s]+ *:.*|:[^:\s].*)/mg,
		inside: {
			'property': /[^:\s]+(?=\s*:)|(?<=:)[^:\s]+/,
			'punctuation': /:/,
			'variable': variable,
			'operator': operator,
			'important': sass.important
		}
	}
});
delete sass.property;
delete sass.important;

// Now that whole lines for other patterns are consumed,
// what's left should be selectors
insertBefore(sass, 'punctuation', {
	'selector': /(?<=^([ \t]*)(?!\s))\S(?:,[^\n,]+|[^\n,]*)(?:,[^\n,]+)*(?:,\n\1[ \t]+\S(?:,[^\n,]+|[^\n,]*)(?:,[^\n,]+)*)*/mg
});
