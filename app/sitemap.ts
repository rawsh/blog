import { MetadataRoute } from 'next'
import { allPosts } from 'contentlayer/generated'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://raw.sh' },
    ...allPosts.map((post) => ({
      url: `https://raw.sh${post.url}`,
      lastModified: post.date,
    })),
  ]
}
