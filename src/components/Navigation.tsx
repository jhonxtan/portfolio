'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { mainNavLinks as links } from '@/data/navLinks'
import { githubUrl, site } from '@/data/site'
import { sidebarSocialLinks } from '@/data/socialLinks'
import { isExternal } from '@/lib/helpers'
import { Close, GitHub, Menu } from './icons'

// Barra superior (telas menores que 1020px)
export function Navigation() {
  const pathname = usePathname()
  const [navOpen, setNavOpen] = useState(false)

  useEffect(() => {
    if (!navOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setNavOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [navOpen])

  return (
    <header className="navbar">
      <div className="navbar-title">
        <div className="navbar-title-content">
          <Link href="/" className="navbar-title-link">
            <span>
              <img src="/images/logo.svg" className="navbar-logo" alt={site.handle} height="16" width="16" />
            </span>
            <span className="site-name">{site.handle}</span>
          </Link>
        </div>
      </div>
      <div className="navbar-container">
        <section className="navbar-section">
          <button
            type="button"
            className={`navbar-button nav-menu-button ${navOpen ? 'active' : ''}`}
            onClick={() => setNavOpen((prev) => !prev)}
            aria-label={navOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={navOpen}
            aria-controls="mobile-nav-menu"
          >
            {navOpen ? <Close /> : <Menu />}
          </button>
          <nav id="mobile-nav-menu" className={`navbar-menu nav-items ${navOpen ? 'active' : ''}`} aria-label="Navegação principal">
            {links.map((link) => (
              <Link
                key={link.url}
                href={link.url}
                className={pathname === link.url ? 'active' : undefined}
                aria-current={pathname === link.url ? 'page' : undefined}
                onClick={() => setNavOpen(false)}
              >
                <img src={link.image} alt="" />
                {link.label}
              </Link>
            ))}
            <div className="navbar-mobile-social">
              {sidebarSocialLinks.map(({ url, label, Icon }) => (
                <a
                  key={url}
                  href={url}
                  aria-label={label}
                  onClick={() => setNavOpen(false)}
                  {...(isExternal(url) && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </nav>
          <nav className="navbar-menu social" aria-label="GitHub">
            <a
              href={githubUrl}
              className="social-icon navbar-icon flex-align-center"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              style={{ justifyContent: 'center', padding: 0 }}
            >
              <GitHub size={20} />
            </a>
          </nav>
        </section>
      </div>
    </header>
  )
}
