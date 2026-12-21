# Site V2 Digio · Plataforma Web (Payload CMS + Next.js)

Contexto para agentes de IA (GitHub Copilot, etc.). Leia este arquivo e a pasta `docs/` antes de qualquer tarefa.

## O que é

Novo site institucional da Digio (substitui o site atual).
Escopo desta entrega: **F0 (fundação) + F1 (evolução do site)**, não transacional.
Detalhes em `docs/escopo.md`; virada em ondas em `docs/virada.md`; decisões e aderência ao SoAD em `docs/gaps-soad.md`; revisão de segurança, correções e pendências em `docs/seguranca.md`; propriedade Uber Conta em `docs/uber-conta.md`; central de ajuda da Digio (carga e busca) em `docs/central-de-ajuda-digio.md`; página Crédito do Trabalhador (blocos de produto da Digio) em `docs/digio-credito-do-trabalhador.md`; autoria no histórico de versões em `docs/historico-de-versoes.md`; acessibilidade (Libras e recursos assistivos) em `docs/acessibilidade.md`; SEO (título, JSON-LD, mapas do site, conferência contra o site atual) em `docs/seo.md`; desempenho (Lighthouse, linha de base, regras de 404, imagens e hero com vídeo) em `docs/desempenho.md`; duas instâncias (site e admin, `APP_ROLE`) em `docs/duas-instancias.md`; logs e erros (formato JSON, origem do erro, consultas do CloudWatch) em `docs/observabilidade.md`; banco e migrações (push só local, `npm run db:check` antes de cada deploy, registro `dev`) em `docs/banco-e-migracoes.md`.

## Stack

- **Um único app Next.js (App Router) na raiz**, com o código em `src/`, um `package.json`, um `Dockerfile` (compatível com Podman) e um `Jenkinsfile`. O CMS e o site rodam no mesmo processo e na mesma porta (3000):
  - **Payload CMS 3** (admin e API REST) em `/admin` e `/api` (`src/app/(payload)`, `src/payload.config.ts`). O Postgres é acessado só pelo Payload.
  - **Site público** nas demais rotas (`src/app/(frontend)`). Lê o conteúdo pela Local API do Payload (`src/lib/cms.ts`, anônimo, com cache e tags); o proxy (tenant e redirects) e o relay do live preview usam a Local API / `handleEndpoints` em processo. O único HTTP interno que resta é o webhook de revalidação (`WEB_INTERNAL_URL`), necessário porque seed e migração rodam fora do servidor.
  - `src/payload-types.ts`: tipos gerados pelo Payload (`npm run generate:types`). Não editar à mão.
  - `src/routes`: URLs públicas (página, post) e normalização de caminhos. Fonte única para o CMS (preview, SEO) e o site (links); não montar URL à mão.
- Integração entre o CMS e o site: revalidação por webhook (`POST /api/revalidate/`, chamado pelos hooks do CMS), preview por draft mode + API key de usuário de serviço, e mídia servida direto do storage (`MEDIA_PUBLIC_URL`).
- **PostgreSQL** via `@payloadcms/db-postgres` (Payload não suporta MySQL; o SoAD deve ser corrigido para RDS PostgreSQL).
- **TypeScript** em modo strict; **npm**.
- Editor de texto rico: `@payloadcms/richtext-lexical`.
- Mídia em storage S3-compatível: `@payloadcms/storage-s3` (MinIO no ambiente local).
- Plugins: `@payloadcms/plugin-multi-tenant`, `@payloadcms/plugin-seo`.
- **Multi-tenant pronto para N propriedades**: cada tenant com domínios próprios; conteúdo, usuários e mídia (prefixo no S3) isolados; o site resolve domínio → tenant → página; novo tenant por configuração, sem deploy. Tenant inicial: `digio`.
- **Autenticação do admin com dois autenticadores**: login local (e-mail/senha) e SSO RH-SSO/Keycloak (OIDC Authorization Code + PKCE), com botão "Entrar com SSO" na tela de login. Cada usuário só entra pelo seu provedor, cada provedor tem o próprio logout (o do SSO também encerra a sessão no RH-SSO) e cada um pode ser ligado/desligado por ambiente (login local desligado em PRD). Regras completas em `docs/gaps-soad.md`.
- `ADMIN_HOST`: único host que serve `/admin` e `/auth/sso` (404 nos demais; vazio = qualquer host). Regra em `src/lib/adminHost.ts`, aplicada no `src/proxy.ts`. `APP_ROLE=web` faz a instância nunca servir o CMS (`docs/duas-instancias.md`).
- Ambiente local: `docker compose` (ou Podman) com Postgres e MinIO; o perfil `app` sobe também o container do app (site + CMS em `/admin`). Ambientes DEV/HML/PRD, CI/CD e CDN são do responsável de infra (a partir de M2); não criar isso aqui.
- Sempre instalar as versões estáveis mais recentes e conferir a documentação oficial do Payload 3 antes de configurar plugins.

## Ponto de partida

Usar o template oficial `website` do `create-payload-app` com Postgres. Ele já traz Pages com blocos, Posts, Categories, live preview, rascunhos, publicação agendada, SEO e redirects. Adaptar em vez de reescrever.

## Modelo de conteúdo

Coleções:

- `pages`: blocos, slug, SEO, rascunho/versões
- `posts`, `categories`, `authors` (blog; `authors` são perfis públicos, separados dos usuários do admin)
- `media`
- `faqs`, `help-categories`, `help-topics` (central de ajuda, ~29 tópicos, navegação por categoria, busca de perguntas por sugestão; `docs/central-de-ajuda-digio.md`)
- `search` (índice da busca do blog, criado pelo plugin de busca a cada post salvo; escondido do admin, só leitura; reindexar: botão do plugin, desligado com a tela escondida)
- `tenants` (propriedades: nome, slug, URL pública, domínios) e `users`
  - papéis globais: `root` (todas as propriedades) e `preview` (conta de serviço, só leitura);
  - papéis por propriedade: `admin`, `editor`, `seo` e `ga` (Gestão de Acessos: só gerencia usuários da propriedade, lê o conteúdo e nunca o edita; não combina com os demais na mesma propriedade).
- `header` e `footer`: um documento por propriedade (coleções com `isGlobal` do plugin multi-tenant, porque globals do Payload não têm tenant)). No admin, Cabeçalho e Rodapé abrem a lista padrão do Payload (busca, colunas, filtros), já filtrada pela propriedade selecionada no seletor, em vez do salto automático do plugin para o documento (`src/components/admin/LayoutViewRedirect.tsx` desliga o salto só na lista).

Toda coleção de conteúdo tem o campo `tenant`; slugs são únicos por tenant. No site, as rotas ficam em `app/(frontend)/[tenant]/...` e o `proxy.ts` reescreve o domínio da requisição para o tenant.

Blocos: hero (campo da página), `cards`, `faq`, `mediaBlock`, `archive` (lista de posts) e os blocos de cada propriedade (`src/blocks`). Formulários (plugin form-builder, `formBlock` e envios) foram removidos por enquanto e voltam em fase posterior. Rótulos do admin em português (padrão) e inglês: `t(pt, en)` de `src/utilities/labels.ts`.

## Rotas (manter URLs atuais)

- Páginas: `/[...slug]/`
- Blog: `/blog/`, `/blog/[categoria]/` e `/blog/[categoria]/[slug]/`. É a **mesma estrutura do WordPress atual**; posts que mantêm slug e categoria não precisam de redirect.
- Categorias atuais do blog: emprestimos, games, meu-digio, noticias, salvando-grana, seguranca.
- Central de ajuda: `/central-de-ajuda/`, `/central-de-ajuda/[topico]/` e `/central-de-ajuda/[topico]/[pergunta]/`, a **mesma estrutura do site atual** (29 tópicos e cerca de 418 perguntas, cada pergunta com página própria). Um tópico (`help-topics`) lista suas perguntas (`faqs`) em ordem; o slug da pergunta é único dentro do tópico.
- Slugs: sempre pelo campo `slug()` de `src/fields/slug.ts`, que translitera acentos (`cartão` → `cartao`); o padrão do Payload os descarta.
- **A forma da URL é uma política por propriedade** (campos `trailingSlash` e `blogUrlStyle` do tenant, `src/routes` e `src/lib/urlPolicy.ts`), para a virada manter os endereços do site atual: Digio com barra final e posts em `/blog/<categoria>/<post>/`; Uber Conta sem barra e posts planos em `/blog/<post>` (filtro `?categoria=`, páginas `?page=`). O Next fica com `trailingSlash: false` e o proxy aplica a política (redirect 301 da outra forma). Links e canonical saem sempre pela função `pathsOf(tenant)`, nunca montados à mão.

## URLs antigas e rastreio

- **Não existe coleção de redirects no CMS** (foi removida). O site só responde os redirects da política de URL da propriedade (barra final e posts planos), no proxy (`src/proxy.ts`, `src/lib/urlPolicy.ts`), preservando a query string (utm_*, gclid, fbclid). Mudar slug ou categoria não cria redirect: tratar a URL antiga fora do CMS (CDN ou `redirects.ts` do Next).
- Script `scripts/validate-urls.ts`: lê um CSV de URLs antigas e confere se cada uma responde 301 com destino 200, ou 200 direto. Tem que rodar contra qualquer ambiente (`docs/validate-urls.md`).
- Analytics: mesmo container GTM e mesma propriedade GA4 do site atual; nomes de eventos iguais aos atuais; banner de consentimento (LGPD). Configurados por propriedade (aba "Rastreio").

## Migração do blog

`scripts/migrate-wordpress.ts` (`npm run blog:migrate tenant=digio [dry-run]`): puxa posts, categorias, autores e imagens pela API REST do WordPress (`/blog/wp-json/wp/v2/...`) e grava pela Local API do Payload. Preserva slug, categoria, datas e SEO, e reescreve links internos. É idempotente (IDs do WordPress, URL das imagens, data de modificação). A API de categorias exige login e o SEO não está na API: categorias vêm embutidas nos posts e o SEO vem do `<head>` de cada página publicada. Cada post é verificado contra perda de conteúdo na conversão. Guia e decisões pendentes: `docs/migracao-blog.md`.

## SEO

Metadados de toda página saem de `buildMetadata` (`src/utilities/seo.ts`) e os dados estruturados de `src/lib/jsonld.ts`; não montar `title`/`openGraph` à mão. O sufixo do `<title>` e a imagem padrão de compartilhamento são da propriedade (`seoTitleSuffix`, `seoDefaultImage`). `python3 scripts/seo-audit.py` compara o `<head>` e o JSON-LD de cada URL com o site atual (relatório do Uber Conta em `docs/seo-audit-uber-conta.md`). Detalhes em `docs/seo.md`.

## Resiliência

O site precisa continuar no ar se o Payload cair. Páginas geradas estaticamente (SSG/ISR) com revalidação por webhook do CMS, e uma versão estática de fallback servida pela CDN.

## Qualidade

- ESLint + Prettier.
- Vitest para regras de URL, hooks e scripts.
- Playwright para e2e das rotas principais.
- Lighthouse CI com os limiares de Core Web Vitals.
- Acessibilidade WCAG 2.2 AA; Libras e recursos assistivos pelo plugin Hand Talk, configurado por propriedade (`docs/acessibilidade.md`).

## Convenções

- Código e nomes técnicos em inglês; conteúdo e textos de UI em português.
- **Temas isolados por propriedade**: mudar o visual de uma propriedade nunca pode alterar outra. Blocos, componentes e `globals.css` são compartilhados: valor atual como padrão de `var()`, variante da propriedade (`digio:`) ou `[data-theme='…']`; nunca trocar o padrão. Regra em `docs/design-system.md` ("Isolamento entre temas").
- Commits pequenos, no padrão Conventional Commits.
- Não criar nada transacional (simuladores, proposta, login de cliente, chatbot): isso é F2 em diante.
- Trabalhar em etapas pequenas e parar para revisão ao fim de cada uma.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
