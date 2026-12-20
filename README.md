<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->

<div align="center">

[![Site][website-shield]][website-url]
[![Website][website-up-shield]][website-url]
[![Issues][issues-shield]][issues-url]
[![Template][template-shield]][template-url]

</div>

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://culinaria.joaonunovalente.com/">
    <img src="public/favicon-lg.png" alt="Culinária" width="80" height="80">
  </a>

<h3 align="center">Culinária</h3>

  <p align="center">
    Caderno de receitas de João Nuno Valente.
    <br />
    Um espaço para registar as receitas que merecem ser confecionadas mais do que uma vez.
    <br />
    <br />
    <a href="https://culinaria.joaonunovalente.com/"><strong>Visitar o site »</strong></a>
    <br />
    <br />
    <a href="https://github.com/joaonunovalente/culinaria/issues/new?labels=bug">Reportar erro</a>
    &middot;
    <a href="https://github.com/joaonunovalente/culinaria/issues/new?labels=enhancement">Pedir funcionalidade</a>
  </p>
</div>

[![Culinária](docs/preview.webp)](https://culinaria.joaonunovalente.com/)

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Índice</summary>
  <ol>
    <li>
      <a href="#sobre-o-projeto">Sobre o projeto</a>
      <ul>
        <li><a href="#funcionalidades">Funcionalidades</a></li>
        <li><a href="#tecnologias">Tecnologias</a></li>
      </ul>
    </li>
    <li>
      <a href="#começar-a-usar">Começar a usar</a>
      <ul>
        <li><a href="#requisitos">Requisitos</a></li>
        <li><a href="#instalação">Instalação</a></li>
      </ul>
    </li>
    <li><a href="#utilização">Utilização</a></li>
    <li>
      <a href="#gestão-de-conteúdos">Gestão de conteúdos</a>
      <ul>
        <li><a href="#receitas">Receitas</a></li>
        <li><a href="#artigos-do-blogue">Artigos do blogue</a></li>
        <li><a href="#painel-cms">Painel CMS</a></li>
      </ul>
    </li>
    <li><a href="#estrutura-do-projeto">Estrutura do projeto</a></li>
    <li><a href="#testes-e-qualidade">Testes e qualidade</a></li>
    <li><a href="#template">Template</a></li>
    <li><a href="#contacto">Contacto</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->

## Sobre o projeto

**Culinária** é um blogue de receitas em português europeu (`pt-PT`), publicado em [Culinaria.JoaoNunoValente.com](https://culinaria.joaonunovalente.com/). Reúne receitas organizadas por categoria, um blogue com artigos sobre cozinha e uma folha de impressão dedicada para cada receita.

O site é totalmente estático, gerado com [Astro](https://astro.build/), e inclui otimizações para partilha, pesquisa e leitura em papel.

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

### Funcionalidades

- Catálogo de receitas com filtro por categoria, ingredientes, passos, tempos e porções.
- Página de cada receita com dados estruturados JSON-LD (`Recipe`) para SEO.
- Folha de impressão por receita (`/receitas/:slug/imprimir/`) com capa, metadados e paginação.
- Blogue com artigos em Markdown/MDX e JSON-LD (`BlogPosting`).
- Pesquisa no site através de um índice estático (`search-index.json`).
- Tema claro/escuro e botão "voltar ao topo".
- Feed RSS, sitemap, `robots.txt` e imagem Open Graph.
- Painel de edição no browser com Sveltia CMS (`/admin/`).
- Redirecionamentos para os antigos percursos em inglês.

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

### Tecnologias

- [![Astro][astro-shield]][astro-url]
- [![Tailwind CSS][tailwind-shield]][tailwind-url]
- [![TypeScript][typescript-shield]][typescript-url]
- [![MDX][mdx-shield]][mdx-url]
- [![Sveltia CMS][sveltia-shield]][sveltia-url]

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

<!-- GETTING STARTED -->

## Começar a usar

Para obter uma cópia local do projeto, segue os passos abaixo.

### Requisitos

- [Node.js](https://nodejs.org/) `>= 22.12.0` (o projeto usa Node 24 via `.nvmrc`)
- `npm` (incluído no Node.js)

```sh
nvm use
npm install -g npm@latest
```

### Instalação

1. Clona o repositório
   ```sh
   git clone https://github.com/joaonunovalente/culinaria.git
   cd culinaria
   ```
2. Instala as dependências
   ```sh
   npm install
   ```
3. Inicia o servidor de desenvolvimento
   ```sh
   npm run dev
   ```

O site fica disponível em `http://localhost:4321`.

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

<!-- USAGE -->

## Utilização

| Comando                 | Descrição                                                          |
| ----------------------- | ------------------------------------------------------------------ |
| `npm run dev`           | Inicia o servidor de desenvolvimento do Astro                      |
| `npm run build`         | Gera o site estático em `dist/`                                    |
| `npm run preview`       | Pré-visualiza a versão de produção                                 |
| `npm run check`         | Verifica tipos e erros com `astro check`                           |
| `npm run test:smoke`    | Corre os testes de fumo sobre `dist/` (requer `build` prévio)      |
| `npm run release:check` | Corre `check`, `build`, `test:smoke` e `format:check` em sequência |
| `npm run format`        | Formata o código com Prettier                                      |
| `npm run format:check`  | Verifica a formatação sem alterar ficheiros                        |

Principais percursos do site:

- `/` — página inicial com receita em destaque e últimas receitas
- `/receitas/` — listagem de receitas
- `/receitas/:slug/` — página da receita
- `/receitas/:slug/imprimir/` — folha de impressão da receita
- `/categorias/` e `/categorias/:slug/` — arquivo por categoria
- `/blogue/` e `/blogue/:slug/` — artigos do blogue
- `/pesquisar/` — pesquisa
- `/contacto/`, `/politica-de-privacidade/`, `/termos-de-utilizacao/`, `/registo-de-alteracoes/`
- `/admin/` — Sveltia CMS
- `/rss.xml`, `/sitemap.xml`, `/search-index.json`, `/robots.txt`

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

<!-- CONTENT -->

## Gestão de conteúdos

Os conteúdos são ficheiros Markdown em `src/content/`, validados pelo esquema Zod definido em `src/content.config.ts`.

### Receitas

Cada receita vive em `src/content/recipes/<slug>.md`, com o frontmatter validado em `src/content.config.ts`. Exemplo:

```yaml
---
title: Bolo de Chocolate
excerpt: Um bolo húmido e intenso para qualquer ocasião.
date: 2026-01-15
category: Sobremesas
totalTime: 1 hora
prepTime: 15 minutos
cookTime: 45 minutos
oven: "180 °C"
difficulty: Fácil
servings: "8"
cover: /images/bolo-chocolate.jpg
coverAlt: Bolo de chocolate com cobertura
featured: true
draft: false
video: false
related: [brownie-nozes]
ingredients:
  - heading: null
    items:
      - 200 g de chocolate negro
      - 4 ovos
directions:
  - heading: Preparação
    items:
      - Derreter o chocolate em banho-maria.
---
Texto opcional em Markdown sobre a receita.
```

- A `category` tem de coincidir com uma das categorias definidas em `src/config/categories.ts`.
- A imagem de `cover` deve estar em `public/images/` e ser referenciada como `/images/...`.
- `draft: true` mantém o conteúdo fora do site publicado.

### Artigos do blogue

Os artigos vivem em `src/content/blogue/<slug>.md` (ou `.mdx`) e requerem `title`, `excerpt`, `date`, `cover` e `coverAlt`.

### Painel CMS

O painel em `/admin/` usa o [Sveltia CMS](https://sveltiacms.app/) com backend GitHub (`public/admin/config.yml`), fluxo editorial e edição local em desenvolvimento (`local_backend: true`). As coleções de receitas e blogue e os campos disponíveis estão definidos nesse ficheiro.

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

<!-- PROJECT STRUCTURE -->

## Estrutura do projeto

```text
.
├── public/                  # Ativos estáticos (imagens, ícones, admin CMS)
├── src/
│   ├── client/              # Scripts do lado do cliente (tema, pesquisa, paginação)
│   ├── components/          # Componentes Astro (receitas, blogue, impressão, UI)
│   ├── config/              # Configuração do site, navegação, categorias e contacto
│   ├── content/             # Receitas e artigos em Markdown/MDX
│   ├── layouts/             # Layouts base e de página
│   ├── lib/                 # Utilitários (receitas, imagens, partilha, impressão)
│   ├── pages/               # Rotas e endpoints estáticos (RSS, sitemap, pesquisa)
│   ├── styles/              # Estilos globais, do site e da folha de impressão
│   └── content.config.ts    # Esquema das coleções de conteúdo
├── tools/smoke.mjs          # Testes de fumo pós-build sobre dist/
├── astro.config.mjs         # Configuração do Astro e redirecionamentos
└── package.json
```

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

<!-- TESTING -->

## Testes e qualidade

Antes de publicar alterações, corre a verificação completa:

```sh
npm run release:check
```

Isto executa, por esta ordem:

1. `npm run check` — validação de tipos com `astro check`;
2. `npm run build` — geração do site em `dist/`;
3. `npm run test:smoke` — verificação das páginas, JSON-LD, índice de pesquisa, sitemap e RSS gerados;
4. `npm run format:check` — verificação de formatação com Prettier.

O projeto gera um site estático (`dist/`) que pode ser publicado em qualquer alojamento de ficheiros estáticos.

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

<!-- TEMPLATE -->

## Template

O design deste projeto inspira-se no [Veggify](https://veggify.webflow.io/), um template de blogue de receitas criado por [Kevin Dakin](https://www.kevindakin.com/).

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

<!-- CONTACT -->

## Contacto

[João Nuno Valente](https://culinaria.joaonunovalente.com/contacto)

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->

[website-shield]: https://img.shields.io/badge/site-Culinaria-8a4b2a?style=for-the-badge&logo=astro&logoColor=white
[website-up-shield]: https://img.shields.io/website?url=https%3A%2F%2Fculinaria.joaonunovalente.com&style=for-the-badge
[website-url]: https://culinaria.joaonunovalente.com/
[issues-shield]: https://img.shields.io/github/issues/joaonunovalente/culinaria.svg?style=for-the-badge
[issues-url]: https://github.com/joaonunovalente/culinaria/issues
[template-shield]: https://img.shields.io/badge/template-Veggify-146EF5?style=for-the-badge&logo=webflow&logoColor=white
[template-url]: https://veggify.webflow.io/
[astro-shield]: https://img.shields.io/badge/Astro-FF5D01?style=for-the-badge&logo=astro&logoColor=white
[astro-url]: https://astro.build/
[tailwind-shield]: https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
[tailwind-url]: https://tailwindcss.com/
[typescript-shield]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[typescript-url]: https://www.typescriptlang.org/
[mdx-shield]: https://img.shields.io/badge/MDX-1B1F24?style=for-the-badge&logo=mdx&logoColor=white
[mdx-url]: https://mdxjs.com/
[sveltia-shield]: https://img.shields.io/badge/Sveltia_CMS-2C2C2C?style=for-the-badge&logo=github&logoColor=white
[sveltia-url]: https://sveltiacms.app/
