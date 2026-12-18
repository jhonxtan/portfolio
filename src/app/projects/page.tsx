import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { ProjectCards } from '@/components/Projects'
import { projectsList } from '@/data/projectsList'
import { site } from '@/data/site'

const title = 'Projetos'
const description =
  'Soluções construídas para problemas reais — de dashboards para gestão de TI a apps nativos de performance para Windows e projetos web.'

export const metadata: Metadata = { title, description }

async function getGitHubStars(): Promise<Record<string, number>> {
  try {
    const res = await fetch(`https://api.github.com/users/${site.github}/repos?per_page=100`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'jhonatan-portfolio' },
      next: { revalidate: 3600 },
    })
    if (!res.ok) return {}
    const repos: { name: string; stargazers_count: number }[] = await res.json()
    return Object.fromEntries(repos.map((r) => [r.name, r.stargazers_count]))
  } catch {
    return {}
  }
}

export default async function Projects() {
  const stars = await getGitHubStars()

  return (
    <main className="main-content page">
      <Hero title={title} description={description} icon="/images/nav-projects.svg" />
      <ProjectCards projects={projectsList} stars={stars} />
    </main>
  )
}
