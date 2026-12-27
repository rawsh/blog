import RSS from 'rss'
import { mkdirSync, readFileSync, writeFileSync } from 'fs'

async function generateFeed() {
  const allPosts = JSON.parse(
    readFileSync('./.contentlayer/generated/Post/_index.json', 'utf8'),
  )

  const feed = new RSS({
    title: 'raw.sh',
    site_url: 'https://raw.sh',
    feed_url: 'https://raw.sh/feed.xml',
    image_url: 'https://raw.sh/author-image-full.png',
    language: 'en-US',
  })

  await Promise.all(
    allPosts
      .filter(sheet => sheet.date != null)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .map(async sheet => {
        console.log(sheet.title)
        feed.item({
          title: sheet.title,
          url: `https://raw.sh${sheet.url}`,
          guid: sheet._id,
          date: sheet.date,
          description: sheet.description,
          image_url: sheet.image,
        })
      }),
  )

  const body = feed.xml({ indent: true })
  mkdirSync('./.next/static', { recursive: true })
  writeFileSync('./.next/static/feed.xml', body)
}

generateFeed()
