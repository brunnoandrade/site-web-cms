# Desempenho (PageSpeed / Lighthouse)

Medição feita com o Lighthouse 12 local (mesmo motor do PageSpeed) contra o **build de produção** (`next build` + `node .next/standalone/server.js`). Nunca meça com `next dev`: os números não valem. Para medir sem derrubar o dev server, copie `apps/web` para uma pasta temporária (troque o `name` do `package.json`, senão o workspace conflita) e suba na porta 3100 com `uberconta.localhost`.

## Linha de base (mobile, uma execução por página, localhost sem CDN)

| Página | Site atual | Novo, antes das correções | Novo, depois |
|---|---|---|---|
| Home | 25 (LCP 21,8 s, CLS 0,62) | 43 (LCP 15,7 s, CLS 0,62) | 97–98 (LCP 1,7–2,2 s, CLS 0) |
| Post do blog | 52 | 73 (LCP 6,7 s) | 98 (LCP 2,2 s) |
| Cartão | 78 | 95 | 98 |

Desktop da home: 76 (CLS 0,78) antes, 100 depois. O site atual tem TBT acima de 500 ms em todas as páginas, o novo fica em 30–60 ms.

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
