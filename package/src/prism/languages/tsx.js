import { languages } from '../core.js';
import { addJsxTag, space } from '../utils/jsx-shared.js';
import { insertBefore } from '../utils/language.js';
import { re } from '../utils/shared.js';
import './jsx.js';
import './typescript.js';

var tsx = addJsxTag(languages.ts, 'tsx');
var tag = tsx['tag'];
var generic = /<(?:[^<>=]|=[^<]|=?<(?:[^<>]|<[^<>]*>)*>)*>/.source;

// This will prevent collisions between TSX tags and TS generic types.
// Idea by https://github.com/karlhorky
// Discussion: https://github.com/PrismJS/prism/issues/2594#issuecomment-710666928
tag.pattern = RegExp(`(?<=^|[^\\w$]|(?=</))${
	tag.pattern.source.replace(space, space + `|(?:${space})*${generic}`)
}`, 'g');

insertBefore(tag.inside, 'attr-value', {
	'generic': {
		pattern: re(/(^<0>*)<1>/.source, [space, generic]),
		lookbehind: true,
		alias: 'class-name',
		inside: tsx['class-name'].inside
	}
});
