// Projetos. `repo` é o nome do repositório público no seu GitHub: quando existe, o card mostra
// o link "Código" e as estrelas. Sem `repo`, o card mostra só os links de artigo/demo.
export type ProjectTech = {
  name: string
  icon: string
}

export type Project = {
  name: string
  date: string
  slug: string
  tagline: string
  icon: string
  accent: string
  stack?: ProjectTech[]
  repo?: string
  url?: string
  writeup?: string
  highlight?: boolean
}

export const projectsList: Project[] = [
  {
    name: 'DashGLPI',
    date: '2026',
    slug: 'dashglpi',
    icon: '/images/dashboard.svg',
    accent: '#6db3f5',
    tagline: 'Plugin de dashboard para o GLPI 11 com indicadores em tempo real e gráficos interativos para gestão de TI.',
    stack: [
      { name: 'PHP', icon: '/images/php.svg' },
      { name: 'JavaScript', icon: '/images/js.svg' },
      { name: 'GLPI 11', icon: '/images/dashboard.svg' },
    ],
    writeup: '/dashglpi',
    highlight: true,
  },
  {
    name: 'Framex',
    date: '2026',
    slug: 'framex',
    repo: 'FRAMEX',
    icon: '/images/terminal.svg',
    accent: '#00e599',
    tagline: 'Otimizador nativo para Windows (C#/WPF) focado em FPS, redução de latência e telemetria de hardware em tempo real.',
    stack: [
      { name: 'C#', icon: '/images/terminal.svg' },
      { name: 'WPF', icon: '/images/block.svg' },
      { name: '.NET', icon: '/images/star.svg' },
    ],
    highlight: true,
  },
  {
    name: 'Portfólio',
    date: '2026',
    slug: 'portfolio',
    repo: 'portfolio',
    icon: '/images/logo.svg',
    accent: '#ff6b5a',
    tagline: 'Site pessoal com estética 16-bit Pixel World, construído com Next.js, React, TypeScript e Tailwind.',
    stack: [
      { name: 'Next.js', icon: '/images/nextjs.svg' },
      { name: 'React', icon: '/images/react.svg' },
      { name: 'TypeScript', icon: '/images/ts.svg' },
    ],
    highlight: true,
  },
]
