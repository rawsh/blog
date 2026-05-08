import { allPosts } from 'contentlayer/generated'
import Link from 'next/link'
import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Twitter, Linkedin, Github, Mail } from 'lucide-react';

type Paper = {
  title: string
  href: string
  description: string
  year: string
  role?: string
  links: {
    label: string
    href: string
  }[]
}

const papers: Paper[] = [
  {
    title: 'ZAYA1-8B',
    href: 'https://arxiv.org/abs/2605.05365',
    description: 'ZAYA1-8B Technical Report',
    year: '2026',
    role: 'first author',
    links: [
      { label: 'model', href: 'https://huggingface.co/Zyphra/ZAYA1-8B' },
      { label: 'post', href: 'https://www.zyphra.com/post/zaya1-8b' },
    ],
  },
  {
    title: 'ZAYA1-base',
    href: 'https://arxiv.org/abs/2511.17127',
    description: 'Training foundation models on a full-stack AMD platform',
    year: '2025',
    links: [
      { label: 'model', href: 'https://huggingface.co/Zyphra/ZAYA1-base' },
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
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">papers</h2>
          <div className="grid grid-cols-1 gap-4">
            {papers.map((paper) => (
              <article className="border-l border-slate-200 pl-4" key={paper.title}>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <Link
                    href={paper.href}
                    className="text-xl leading-6 text-slate-600 hover:text-pink-400 transition-colors duration-100 font-medium"
                  >
                    {paper.title}
                  </Link>
                  <span className="text-sm text-gray-500 font-extralight">{paper.year}</span>
                  {paper.role ? (
                    <span className="text-sm text-gray-500 font-extralight">· {paper.role}</span>
                  ) : null}
                </div>
                <p className="mt-1 text-sm leading-6 text-slate-500">{paper.description}</p>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                  <Link
                    href={paper.href}
                    className="text-slate-500 hover:text-pink-400 transition-colors duration-100"
                  >
                    paper
                  </Link>
                  {paper.links.map((link) => (
                    <Link
                      href={link.href}
                      className="text-slate-500 hover:text-pink-400 transition-colors duration-100"
                      key={link.href}
                    >
                      {link.label}
                    </Link>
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
