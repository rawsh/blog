import { getCollection } from 'astro:content'

export async function GET() {
  const posts = await getCollection('posts')
  const urls = [
    '<url><loc>https://raw.sh</loc></url>',
    ...posts.map((p) => `<url><loc>https://raw.sh/posts/${p.id}</loc><lastmod>${p.data.date.toISOString()}</lastmod></url>`),
  ]
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  )
}
