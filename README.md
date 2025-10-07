
# Instructions for use
```ts
import { MarkdownIt, katexPlugin, addMhchem } from "md-it-katex-for-ng6";
import unescape from 'lodash/unescape';


function unescapeFence(md: MarkdownIt) {
  // All html is escaped in server side
  // here only fenced html is unescaped
  const defaultFence = md.renderer.rules.fence;
  if (!defaultFence) return;
  md.renderer.rules.fence = function (tokens, idx, opts, env, self) {
    const token = tokens[idx];
    token.content = unescape(token.content);
    const s: string = defaultFence(tokens, idx, opts, env, self);
    return s.replace('<pre>', '<pre class="fence-pre">')
  };
}

const markdownIt = new MarkdownIt({ html: true, breaks: true });
const { katex } = katexPlugin(markdownIt, {
  enableMathBlockInHtml: true,
  enableMathInlineInHtml: true,
});
addMhchem(katex);
unescapeFence(markdownIt);

export function render(content: string): string {
  const html: string = markdownIt.render(content
    .replace(/\\\(([\s\S]*?)\\\)/g, '$$ $1 $') // remove \(\) pairs
    .replace(/\\\[([\s\S]*?)\\\]/g, '$$ $1 $') // remove \[\] pairs
    .replace(/\$\$/g, '$')
  );
  return html.replace(/<table>/g, '<table class="table table-bordered">');
}
```

# Instructions for building
 - Use Node v22
 - `npm i`
 - `npm run build`
 - use [babel/markdown-it.js](babel/markdown-it.js) in angular 6 along with [babel/markdown-it.d.ts](babel/markdown-it.d.ts)

