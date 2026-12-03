import { fromMarkdown } from "mdast-util-from-markdown"
import { gfmFromMarkdown } from "mdast-util-gfm"
import { gfm } from "micromark-extension-gfm"
import { visit } from "unist-util-visit"

// Gatsby（gatsby-transformer-remark）の plain excerpt と同じ文字列を作る。
// 記事一覧・RSS・meta description の文言を移行前と変えないため。

const SPACE_NODE_TYPES = new Set(["paragraph", "heading", "tableCell", "break"])

export function excerpt(markdown: string, pruneLength = 140): string {
  const tree = fromMarkdown(markdown, {
    extensions: [gfm()],
    mdastExtensions: [gfmFromMarkdown()],
  })
  const parts: string[] = []
  visit(tree, node => {
    if (node.type === "text") {
      parts.push(node.value)
    } else if (SPACE_NODE_TYPES.has(node.type)) {
      parts.push(" ")
    }
  })
  return prune(parts.join("").trim(), pruneLength, "…")
}

// underscore.string の prune（MIT）を移植したもの。単語の途中で切らない。
function prune(str: string, length: number, pruneStr: string): string {
  if (str.length <= length) return str

  const tmpl = (c: string) => (c.toUpperCase() !== c.toLowerCase() ? "A" : " ")
  let template = str.slice(0, length + 1).replace(/.(?=\W*\w*$)/g, tmpl)

  if (template.slice(template.length - 2).match(/\w\w/)) {
    template = template.replace(/\s*\S+$/, "")
  } else {
    template = template.slice(0, template.length - 1).replace(/\s+$/, "")
  }

  return (template + pruneStr).length > str.length
    ? str
    : str.slice(0, template.length) + pruneStr
}
