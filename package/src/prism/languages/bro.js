import { languages } from '../core.js';
import { clikeString, clikeNumber, clikePunctuation } from '../utils/patterns.js';

languages.bro = {

	'comment': {
		pattern: /(?<![\\$])#.*/,
		inside: {
			'italic': /\b(?:FIXME|TODO|XXX)\b/
		}
	},

	'string': clikeString,

	'boolean': /\b[TF]\b/,

	'function': /(?<=\b(?:event|function|hook)[ \t]+\b)\w+(?:::\w+)?/,

	'builtin': /(?:@(?:load(?:-(?:plugin|sigs))?|unload|prefixes|ifn?def|else|(?:end)?if|DIR|FILENAME))|(?:&?(?:add_func|create_expire|default|delete_func|encrypt|error_handler|expire_func|group|log|mergeable|optional|persistent|priority|raw_output|read_expire|redef|rotate_interval|rotate_size|synchronized|type_column|write_expire))/,

	'constant': /(?<=\bconst[ \t]+\b)\w+/i,

	'keyword': /\b(?:add|addr|alarm|any|bool|break|const|continue|count|delete|double|else|enum|event|export|file|for|function|global|hook|if|int?|interval|local|module|next|of|opaque|pattern|port|print|record|return|schedule|set|string|subnet|table|time|timeout|using|vector|when)\b/,

	'operator': /--|\+\+|&&?|::|\|\|?|[!=<>+-]=?|\??\$|[?/*~^%]/,

	'number': clikeNumber,

	'punctuation': clikePunctuation
};
