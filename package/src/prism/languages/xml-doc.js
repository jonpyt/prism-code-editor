import { languages } from '../core.js';
import { insertBefore } from '../utils/language.js';
import './markup.js';

for (var lang of ['csharp', 'fsharp', 'vbnet']) {
	if (languages[lang]) {
		insertBefore(languages[lang], 'comment', {
			'doc-comment': {
				pattern: lang == 'vbnet' ? /'''.*/g : /\/\/\/.*/g,
				alias: 'comment',
				inside: {
					'tag': languages.markup.tag
				}
			}
		});
	}
}
