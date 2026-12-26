import { languages } from '../core.js';
import { extend, insertBefore } from '../utils/language.js';
import './scheme.js';

insertBefore(
	languages.rkt = languages.racket = extend('scheme', {
		// the racket lambda syntax is a lot more complex, so we won't even attempt to capture it.
		// this will just prevent false positives of the `function` pattern
		'lambda-parameter': /(?<=[(\[]lambda\s+[(\[])[^()[\]'\s]+/,
	}),
	'string', {
		'lang': {
			pattern: /^#lang.+/mg,
			alias: 'keyword'
		}
	}
);
