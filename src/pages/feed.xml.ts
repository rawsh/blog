import RSS from 'rss'
import { getCollection } from 'astro:content'

export async function GET() {
  const posts = (await getCollection('posts')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime())

  const feed = new RSS({
    title: 'raw.sh',
    site_url: 'https://raw.sh',
    feed_url: 'https://raw.sh/feed.xml',
    image_url: 'https://raw.sh/author-image-full.png',
    language: 'en-US',
  })

  for (const post of posts) {
    feed.item({
      title: post.data.title,
      url: `https://raw.sh/posts/${post.id}`,
      guid: `${post.id}.mdx`, // unchanged, so readers don't see old posts as new
      date: post.data.date,
      description: post.data.description,
    })
  }

  return new Response(feed.xml({ indent: true }), { headers: { 'Content-Type': 'application/xml' } })
}
