# BlogArtigos

![CI/CD BlogArtigos](https://github.com/nevesdrago/blogartigos/actions/workflows/main.yml/badge.svg)

Aplicação de blog desenvolvida com **Next.js (App Router)** e **TypeScript**, com rotas dinâmicas, geração de metadados para SEO, testes unitários e pipeline completa de **CI/CD** via GitHub Actions com deploy automático na Vercel.

**Site publicado:** https://blogartigos.vercel.app

## Tecnologias utilizadas

- **Next.js 16** (App Router e pré-renderização estática)
- **React 19** e **TypeScript 5**
- **Tailwind CSS 4** e CSS Modules
- **slugify** para geração de slugs das URLs dos artigos
- **ESLint** para análise estática de código
- **Jest** e **React Testing Library** para testes unitários
- **GitHub Actions** para CI/CD
- **Vercel** para hospedagem em produção

## Estrutura principal

```text
blogartigos/
├── .github/
│   └── workflows/
│       └── main.yml        # Pipeline de CI/CD (Lint, Testes, Build e Deploy)
├── __tests__/
│   ├── Card.test.tsx       # Teste de renderização do componente Card
│   └── lib.test.ts         # Testes de listagem, slugs e busca de artigos
├── app/
│   ├── artigos/[slug]/     # Rota dinâmica de detalhe do artigo e metadados
│   ├── components/         # Card, Footer, Grid, Header e Title
│   ├── lib/lib.ts          # Funções getArtigos e getArtigoBySlug
│   ├── styles/
│   └── types/
├── data/
│   └── artigos.json        # Base de dados dos artigos
├── jest.config.mjs
├── jest.setup.ts
└── vercel.json             # Desativa deploy Git nativo para evitar duplicidade
```

## Como executar localmente

1. Clone o repositório e entre na pasta:

```bash
git clone [https://github.com/nevesdrago/blogartigos.git](https://github.com/nevesdrago/blogartigos.git)
cd blogartigos
```

2. Instale as dependências exatamente como registradas no `package-lock.json`:

```bash
npm ci
```

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse `http://localhost:3000` no navegador.

### Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor local de desenvolvimento |
| `npm run lint` | Executa a validação de código com ESLint |
| `npm run test` | Roda a suíte de testes unitários com Jest |
| `npm run build` | Gera o build otimizado de produção |
| `npm run start` | Executa localmente o build gerado |

## Pipeline de CI/CD (GitHub Actions + Vercel)

O workflow está configurado em `.github/workflows/main.yml` e é dividido em dois jobs executados com Node.js 22:

1. **CI — `Lint, Testes e Build`**
   - Disparado em todo `push` e `pull_request` para a branch `main`.
   - Etapas: checkout do código, setup do Node.js com cache do npm, `npm ci`, `npm run lint`, `npm run test` e `npm run build`.
2. **CD — `Deploy na Vercel`**
   - Depende da aprovação do job de CI (`needs: ci`) e roda apenas em `push` direto na branch `main`.
   - Instala a Vercel CLI e executa `vercel pull`, `vercel build --prod` e `vercel deploy --prebuilt --prod`.

### Secrets configurados

Os seguintes *Repository Secrets* estão cadastrados em **Settings → Secrets and variables → Actions** no GitHub (sem nenhum valor exposto no código):

- `VERCEL_TOKEN`: token de autenticação da conta na Vercel
- `VERCEL_ORG_ID`: identificador do time na Vercel
- `VERCEL_PROJECT_ID`: identificador do projeto na Vercel

O arquivo `vercel.json` mantém `"git": { "deploymentEnabled": false }` para garantir que o deploy seja controlado exclusivamente pelo GitHub Actions, evitando execuções duplicadas.
