import type { CSSProperties } from 'react'
import Link from 'next/link'
import type { Project } from '@/data/projectsList'
import { githubUrl } from '@/data/site'
import { GitHub, StarIcon } from './icons'

const repoUrl = (project: Project) => project.repo && `${githubUrl}/${project.repo}`

// Link do título: estudo de caso, repositório ou demo
function ProjectTitle({ project }: { project: Project }) {
  if (project.writeup) {
    return (
      <Link className="project-title" href={project.writeup}>
        {project.name}
      </Link>
    )
  }
  const href = repoUrl(project) ?? project.url
  if (href) {
    return (
      <a className="project-title" href={href} target="_blank" rel="noreferrer">
        {project.name}
      </a>
    )
  }
  return <span className="project-title">{project.name}</span>
}

function ProjectStack({ stack }: { stack?: Project['stack'] }) {
  if (!stack?.length) return null
  return (
    <div className="project-stack" aria-label="Tecnologias utilizadas">
      {stack.map((tech) => (
        <span className="project-tag" key={tech.name}>
          <img src={tech.icon} alt="" width="14" height="14" />
          <span>{tech.name}</span>
        </span>
      ))}
    </div>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  const code = repoUrl(project)
  if (!project.writeup && !project.url && !code) return null
  return (
    <div className="project-footer">
      {project.writeup && (
        <Link className="button x-small project-action" href={project.writeup}>
          Estudo de caso →
        </Link>
      )}
      {project.url && (
        <a className="button x-small project-action" href={project.url} target="_blank" rel="noreferrer">
          Demo ↗
        </a>
      )}
      {code && (
        <a
          className={`button x-small project-action${project.writeup || project.url ? ' secondary' : ''}`}
          href={code}
          target="_blank"
          rel="noreferrer"
        >
          <GitHub size={14} />
          <span>Código</span>
        </a>
      )}
    </div>
  )
}

function ProjectCard({ project, starCount }: { project: Project; starCount?: number }) {
  return (
    <article
      className="card project-card"
      style={{ '--project-accent': project.accent } as CSSProperties}
    >
      <div className="project-card-top">
        <div className="project-icon">
          <img src={project.icon} alt="" width="24" height="24" />
        </div>
        <div className="project-meta">
          <time className="project-year">{project.date}</time>
          {project.repo && starCount !== undefined && (
            <a
              className="project-stars"
              href={`${repoUrl(project)}/stargazers`}
              target="_blank"
              rel="noreferrer"
              aria-label={`${starCount} estrelas no GitHub`}
            >
              <StarIcon />
              <span>{starCount.toLocaleString('pt-BR')}</span>
            </a>
          )}
        </div>
      </div>

      <ProjectTitle project={project} />
      <p className="project-tagline">{project.tagline}</p>

      <ProjectStack stack={project.stack} />
      <ProjectLinks project={project} />
    </article>
  )
}

// Cards da página inicial
export function ProjectHighlights({ projects }: { projects: Project[] }) {
  return (
    <div className="cards project-cards">
      {projects.map((project) => (
        <ProjectCard project={project} key={`highlight-${project.slug}`} />
      ))}
    </div>
  )
}

// Cards da página de projetos, com as estrelas buscadas no servidor (ISR)
export function ProjectCards({
  projects,
  stars = {},
}: {
  projects: Project[]
  stars?: Record<string, number>
}) {
  return (
    <div className="cards project-cards">
      {projects.map((project) => (
        <ProjectCard
          project={project}
          starCount={project.repo ? stars[project.repo] : undefined}
          key={project.slug}
        />
      ))}
    </div>
  )
}
