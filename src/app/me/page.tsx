import type { Metadata } from 'next'
import { MarkdownPage } from '@/components/MarkdownPage'
import { ProfileCard } from '@/components/ProfileCard'
import { getPage } from '@/lib/content'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage('me')
  return { title: page.title, description: page.description }
}

// O cartão vem antes no HTML: no celular fica no topo; em telas largas o CSS o leva para a coluna da direita
export default function Me() {
  return (
    <>
      <ProfileCard />
      <MarkdownPage name="me" />
    </>
  )
}
