import { allPosts } from 'contentlayer/generated'
import Link from 'next/link'
import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Twitter, Linkedin, Github, Mail } from 'lucide-react';

type Release = {
  title: string
  href: string
  venue: string
  year: string
  links: {
    label: string
    href: string
  }[]
}

const releases: Release[] = [
  {
    title: 'ZAYA1.5-8B-Diffusion',
    href: 'https://www.zyphra.com/our-work/zaya1.5-8b-diffusion',
    venue: 'Fast Agentic Diffusion',
    year: '2026',
    links: [
      { label: 'Blog', href: 'https://www.zyphra.com/our-work/zaya1.5-8b-diffusion' },
      { label: 'Model', href: 'https://huggingface.co/Zyphra/ZAYA1.5-8B-Diffusion' },
    ],
  },
  {
    title: 'ZAYA1-8B',
    href: 'https://arxiv.org/abs/2605.05365',
    venue: 'ZAYA1-8B Technical Report',
    year: '2026',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2605.05365' },
      { label: 'Model', href: 'https://huggingface.co/Zyphra/ZAYA1-8B' },
      { label: 'Blog', href: 'https://www.zyphra.com/post/zaya1-8b' },
    ],
  },
  {
    title: 'ZAYA1-base',
    href: 'https://arxiv.org/abs/2511.17127',
    venue: 'Training Foundation Models on a Full-Stack AMD Platform',
    year: '2025',
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2511.17127' },
      { label: 'Model', href: 'https://huggingface.co/Zyphra/ZAYA1-base' },
    ],
  },
]

export default function Home() {
  const sortedPosts = [...allPosts].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <div className="max-w-3xl mx-auto py-4">
      <header className="mb-12 px-2">
        <div className="flex items-center pb-12">
          <Avatar className="h-12 w-12 mr-4">
            <AvatarImage src="/author-image.png" alt="robert washbourne" />
            <AvatarFallback>R</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-semibold text-gray-900">robert washbourne</div>
            <div className="text-gray-500">@rawsh0</div>
          </div>
        </div>
        <div className="text-slate-600 mb-6">
          <div className="text-xl mb-4 leading-6">
            posttraining lead @ zyphra<br/>
          </div>
          <div className="mb-4 flex flex-wrap gap-2 leading-none text-gray-600 font-light">
            <div className="inline-block">interests:</div>
            <div className="inline-block"><div className="inline-block leading-none">•</div><div className="inline-block ml-1 leading-none">synthetic pretraining</div></div>
            <div className="inline-block"><div className="inline-block leading-none">•</div><div className="inline-block ml-1">efficient reasoning</div></div>
            <div className="inline-block"><div className="inline-block leading-none">•</div><div className="inline-block ml-1">ttc</div></div>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="https://x.com/rawsh0" className="text-slate-600 hover:text-pink-400 transition-colors duration-100 font-medium"><Twitter className="inline" size={18} /></Link>
            <Link href="https://www.linkedin.com/in/robertwashbourne/" className="text-slate-600 hover:text-pink-400 transition-colors duration-100 font-medium"><Linkedin className="inline" size={18} /></Link>
            <Link href="https://github.com/rawsh" className="text-slate-600 hover:text-pink-400 transition-colors duration-100 font-medium"><Github className="inline" size={18} /></Link>
            <Link href="mailto:rawashbourne@gmail.com" className="text-slate-600 hover:text-pink-400 transition-colors duration-100 font-medium"><Mail className="inline" size={18} /></Link>
          </div>
        </div>
        <div className="h-px bg-slate-200 w-full"></div>
      </header>

      <main>
        <section className="mb-10 px-2">
          <h2 className="mb-5 text-lg font-semibold text-slate-800">Models</h2>
          <div className="grid grid-cols-1 gap-6">
            {releases.map((release) => (
              <article key={release.title}>
                <Link
                  href={release.href}
                  className="text-xl leading-6 text-slate-700 hover:text-pink-400 transition-colors duration-100 font-medium"
                >
                  {release.title}
                </Link>
                <p className="mt-1 text-sm leading-6 text-slate-500">{release.venue}, {release.year}</p>
                <div className="mt-1 flex flex-wrap text-sm text-slate-500">
                  {release.links.map((link, idx) => (
                    <React.Fragment key={link.href}>
                      <Link
                        href={link.href}
                        className="hover:text-pink-400 transition-colors duration-100"
                      >
                        [{link.label}]
                      </Link>
                      {idx < release.links.length - 1 ? <span>,&nbsp;</span> : null}
                    </React.Fragment>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="px-2">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">posts</h2>
          <div className="grid grid-cols-1 gap-2">
            {sortedPosts.map((post, idx) => (
              <div className="py-2 text-xl" key={idx}>
                <div className="text-balance leading-6">
                  <Link
                    href={post.url}
                    className="text-slate-600 hover:text-pink-400 transition-colors duration-100 font-medium"
                  >
                    {post.title}
                  </Link>
                  <span className="text-gray-600 font-extralight whitespace-nowrap"> - {new Date(post.date).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
