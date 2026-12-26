import { languages } from '../core.js';

languages.agda = {
	'comment': /\{-[\s\S]*?(?:-\}|$)|--.*/,
	'string': {
		pattern: /"(?:\\[\s\S]|[^\\\n"])*"/g,
	},
	'punctuation': /[(){}⦃⦄.;@]/,
	'class-name': /(?<=(?:data|record) +(?! ))\S+/,
	'function': /(?<=^[ \t]*(?!\s))[^\n:]+(?=:)/m,
	'operator': /(?<!\S)(?:[=|:∀→λ\\?_]|->)(?!\S)/,
	'keyword': /\b(?:Set|abstract|constructor|data|eta-equality|field|forall|hiding|import|in|inductive|infix[lr]?|instance|let|macro|module|mutual|no-eta-equality|open|overlap|pattern|postulate|primitive|private|public|quote|quoteContext|quoteGoal|quoteTerm|record|renaming|rewrite|syntax|tactic|unquote|unquoteDecl|unquoteDef|using|variable|where|with)\b/,
};
