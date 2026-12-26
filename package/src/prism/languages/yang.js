import { languages } from '../core.js';
import { boolean, clikeComment } from '../utils/patterns.js';

languages.yang = {
	// https://tools.ietf.org/html/rfc6020#page-34
	// http://www.yang-central.org/twiki/bin/view/Main/YangExamples
	'comment': clikeComment,
	'string': /"(?:\\.|[^\\"])*"|'[^']*'/g,
	'keyword': /(?<=^|[{};\n][ \t]*\b)[a-z_][\w.-]*/i,
	'namespace': /(?<=\s)[a-z_][\w.-]*(?=:)/i,
	'boolean': boolean,
	'operator': /\+/,
	'punctuation': /[{}:;]/
};
