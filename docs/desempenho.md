# Desempenho (PageSpeed / Lighthouse)

Medição feita com o Lighthouse 12 local (mesmo motor do PageSpeed) contra o **build de produção** (`next build` + `node .next/standalone/server.js`). Nunca meça com `next dev`: os números não valem. Para medir sem derrubar o dev server, copie `apps/web` para uma pasta temporária (troque o `name` do `package.json`, senão o workspace conflita) e suba na porta 3100 com `uberconta.localhost`.

## Linha de base (mobile, uma execução por página, localhost sem CDN)

| Página | Site atual | Novo, antes das correções | Novo, depois |
|---|---|---|---|
| Home | 25 (LCP 21,8 s, CLS 0,62) | 43 (LCP 15,7 s, CLS 0,62) | 97–98 (LCP 1,7–2,2 s, CLS 0) |
| Post do blog | 52 | 73 (LCP 6,7 s) | 98 (LCP 2,2 s) |
| Cartão | 78 | 95 | 98 |

Desktop da home: 76 (CLS 0,78) antes, 100 depois. O site atual tem TBT acima de 500 ms em todas as páginas, o novo fica em 30–60 ms.

### PageSpeed em UAT (Uber Conta, home, mobile, 07/12/2026)

`https://uat-wp-uberconta.cbssdigital.com.br/`: desempenho 80, acessibilidade 95, boas práticas 96, SEO 100. FCP 1,1 s, LCP 4,3 s, TBT 230 ms, CLS 0,001, SI 4,1 s. O LCP é o poster do hero, com 1,5 s de "atraso de renderização". A API pública do PageSpeed sem chave costuma estar sem cota: rode pelo pagespeed.web.dev.

Desktop: desempenho 87 (FCP 0,3 s, LCP 0,3 s, TBT 310 ms, CLS 0,001). Quem derruba a nota é o TBT, e ele vem quase todo de terceiros (GTM com dois GA4, Facebook e Insider), que já carregam quando o navegador fica ocioso. Para baixar mais, é preciso enxugar o container do GTM ou carregar o rastreio só na primeira interação, o que muda os números do GA4 e depende de decisão de negócio.

Corrigido no código (nada muda na tela):

- O vídeo do hero só começa a baixar depois do evento `load`. Antes ele disputava a rede com o poster, que é o LCP.
- A barra do admin (`AdminBar`) só aparece no preview. No site público, todo visitante pedia `/api/users/me` ao host do CMS, o que gerava erro no console quando o host não responde de fora (boas práticas).
- Depoimentos: `role="group"` saiu do `<figure>` e foi para um `div` em volta, porque o ARIA não permite esse papel no `figure`.
- Carrossel do blog: o título do card passou de `h4` para `h3`, porque vinha depois de um `h2` e pulava um nível. O estilo dos títulos é o mesmo na base.
- Cards de atalho: `sizes` de acordo com a grade (uma coluna abaixo de 768px, duas a partir daí). Antes era `100vw`.

### PageSpeed em UAT (Digio, home, mobile, 17/12/2026)

`https://uat-wp-site-digio.cbssdigital.com.br/`: desempenho 53, acessibilidade 100, boas práticas 73, SEO 100. FCP 1,4 s, LCP 4,7 s, TBT 1.620 ms, CLS 0, SI 5,1 s.

- **TBT (1.620 ms) é quase todo de terceiros**, dos quais o código só controla o momento de carga: GTM com 5 `gtag` extras (cerca de 1,5 s de avaliação de script e 1,1 MB), TikTok (330 ms), Facebook (320 ms), Hand Talk (410 KB), Insider (140 KB), Pinterest, Tail Target/Orbital, AppsFlyer, Kenshoo. GTM e Hand Talk já carregam ociosos (`Tracking`, `HandTalk`), mas o Lighthouse mede a janela inteira. O ganho está em enxugar o container do GTM (o mesmo do site atual) ou em carregar só após a primeira interação, e isso muda números de mídia: decisão de negócio.
- **Boas práticas 73**, relatório completo (17/12/2026):
  - **Cookie de terceiro** (`15894109.fls.doubleclick.net`, Floodlight) e **erros de console** vêm do container do GTM e de tags de mídia: 403 em `tag.navdmp.com` (Navegg) e `TypeError ... reading 'style'` em duas tags do GTM-536PM49 que procuram um elemento que não existe no site novo. Corrigir no container (mesmo do site atual), não no código.
  - **404 em `/componentes/?_rsc=`**: algum link do conteúdo de UAT ainda aponta para a página de teste `componentes`, removida em 27/11/2026. Procurar o link no Cabeçalho, Rodapé e blocos de UAT e trocar (o seed já não o tem).
  - **COOP**: `Cross-Origin-Opener-Policy: same-origin-allow-popups` (`next.config.ts`), para não quebrar popups de terceiros.
  - **CSP**: `object-src 'none'` e `base-uri 'self'` entram junto com o `frame-ancestors` no proxy. `script-src` e Trusted Types continuam pendentes: exigem nonces e a lista de domínios do GTM, Meta, TikTok, AppsFlyer e Hand Talk; fazer em `Report-Only` primeiro (ver `docs/seguranca.md`).
  - **HSTS `preload`**: não adicionado. Entrar na lista de preload é difícil de desfazer e vale para o domínio raiz e todos os subdomínios; decisão da infra/segurança da Digio antes da virada.
- **Imagens**: 505 KiB em `/_next/image` e economia estimada de 456 KiB. Conferir `size` e prioridade das imagens da primeira tela dos blocos da home (regra em "Regras que saíram disso").
- **Próprios, já conhecidos**: CSS bloqueante (110 ms, `inlineCss`), JavaScript legado (14 KiB, polyfills do Next), sem `preconnect` para a mídia.
- **Cache**: os chunks próprios saem com TTL de 6 dias 23 h, ou seja, a CDN/ingress de UAT reescreve o `immutable` (mesma pendência do Uber Conta).

Fora do código:

- **Vídeo**: o `hero-mobile.mp4` enviado ao CMS de UAT tem 18 MB e o `solutions-mobile.mp4` tem 4 MB. Eles precisam ser comprimidos (comando em "Pendências") e enviados de novo.
- **Cache**: os chunks em `/_next/static` saem com TTL de 7 dias, mas o Next envia `max-age=31536000, immutable`. Quem reescreve o cabeçalho é a CDN ou o ingress de UAT.
- **Terceiros** (GTM com dois `gtag` do GA4, Facebook e Insider): cerca de 900 KB e todas as tarefas longas. Vêm do container do GTM, e não do site.
- **Contraste** (exige decisão de design, porque muda cor): "Leia no Blog" (`#276ef1` sobre `#f3f3f3`) e o texto branco ou turquesa dos depoimentos sobre o azul da marca.
- **CSS bloqueante** (cerca de 660 ms): o `experimental.inlineCss` do Next resolveria, mas vale para o app inteiro, admin incluído, e ainda é experimental. Só ativar se a conferência visual em HML passar.
- **JavaScript legado**: os polyfills do chunk principal (`Array.prototype.at`, `Object.hasOwn` etc.) são do próprio Next e não saem pelo browserslist.

## Regras que saíram disso

- **`not-found.tsx` não pode usar `headers()`, `cookies()` nem `fetch` sem cache.** O Next 16 renderiza o 404 junto com cada página gerada por ISR, e essas chamadas derrubam a página com 500 (`Page changed from static to dynamic at runtime`). O tenant do 404 vem de `lib/currentTenant.ts`, que o layout de `[tenant]` preenche (cache por requisição).
- **Página que lê `searchParams` precisa de `export const dynamic = 'force-dynamic'`** (blog, busca e categorias da central de ajuda, busca). Os dados continuam cacheados pelas tags do `lib/cms.ts`.
- **Imagens de CMS passam pelo otimizador do Next**: `Picture` usa `getImageProps` (WebP em vários tamanhos, qualidade 75, `next.config.ts` → `images.qualities: [75, 100]`). SVG, GIF e imagem sem largura/altura no registro saem como enviados. A imagem da primeira tela usa `priority` (eager + `fetchPriority="high"`).
- **Hero com vídeo precisa de poster** (campos `poster` e `posterMobile` do hero `fullscreen`): o primeiro quadro do vídeo, exportado como imagem. Ele pinta na hora (é o LCP) e a proporção dele reserva o espaço do vídeo (CLS 0). O vídeo só define o `src` depois da hidratação e o registro de mídia de vídeo não tem largura/altura, então sem poster o hero repete o LCP de 15 s e o CLS de 0,6 do site atual. Tem que ser o primeiro quadro de verdade, senão pisca.
- **Não converter imagens do CMS ou do seed para WebP à mão**: o otimizador já entrega AVIF/WebP, e converter a origem só soma uma segunda compressão com perda. Só vale para o que **não passa pelo otimizador**: raster em `public/` e fundos por CSS (`url(...)`), que devem ser enviados já em WebP. Favicon, `apple-touch-icon`, ícones do manifest e imagem de compartilhamento ficam em PNG/JPG (compatibilidade). Onde só cabe uma URL (fundo por CSS, `poster` de vídeo) com imagem do CMS, use `optimizedUrl` (`components/Picture`).
- **Todo `Media` de bloco deve informar `size`** com a largura exibida; em `object-cover` a imagem pode ser desenhada mais larga que a caixa (`coverWidth`). Sem `size`, vale `defaultSizes` (`utilities/imageSizes.ts`).
- `<source>` do `Picture` leva `width` e `height` da variante mobile; sem isso o navegador reserva a proporção da imagem de desktop e a página salta.

## Cache e formatos (`next.config.ts`)

- `/_next/static/*` já sai com `public, max-age=31536000, immutable` (o Next define e não deixa mudar).
- Imagens otimizadas: `formats: ['image/avif', 'image/webp']` e `minimumCacheTTL` de 7 dias (padrão do Next: 4 horas). O Next não invalida esse cache: arquivo substituído precisa de nome ou URL novos.
- `public/fonts`, `public/brand` e `public/icons` não têm hash no nome: `max-age=30 dias` + `stale-while-revalidate=7 dias`.
- A CDN tem que respeitar esses cabeçalhos, comprimir com Brotli e repassar o `Accept` (o formato da imagem depende dele).

## Pendências

- Mídia: todo vídeo entra comprimido no CMS (o site não recomprime). Os do seed do Uber Conta caíram de 72 MB para 5,3 MB sem diferença visível, com `ffmpeg -i original.mp4 -c:v libx264 -preset veryslow -crf 21 -profile:v high -pix_fmt yuv420p -movflags +faststart -an saida.mp4` (hero mobile reduzido para 720×1280 com `-vf scale=720:1280:flags=lanczos`). Depois de comprimir, conferir se o primeiro quadro ainda bate com o poster.
- Ainda falham em todas as páginas: cache longo dos assets (CDN), JS não usado, CSS bloqueante e contraste em alguns trechos.
- GTM/GA4 vêm da aba "Rastreio" de Propriedades (`src/components/Tracking`): carregados quando o navegador fica ocioso (`requestIdleCallback`, no máximo 4 s), nunca no preview. Sem ID, nada é carregado.
- Colocar Lighthouse CI com limites (LCP < 2,5 s, CLS < 0,1, TBT < 200 ms).

## Backlog de desempenho (genérico, vale para qualquer propriedade)

- Web Vitals reais (RUM): `useReportWebVitals` enviando LCP, INP e CLS ao GA4, para ver dados de campo por propriedade e por modelo de página.
- `preconnect` ao host da mídia (`MEDIA_PUBLIC_URL`) e ao GTM.
- Fontes: conferir `next/font` (self-host, `display: swap`, subset latino) ou `preload` do peso usado na primeira tela.
- JS não usado e CSS bloqueante: `experimental.optimizePackageImports`, `@next/bundle-analyzer` e `dynamic()` nos blocos abaixo da dobra e no banner de consentimento.
- Vídeo do hero: `preload="metadata"`, WebM/AV1 e só o poster com `navigator.connection.saveData`.
- `loading="lazy"`, `decoding="async"` e `content-visibility: auto` fora da primeira tela.
