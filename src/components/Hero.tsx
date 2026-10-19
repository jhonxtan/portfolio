import type { ReactNode } from 'react'

type HeroProps = {
  title?: string
  date?: ReactNode
  description?: ReactNode
  children?: ReactNode
  type?: 'page' | 'index' | 'post'
  icon?: string
}

export function Hero({ title, date, description, children, type = 'page', icon }: HeroProps) {
  return (
    <header className={`hero hero-${type}`}>
      {date && <div className="post-date">{date}</div>}
      {title && (
        <h1 className={date ? 'has-date' : 'flex-align-center large-gap'}>
          {icon && <img src={icon} alt="" />}
          {title}
        </h1>
      )}
      {description && <div className="hero-description">{description}</div>}
      {children}
    </header>
  )
}
