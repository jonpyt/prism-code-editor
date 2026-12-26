import { languages } from '../core.js';

languages.mermaid = {
	'comment': /%%.*/g,

	'style': {
		pattern: /(?<=^[ \t]*(?:classDef|linkStyle|style)[ \t]+[$\w-]+[ \t]+\b)\w.*[^\s;]/m,
		inside: {
			'property': /\b\w[\w-]*(?=[ \t]*:)/,
			'operator': /:/,
			'punctuation': /,/
		}
	},

	'inter-arrow-label': {
		pattern: /(?<=[^<>ox.=-])(?:-[-.]|==)(?![<>ox.=-])[ \t]*(?:"[^\n"]*"|[^\s".=-](?:[^\n.=-]*[^\s.=-])?)[ \t]*(?:\.+->?|--+[->]|==+[=>])(?![<>ox.=-])/g,
		inside: {
			'arrow': {
				pattern: /(?:\.+->?|--+[->]|==+[=>])$/,
				alias: 'operator'
			},
			'label': {
				pattern: /(?<=^[\s\S]{2}[ \t]*(?!\s))[\s\S]*\S/,
				alias: 'property'
			},
			'arrow-head': {
				pattern: /^\S+/,
				alias: 'arrow operator'
			}
		}
	},

	// This might look complex but it really isn't.
	// There are many possible arrows (see tests) and it's impossible to fit all of them into one pattern. The
	// problem is that we only have one lookbehind per pattern. However, we cannot disallow too many arrow
	// characters in the one lookbehind because that would create too many false negatives. So we have to split the
	// arrows into different patterns.

	// ER diagram
	// flow chart
	// (?:==+|--+|-\.*-)
	// sequence diagram
	// class diagram
	'arrow': {
		pattern: /(?<![{}|o.-])[|}][|o](?:--|\.\.)[|o][|{](?![{}|o.-])|(?<![<>ox.=-])(?:[<ox](?:==+|--+|-\.*-)[>ox]?|(?:==+|--+|-\.*-)[>ox]|===+|---+|-\.+-)(?![<>ox.=-])|(?<![<>()x-])(?:--?(?:>>|[x>)])(?![<>()x])|(?:<<|[x<(])--?(?!-))|(?<![<>|*o.-])(?:[*o]--|--[*o]|<\|?(?:--|\.\.)|(?:--|\.\.)\|?>|--|\.\.)(?![<>|*o.-])/,
		alias: 'operator'
	},

	'label': {
		pattern: /(?<![|<])\|(?:[^\n"|]|"[^\n"]*")+\|/g,
		alias: 'property'
	},

	'text': {
		pattern: /(?:[(\[{]+|\b>)(?:[^\n"()[\]{}]|"[^\n"]*")+(?:[)\]}]+|>)/,
		alias: 'string'
	},
	'string': /"[^\n"]*"/g,

	'annotation': {
		pattern: /<<(?:abstract|choice|enumeration|fork|interface|join|service)>>|\[\[(?:choice|fork|join)\]\]/i,
		alias: 'important'
	},

	'keyword': [
		// This language has both case-sensitive and case-insensitive keywords
		/(?<=^[ \t]*\b)(?:action|callback|class|classDef|classDiagram|click|direction|erDiagram|flowchart|gantt|gitGraph|graph|journey|link|linkStyle|pie|requirementDiagram|sequenceDiagram|stateDiagram|stateDiagram-v2|style|subgraph)(?![$\w-])/mg,
		/(?<=^[ \t]*\b)(?:activate|alt|and|as|autonumber|deactivate|else|end(?:[ \t]+note)?|loop|opt|par|participant|rect|state|note[ \t]+(?:over|(?:left|right)[ \t]+of))(?![$\w-])/img
	],

	'entity': /#[a-z\d]+;/,

	'operator': /(?<=\w[ \t]*(?=&))&(?=[ \t]*\w)|:::|:/,
	'punctuation': /[(){};]/
};
