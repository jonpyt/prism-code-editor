import { languages } from '../core.js';

var funcPattern = /\\(?:[^a-z()[\]]|[a-z*]+)/i;
var insideEqu = {
	'equation-command': {
		pattern: funcPattern,
		alias: 'regex'
	}
};

languages.context = languages.tex = languages.latex = {
	'comment': /%.*/,
	// the verbatim environment prints whitespace to the document
	'cdata': /(?<=\\begin\{((?:lstlisting|verbatim)\*?)\})(?!\\end\{\1\})[\s\S]+?(?=\\end\{\1\})/,
	/*
	 * equations can be between $$ $$ or $ $ or \( \) or \[ \]
	 * (all are multiline)
	 */
	'equation': {
		pattern: /\$\$(?:\\[\s\S]|[^\\$])+\$\$|\$(?:\\[\s\S]|[^\\$])+\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|(?<=\\begin\{((?:align|eqnarray|equation|gather|math|multline)\*?)\})(?!\\end\{\1\})[\s\S]+?(?=\\end\{\1\})/,
		alias: 'string',
		inside: insideEqu
	},
	/*
	 * arguments which are keywords or references are highlighted
	 * as keywords
	 */
	'keyword': /(?<=\\(?:begin|cite|documentclass|end|label|ref|usepackage)(?:\[[^\]]+\])?\{)[^}]+(?=\})/,
	'url': /(?<=\\url\{)[^}]+(?=\})/,
	/*
	 * section or chapter headlines are highlighted as bold so that
	 * they stand out more
	 */
	'headline': {
		pattern: /(?<=\\(?:chapter|frametitle|paragraph|part|section|subparagraph|subsection|subsubparagraph|subsubsection|subsubsubparagraph)\*?(?:\[[^\]]+\])?\{)[^}]+(?=\})/,
		alias: 'class-name'
	},
	'function': {
		pattern: funcPattern,
		alias: 'selector'
	},
	'punctuation': /[[\]{}&]/
};
