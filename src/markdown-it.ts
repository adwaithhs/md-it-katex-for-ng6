import MarkdownIt from 'markdown-it'
import _katexPlugin, { MarkdownKatexOptions } from '@vscode/markdown-it-katex'
import _katex from 'katex'
import { addMhchem } from './mhchem'

function katexPlugin(md: MarkdownIt, options?: MarkdownKatexOptions): { katex: any } {
    const katex: any = options?.katex || _katex;
    _katexPlugin(md, options);
    return { katex };
}

export { MarkdownIt, katexPlugin, addMhchem };