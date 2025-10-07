
import { getAllPosts, getPostBySlug } from '@/lib/posts'
import { notFound } from 'next/navigation'
import { Calendar, Clock, ArrowLeft, Tag } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts?.map((post) => ({
    slug: post?.slug ?? '',
  })) ?? []
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params?.slug ?? '')
  
  if (!post) {
    return {
      title: 'Post no encontrado - Specialistati',
    }
  }

  return {
    title: `${post?.title ?? 'Post'} - Specialistati`,
    description: post?.excerpt ?? '',
  }
}

const mdxComponents = {
  h1: ({ children }: any) => <h1 className="text-4xl font-bold mb-6 mt-8 text-[#0f4c81]">{children}</h1>,
  h2: ({ children }: any) => <h2 className="text-3xl font-bold mb-4 mt-6 text-[#0f4c81]">{children}</h2>,
  h3: ({ children }: any) => <h3 className="text-2xl font-bold mb-3 mt-5 text-[#0f4c81]">{children}</h3>,
  h4: ({ children }: any) => <h4 className="text-xl font-bold mb-2 mt-4 text-[#0f4c81]">{children}</h4>,
  p: ({ children }: any) => <p className="mb-4 leading-relaxed text-gray-700">{children}</p>,
  ul: ({ children }: any) => <ul className="list-disc list-inside mb-4 space-y-2 text-gray-700 ml-4">{children}</ul>,
  ol: ({ children }: any) => <ol className="list-decimal list-inside mb-4 space-y-2 text-gray-700 ml-4">{children}</ol>,
  li: ({ children }: any) => <li className="ml-4">{children}</li>,
  a: ({ href, children }: any) => (
    <a href={href} className="text-[#0f4c81] hover:underline font-semibold">
      {children}
    </a>
  ),
  code: ({ children }: any) => (
    <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-gray-800">
      {children}
    </code>
  ),
  pre: ({ children }: any) => (
    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mb-4">
      {children}
    </pre>
  ),
  blockquote: ({ children }: any) => (
    <blockquote className="border-l-4 border-[#0f4c81] pl-4 italic text-gray-600 my-4">
      {children}
    </blockquote>
  ),
  strong: ({ children }: any) => <strong className="font-bold text-[#0f4c81]">{children}</strong>,
  em: ({ children }: any) => <em className="italic">{children}</em>,
  hr: () => <hr className="my-8 border-t border-gray-300" />,
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params?.slug ?? '')

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen py-20 px-6 bg-[#f7f8fa]">
      <article className="max-w-4xl mx-auto">
        <Link 
          href="/blog" 
          className="inline-flex items-center gap-2 text-[#0f4c81] hover:gap-3 transition-all duration-300 mb-8 font-semibold"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver al blog
        </Link>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {post?.image && (
            <div className="relative w-full aspect-video bg-gray-200">
              <Image
                src={post.image}
                alt={post?.title ?? 'Imagen del artículo'}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
              />
            </div>
          )}
          
          <div className="p-8 md:p-12">
            {post?.category && (
              <span className="inline-block text-sm font-semibold text-[#0f4c81] bg-blue-50 px-4 py-1.5 rounded-full mb-4">
                {post.category}
              </span>
            )}
            
            <h1 className="text-3xl md:text-5xl font-bold text-[#0f4c81] mb-6">
              {post?.title ?? 'Sin título'}
            </h1>
            
            <div className="flex flex-wrap gap-4 text-gray-600 mb-8 pb-8 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{post?.date ?? 'Fecha no disponible'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>Lectura de {post?.readingTime ?? '5'} min</span>
              </div>
            </div>
            
            {post?.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-8">
                <Tag className="w-5 h-5 text-gray-500" />
                {post.tags.map((tag, index) => (
                  <span 
                    key={index}
                    className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <div className="prose prose-lg max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={mdxComponents}
              >
                {String(post?.content ?? '')}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
