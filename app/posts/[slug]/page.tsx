import BlogPostHeader from '@/components/header';
import Callback from '@/components/callback';
import { allPosts } from 'contentlayer/generated';
import { notFound } from 'next/navigation';
import { useMDXComponent } from 'next-contentlayer/hooks';
import { Metadata } from 'next'

import Image from "next/image"

const components = {
  // img: (props: any) => <Image {...props} alt={props.alt || ''} />,
  Image,
}

export const dynamicParams = false

export function generateStaticParams() {
  return allPosts.map((post) => ({ slug: post._raw.flattenedPath }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = allPosts.find((post) => post._raw.flattenedPath === params.slug);
  if (!post) return {}

  return {
    title: `${post.title} | raw.sh`,
    description: post.description || `read ${post.title} on raw.sh`,
    alternates: {
      canonical: `/posts/${params.slug}`,
      types: { 'application/rss+xml': '/feed.xml' },
    },
    openGraph: {
      title: post.title,
      description: post.description || `read ${post.title} on raw.sh`,
      url: `https://raw.sh/posts/${params.slug}`,
      type: 'article',
      publishedTime: post.date,
      authors: ['Robert Washbourne'],
      images: [
        {
          url: post.image || '/author-image-full.png',
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description || `Read ${post.title} on raw.sh`,
      images: [post.image || '/author-image-full.png'],
    },
  }
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = allPosts.find((post) => post._raw.flattenedPath === params.slug);
  if (!post) notFound();

  const MDXContent = useMDXComponent(post.body.code);

  return (
    <div className="min-h-screen bg-white">
      <BlogPostHeader
        title={post.title}
        date={post.date}
        author={{
          name: "robert washbourne",
          username: "rawsh0",
          avatar: "/author-image.png" // Update this with the correct path
        }}
      />
      <div className="px-2 pt-8">
        <div className="prose prose-xs break-words lg:prose-lg xl:prose-xl prose-slate prose-headings:font-light prose-headings:text-slate-800 prose-img:rounded-xl">
          <MDXContent components={components}/>
        </div>
        <div  className="mt-12 mb-8">
          <Callback />
        </div>
      </div>
    </div>
  );
}
