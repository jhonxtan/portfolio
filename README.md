# jhonatan.dev

Meu site pessoal: portfólio, currículo e conquistas como desenvolvedor web na Prefeitura de
Senador Canedo (GO), com foco em tecnologia a serviço da gestão pública. O visual é um mundo em pixel art
inspirado nos jogos de plataforma 16-bit.

Feito com **Next.js (App Router), React, TypeScript e Tailwind CSS**. Todas as páginas são geradas de forma
estática a partir de arquivos Markdown.

## Destaques

- **Pixel art própria**: ícones, mascote, estrelas, nuvens, moedas e blocos "?" desenhados em código
  (`scripts/generate-pixel-art.mjs`) e gerados como SVG.
- **Tema "Pixel World"**: uma fase noturna, com céu estrelado e nuvens discretas. Títulos em fonte
  pixelada e cards como blocos com sombra dura.
- **Conquistas em Markdown**: certificados, eventos e lançamentos com frontmatter, contador estilo HUD e
  sumário automático.

## Rodar localmente

```bash
pnpm install
pnpm dev
```

Abre em http://localhost:3000.

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Nome, domínio, e-mail, GitHub, LinkedIn, comentários | `src/data/site.ts` |
| Texto da página inicial (linha do tempo) | `src/app/page.tsx` |
| Bio da barra lateral | `src/components/Sidebar.tsx` |
| Projetos | `src/data/projectsList.ts` |
| Habilidades, certificados e formação | `src/data/skillsList.ts` |
| Conquistas e estudos de caso | `content/conquistas/*.md` |
| "Sobre mim" e "Currículo" | `content/pages/me.md`, `content/pages/resume.md` |
| Sua foto (cartão "Player 1" do Sobre mim) | `public/images/foto.jpg` (quadrada, a partir de 400×400px); classe e "desde" em `src/data/site.ts` |
| Cor de destaque e tons de fundo | `src/styles/extras.css` (tokens no topo) |
| Fundo, blocos, botões e fontes do tema | `src/styles/pixel-world.css` |
| Pixel art (ícones, mascote, estrelas, nuvens) | `scripts/generate-pixel-art.mjs` → `node scripts/generate-pixel-art.mjs` |

### Nova conquista

Crie `content/conquistas/minha-conquista.md` — ela fica em `/minha-conquista`:

```md
---
title: Minha nova conquista
description: Uma frase sobre ela.
date: 2026-10-02
category: certificado  # certificado, evento, lancamento ou projeto (estudo de caso, fica fora da lista)
thumbnail: js          # ícone de public/images (js, ts, node, google-ai, ux-design, chat, terminal...)
draft: false           # true = só aparece no pnpm dev
---
```

Títulos `##` e `###` geram o sumário lateral automaticamente.

## Estrutura

```
content/              conquistas e páginas em Markdown
public/images/        ícones e mascote (SVG gerados pelo script)
scripts/              gerador da pixel art
src/app/              rotas: /, /achievements, /[slug], /skills, /projects, /me, /resume, /sitemap.xml
src/components/       Navigation (topo, < 1020px), Sidebar (≥ 1020px), conquistas, sumário...
src/data/             configuração e listas
src/lib/              leitura do conteúdo e pipeline Markdown (remark/rehype)
src/styles/           CSS base + tema Pixel World e ajustes deste projeto
```

## Publicar

Na Vercel: importe o repositório (o Next.js é detectado automaticamente).

## Créditos e licença de terceiros

Textos, tema, pixel art, mascote e conteúdo são próprios. O visual é uma homenagem original aos jogos de
plataforma 16-bit, sem sprites ou marcas de terceiros. Os ícones de traço vêm do [Lucide](https://lucide.dev)
(licença ISC).

A estrutura de layout em `src/styles/styles.css` foi adaptada de um projeto de código aberto sob licença MIT,
cujo aviso é reproduzido abaixo, como a licença exige:

```
Copyright (c) 2020 Tania Rascia

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
documentation files (the "Software"), to deal in the Software without restriction, including without limitation
the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and
to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of
the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO
THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF
CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
IN THE SOFTWARE.
```
