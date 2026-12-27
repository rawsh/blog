import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import { unified } from '@astrojs/markdown-remark'
import remarkToc from 'remark-toc'

export default defineConfig({
  site: 'https://raw.sh',
  // posts/foo.html, served at /posts/foo by Vercel's cleanUrls
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [mdx()],
  markdown: {
    processor: unified({ remarkPlugins: [remarkToc], smartypants: false }),
    shikiConfig: { theme: 'github-dark' },
  },
})
