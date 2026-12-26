import { languages } from '../core.js';
import { extend, insertBefore } from '../utils/language.js';
import './php.js';
import './javadoclike.js';

insertBefore(
	languages.phpdoc = extend('javadoclike', {
		'parameter': /(?<=@(?:global|param|property(?:-read|-write)?|var)\s+(?:(?:\b[a-zA-Z]\w*|[|\\[\]])+\s+)?(?=\$))\$\w+/
	}),
	'keyword', {
		'class-name': {
			pattern: /(?<=@(?:global|package|param|property(?:-read|-write)?|return|subpackage|throws|var)\s+(?!\s))(?:\b[a-zA-Z]\w*|[|\\[\]])+/,
			inside: {
				'keyword': /\b(?:array|bool|boolean|callback|double|false|true|float|int|integer|mixed|null|object|resource|self|string|void)\b/,
				'punctuation': /[|\\()[\]]/
			}
		}
	}
);
