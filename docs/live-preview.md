# Live preview (páginas, posts, cabeçalho e rodapé)

Abre no admin pelo botão do olho (barra do documento). O iframe carrega o site do tenant em modo rascunho e **cada edição do formulário aparece na hora, sem recarregar**.

## Como funciona

1. `generatePreviewPath` monta `<siteUrl do tenant>/next/preview/?path=…&previewToken=…`; a rota liga o draft mode (cookie `SameSite=None; Secure`, também em dev) e redireciona para a página.
2. Em draft mode, `pages` renderizam `LivePreviewPage` e `posts` renderizam `LivePreviewPost` (client components com `useDocumentPreview`). O HTML inicial vem do servidor; depois o admin envia os dados do formulário por `postMessage` e o componente re-renderiza no lugar. **Sem `router.refresh`**, sem loading.
3. Os relacionamentos (mídia, categoria, autores, links internos) são populados por `POST /next/live-preview/` (`app/(frontend)/next/live-preview/route.ts`), mesma origem do site do tenant. Aceita só `pages`, `posts`, `header` e `footer`, só em draft mode, só leitura.
4. A parte visual de cada tela não pode importar nada de servidor, porque roda também no navegador: `UberPost/View.tsx` (Uber Conta), `PostPage/DefaultPostView.tsx` (Digio) e os blocos. Dados de servidor (ex.: "Últimas postagens") entram por props.

## Pré-visualização (nova aba) e modo rascunho

A pré-visualização **não publica nada**. Ela liga o draft mode do Next, que é um cookie de sessão do navegador (`__prerender_bypass`): enquanto ele existir, **todas as páginas daquele site, naquele navegador**, mostram o rascunho, inclusive ao recarregar. O live preview grava o mesmo cookie.

- Em draft mode, fora do iframe, o site mostra uma faixa amarela (`components/DraftBanner`) com "Sair e ver a versão publicada" (`/next/exit-preview`), que recarrega a mesma página.
- Para conferir o que o visitante vê sem sair do preview, use uma janela anônima.

## Cabeçalho e rodapé

Têm rascunho (com salvamento automático), versões, publicação agendada e preview, nas duas propriedades. O preview mostra **só a parte editada** (`/preview-layout/header/` ou `/footer/`, que só existe em draft mode). No cabeçalho da Digio, um seletor alterna entre a versão sobre o hero e a das páginas sem hero; os links não navegam. O público só lê o documento publicado; a equipe e o preview leem o rascunho.

- Em draft mode, o `Header` e o `Footer` de cada layout renderizam `HeaderPreview` e `FooterPreview` (`layouts/<tema>/Preview.tsx`). Por isso o visual do rodapé fica em `FooterView.tsx`, sem imports de servidor.
- No preview de uma página, ela, o cabeçalho e o rodapé estão na mesma tela. `useDocumentPreview` (`components/LivePreview/`) só aceita mensagens da própria coleção. O `useLivePreview` do Payload aceita qualquer uma e quebraria a página ao editar o menu: não usar.
- Salvamento automático não revalida o site (`utilities/changesPublished.ts`).
- Seeds e scripts que criam cabeçalho ou rodapé precisam de `_status: 'published'`.
- A migração `header_footer_drafts` mantém publicados os documentos existentes e cria a primeira versão. Em banco local com `push` (sem migração), eles aparecem como rascunho e somem do site: abrir cada um no admin e publicar. No Uber Conta, marcar também "Abrir em nova aba" no botão.

## Pontos que quebram o preview

- A faixa de rascunho e a barra de administração (`AdminBar`) ficam presas no **rodapé** da tela. No topo, os cabeçalhos dos sites (posicionados sobre a página) a cobriam e não dava para clicar nela.
- **CSP `frame-ancestors`**: o site do tenant (`uberconta.localhost`, `www.uberconta.com.br`) fica em outra origem que o admin, então `'self'` bloqueava o iframe (tela em branco, sem aba funcionando). o `src/proxy.ts` agora envia `'self'` + origem de `SERVER_URL` + `https://$ADMIN_HOST` (`src/lib/frameAncestors.ts`). São lidas **a cada requisição** (runtime), não no build: a mesma imagem serve todos os ambientes.
- `SERVER_URL` precisa ser exatamente a origem do admin (a barra de admin e o live preview a recebem do servidor): o `postMessage` só é aceito dessa origem.
- Cookie de draft em Safari/HTTP: em dev usa `Secure` em `*.localhost`; Safari pode recusar. Teste com Chrome.
- Admin: o botão do olho é o Live Preview; o ícone ao lado ("abrir em nova aba") é o preview comum.
- `AdminBar` dentro do iframe de outro tenant tenta chamar `/api/users/me` entre origens e loga erro de CORS no console. É inofensivo.
