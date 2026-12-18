import type { ReactNode } from 'react'
import { Hero } from './Hero'
import { getPage } from '@/lib/content'

// Página avulsa escrita em Markdown (content/pages/<name>.md)
export async function MarkdownPage({ name, headerActions }: { name: string; headerActions?: ReactNode }) {
  const page = await getPage(name)

  return (
    <main className="main-content page">
      <Hero title={page.title}>{headerActions}</Hero>
      <div id={`article-${name}`} className="page-article" dangerouslySetInnerHTML={{ __html: page.html }} />
    </main>
  )
}
