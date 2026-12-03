import rss from "@astrojs/rss"
import type { APIContext } from "astro"
import { experimental_AstroContainer as AstroContainer } from "astro/container"
import { render } from "astro:content"
import { SITE } from "../consts"
import { getPosts, postExcerpt, postUrl } from "../lib/posts"

export async function GET(context: APIContext) {
  const posts = await getPosts()
  const container = await AstroContainer.create()
  const site = context.site!

  const items = await Promise.all(
    posts.map(async post => {
      const url = new URL(postUrl(post), site).href
      // 記事ページと同じ HTML（画像のパスも解決済み）を content:encoded に入れる
      const { Content } = await render(post)
      const content = await container.renderToString(Content)
      return {
        title: post.data.title,
        // Gatsby 版と同じく、RSS の説明は frontmatter ではなく本文の抜粋
        description: postExcerpt(post),
        pubDate: post.data.date,
        link: url,
        content,
        // Gatsby 版と同じ guid（isPermaLink="false"）
        customData: `<guid isPermaLink="false">${url}</guid>`,
      }
    }),
  )

  return rss({
    title: SITE.rssTitle,
    description: SITE.description,
    site,
    // チャンネルの link を Gatsby 版と同じ https://tateren.github.io にする
    trailingSlash: false,
    xmlns: {
      dc: "http://purl.org/dc/elements/1.1/",
      atom: "http://www.w3.org/2005/Atom",
    },
    customData: `<lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`,
    items,
  })
}
