import { languages } from '../core.js';
import { clone, insertBefore } from '../utils/language.js';
import './javascript.js';

var flow = languages.flow = clone(languages.js);

insertBefore(flow, 'keyword', {
	'type': {
		pattern: /\b(?:[Bb]oolean|Function|[Nn]umber|[Ss]tring|[Ss]ymbol|any|mixed|null|void)\b/,
		alias: 'class-name'
	}
});
flow['function-variable'].pattern = /(?!\d)(?:(?!\s)[$\w\xa0-\uffff])+(?=\s*=\s*(?:function\b|(?:\([^()]*\)(?:\s*:\s*\w+)?|(?!\d)(?:(?!\s)[$\w\xa0-\uffff])+)\s*=>))/i;
delete flow['parameter'];

insertBefore(flow, 'operator', {
	'flow-punctuation': {
		pattern: /\{\||\|\}/,
		alias: 'punctuation'
	}
});

flow.keyword.unshift(/(?<![$\w])(?:Class|declare|opaque|type|\$(?:Diff|Enum|Exact|Keys|ObjMap|PropertyType|Record|Shape|Subtype|Supertype|await))\b(?!\$)/);
