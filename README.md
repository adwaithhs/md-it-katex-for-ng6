
# Instructions for use
```ts
import { MarkdownIt, katexPlugin, addMhchem } from "md-it-katex-for-ng6";
import { unescape } from 'lodash';


function unescapeFence(md: any) {
  // All html is escaped in server side
  // here only fenced html is unescaped
  const defaultFence = md.renderer.rules.fence;
  md.renderer.rules.fence = function (tokens: any, idx: any, opts: any, env: any, self: any) {
    const token = tokens[idx];
    token.content = unescape(token.content);
    const s: string = defaultFence(tokens, idx, opts, env, self);
    return s.replace('<pre>', '<pre class="fence-pre">')
  };
}

function unescapeLatexInput(katex: any) {
  const defaultRenderToString: (latex: string, ...args: any[]) => string = katex.renderToString;
  katex.renderToString = function (latex: string, ...args: any[]) {
    latex = unescape(latex);
    return defaultRenderToString(latex, ...args);
  }

  // we have modified the katex.renderToString
  // use this func if you need the original
  return defaultRenderToString;
}

const markdownIt = new MarkdownIt({ html: true, breaks: true });
const { katex } = katexPlugin(markdownIt, {
  enableMathBlockInHtml: true,
  enableMathInlineInHtml: true,
});
addMhchem(katex);
unescapeFence(markdownIt);
unescapeLatexInput(katex);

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

