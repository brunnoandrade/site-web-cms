# Segurança: pentest e correções

Revisão estática (white-box) feita em 2026-10-05/06. Os itens marcados como **pendente** dependem de teste ao vivo ou de decisão de infra.

## Corrigido

| Achado | Correção |
| --- | --- |
| Next 16.3.3 na faixa vulnerável a RCE em `next/og` (`ImageResponse`); `undici`, `sharp`, `dompurify`, `source-map-js` vulneráveis | Next 16.3.8 e `overrides` no `package.json` raiz. Restam `braces` (sem correção, dependência de build do `next-sitemap`) e `esbuild` (dev) |
| `PREVIEW_SECRET` aparecia no URL de preview, visível a qualquer editor: um editor do tenant A abria rascunhos do tenant B | O URL leva `previewToken`, HMAC de 30 min preso a host + path (`src/routes/src/previewToken.ts`). O segredo nunca sai do servidor |
| Open redirect no preview (`/\evil.com`) | `isSafeRelativePath` rejeita barra invertida e caracteres de controle |
| Login local ligado quando `AUTH_LOCAL_ENABLED` está vazio | Em produção, vazio = desligado |
| Upload de mídia sem restrição (SVG/HTML no bucket público) | Allowlist de MIME em `Media.ts` (sem SVG) e limite de 50 MB |
| Sem headers de segurança | `nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS; admin com `frame-ancestors 'none'`; site só embutível pelo admin (live preview; `frame-ancestors` com a origem do admin, ver `docs/live-preview.md`) |
| Segredos comparados com `!==` | `timingSafeEqual` em `/api/revalidate/` e `CRON_SECRET` |
| `decodeURIComponent` sem proteção em `readCookie` | Cookie malformado é tratado como ausente |
| Acesso SSO só era recalculado no login: com o usuário desabilitado e sem grupo no Keycloak, a sessão do CMS seguia ativa (confirmado ao vivo) | A cada `SSO_REVALIDATE_SECONDS` (padrão 300) o CMS troca o refresh token (guardado criptografado no usuário) por novas claims: papéis/propriedades são ressincronizados e uma recusa do IdP encerra a sessão. Se o IdP estiver fora, mantém a sessão por até 1 h (`auth/revalidate.ts`) |
| GraphQL aberto: introspecção ligada e 200 aliases aceitos numa única query (confirmado ao vivo); o site só usa REST | `graphQL: { disable: true }` em `payload.config.ts` (`/api/graphql` responde 404) |
| Links digitados por editores (campo `link`, links do rich text, destino de redirect) aceitavam qualquer esquema (`javascript:`, `data:`, `//host`). O React 19 bloqueia `javascript:`, mas `data:` passava | Allowlist em `src/routes/src/safeHref.ts`: caminho do site, http(s), mailto e tel (redirect: só caminho e http(s)). Validada no CMS e também no site (`CMSLink`, redirect do formulário), o que cobre dados já salvos |
| **Formulário público quebrado**: todo envio anônimo dava 400 (`tenant` inválido), porque o hook `enforceTenantMembership` do plugin multi-tenant recusava o tenant atribuído pelo nosso hook | Campo `tenant` próprio em `form-submissions` e atribuição em `beforeChange` (depois do hook do plugin, que continua barrando tenant enviado pelo cliente) |
| Envio de formulário sem limite de tamanho | Máx. 50 campos de 10 mil caracteres por envio |
| `/search/?q=%00` dava 500 (NUL no Postgres) | `q` só aceita string, sem caracteres de controle, até 100 caracteres |
| Histórico de versões dava **500** para qualquer não root (`readVersions` filtrava `tenant` em vez de `version.tenant`) | `tenantRolesForVersions` em `access/roles.ts`; teste de regressão em `tenant-isolation.int.spec.ts` |
| SSRF na migração do WordPress: `<img src>` e `og:image` do conteúdo eram baixados de qualquer URL, seguindo redirects | `wordpress/safeFetch.ts`: só http(s), bloqueia loopback, redes privadas, link-local e metadata (inclusive via DNS e redirects), tamanho máximo de 50 MB |
| Segredos `change-me` aceitos em ambiente publicado | O CMS não sobe com `https://` + `NODE_ENV=production` e segredo curto/placeholder (`assertSecrets.ts`) |
| Desbloqueio de conta local (`/api/users/unlock`) liberado a qualquer autenticado, inclusive a conta de preview (padrão do Payload) | `unlockAccess`: `root` qualquer conta; `admin` só contas sem papel de plataforma e exclusivas das suas propriedades; demais, negado |
| Perfil `seo` alterava, publicava e despublicava qualquer campo de páginas, posts e tópicos de ajuda | `src/access/seoRole.ts`: só a aba SEO; não publica conteúdo pendente de outra pessoa, não despublica nem restaura versões. Tópicos de ajuda só consulta. Testes em `tests/int/seo-role.int.spec.ts` |

## Pendente / decisões

- **DNS rebinding na migração**: o `safeFetch` valida o DNS antes de baixar, mas a conexão resolve de novo. Aceitável para uma ferramenta de operador; rodar a migração em rede sem acesso a serviços internos.
- **SVG nas mídias**: a allowlist recusa SVG. Se o blog do WordPress ou os editores precisarem, sanitizar no upload em vez de liberar.
- **Rate limit e anti-spam**: `form-submissions` aceita `create` anônimo e não há limite no login. Tratar no CDN/WAF (responsável de infra) e avaliar honeypot/captcha nos formulários.
- **CSP completa**: não foi aplicada (GTM, GA4 e o admin do Payload exigem nonces). Fazer junto com o banner de consentimento.
- **`X-Forwarded-Host`**: o proxy do site confia nele. O CDN/ingress precisa sobrescrevê-lo **sempre** (a CloudFront Function troca o valor, nunca só preenche quando falta); se um visitante conseguir enviar o `ADMIN_HOST` nele, `/admin` e `/api` aparecem no domínio público. O app não deve ficar exposto direto.
- **`/api` fora dos domínios públicos**: com `ADMIN_HOST` definido, o proxy responde 404 em `/api/*` (inclusive `/api/graphql`, que também está desligado no Payload) fora do host do admin, exceto `/api/health`, `/api/health/ready` e `/api/help-suggest` (`isPublicApiPath` em `src/lib/adminHost.ts`). Defesa em profundidade: o bloqueio por caminho na CDN/WAF continua necessário. Nova rota pública em `/api` precisa entrar nessa lista.
- **`/api/revalidate` só pelo Service interno** (2026-12-14, apontado pelo time de segurança): com `ADMIN_HOST` definido, responde apenas quando `Host` (e `X-Forwarded-Host`, se houver) é o host do `WEB_INTERNAL_URL`; nos demais, inclusive no do admin, 404. Continua exigindo `REVALIDATE_SECRET`. **Infra, antes do deploy:** definir `WEB_INTERNAL_URL` com o endereço do Service (ex.: `http://site-web:3000`); sem ela a publicação não atualiza o site (o log mostra `Website revalidation failed with status 404`). Seed e migração rodados de fora do cluster não conseguem limpar o cache. A checagem de host não substitui o bloqueio de `/api/revalidate` no ingress/WAF.
- **Instâncias separadas** (`APP_ROLE`, `docs/duas-instancias.md`): na instância `web` o CMS responde 404 sem depender de host ou header, o que cobre a falsificação do `X-Forwarded-Host` (exceto em `/api/revalidate`).
- **Credenciais do S3**: sem `S3_ACCESS_KEY_ID`/`S3_SECRET_ACCESS_KEY` (ausentes ou string vazia) o app usa a cadeia padrão da AWS, que em UAT/PRD é a role do pod (IRSA). Testado em 2026-11-18 contra o MinIO com `AWS_ACCESS_KEY_ID`/`AWS_SECRET_ACCESS_KEY` no ambiente: o código antigo falhava com chaves vazias (`The Access Key Id you provided does not exist`), o novo envia a mídia.
- **Teste local do split de hosts** (2026-11-18, antes da restrição do `revalidate`, `ADMIN_HOST=admin.test`, `curl -H "Host: ..."`): no host público `/api/users/me`, `/api/users/login`, `/api/pages` e `/admin` dão 404, e health, `ready`, `help-suggest` e `revalidate` (401 sem token, 200 com) respondem; no host do admin tudo responde; os sites (digio e uber) seguem 200. Com `x-forwarded-host: <ADMIN_HOST>` num host público o app responde como admin: a CDN tem que sobrescrever o header.
- **`tenants` com leitura pública**: lista todos os domínios, inclusive de propriedades ainda não publicadas. Necessário para o site resolver o host; avaliar um endpoint que devolva só o tenant do host consultado.
- **Dependências sem correção**: `npm audit --omit=dev` ainda lista `braces` (sem versão corrigida, vem do `next-sitemap`, só em build) e `esbuild` (dev, via `drizzle-kit`). Reavaliar a cada atualização do Payload e do `next-sitemap`; rodar `pnpm audit` no CI.
- **CSRF "same-site"**: o cookie SSO é aceito quando `Sec-Fetch-Site` é `same-site`. Se o CMS e os sites ficarem em subdomínios do mesmo domínio, um subdomínio comprometido ou com conteúdo de terceiros atingiria o admin sem `Origin`. Manter o CMS em um domínio próprio, fora dos domínios dos sites.
- **Revalidação do SSO em várias instâncias**: ver a ressalva sobre rotação de refresh token na seção de teste ao vivo. Se o RH-SSO de PRD rotacionar refresh tokens, mover o controle para o banco (lock por usuário).
- **Papel `super-admin` renomeado para `root`** (2026-12-07): o banco é convertido pela migração `20261207_210831_rename_super_admin_to_root` (`ALTER TYPE ... RENAME VALUE`, mantém os usuários). Fora do repositório, no mesmo deploy de cada ambiente (HML já tem banco): trocar a variável `OIDC_SUPER_ADMIN_ROLE` por `OIDC_ROOT_ROLE` e combinar com o time do RH-SSO o papel do realm. Se o papel continuar `cms-super-admin` lá, basta `OIDC_ROOT_ROLE=cms-super-admin`; sem a variável, o padrão é `cms-root` e nenhum login por SSO vira root. Banco local em modo push: converter os usuários com `UPDATE users_roles SET value = 'root' WHERE value = 'super-admin'` (ou rodar `setup-local` de novo).
- **Ambiente local**: Postgres, MinIO e Keycloak escutam em `0.0.0.0` com credenciais padrão. Não reutilizar esses arquivos em DEV/HML/PRD.

## Teste ao vivo (2026-10-06)

Stack local (Postgres, MinIO, Keycloak, CMS e site). Testes de integração: 94/94, mais `media-upload.int.spec.ts`.

- Anônimo: `/api/*/versions`, `users`, `form-submissions`, `payload-preferences` respondem 403; `?draft=true` só devolve `published`; `emails` dos formulários vêm vazios.
- `/api/revalidate/` sem token ou com token errado: 401. Preview com segredo antigo, token inválido, `//evil.com` ou `/\evil.com`: 403/400.
- Upload: PNG aceito; SVG com script e HTML recusados.
- Headers de segurança presentes no CMS e no site.
- SSO ponta a ponta (`scripts/sso-smoke.py`): login, logout, recusas e CSRF passam. Revogação: antes da correção, grupo removido e usuário desabilitado no Keycloak não encerravam a sessão; depois, ambos encerram (rodar o smoke com `SSO_REVALIDATE_SECONDS=3` no CMS).
- Preview, caminho feliz: link gerado pelo CMS abre o site com 307 e cookie de draft; o mesmo token em outro path ou no host de outro tenant dá 403.

## Segunda rodada (2026-10-06)

Escopo: links e redirects, formulários, rotas do site, scripts de migração e papéis por tenant **via REST** (usuários temporários, já removidos).

- Papéis por REST (editor, seo, admin de A e de B, root): leitura, escrita, movimentação e criação entre tenants são negadas; rascunhos e versões ficam isolados por tenant; ninguém escala papel, adiciona a si mesmo a outro tenant, cria API key, troca o slug do tenant ou cria usuário root. Atenção: o Payload responde **200** e descarta o campo sem permissão, então verifique o estado salvo, não o status.
- Rotas do site: `/<slug-do-tenant>/` direto no host de outro tenant dá 404; `robots.txt` usa o host da requisição; `X-Forwarded-Host` desconhecido dá 404.
- `scripts/public-api-smoke.py` repete as sondas anônimas contra qualquer ambiente (`CMS=… WEB=…`).
- Não coberto: fuzzing do admin e teste de carga.

- Ressalva da revalidação: se o Keycloak ativar rotação de refresh token com reuso proibido, requisições paralelas em várias instâncias do CMS podem se atropelar (há controle só dentro do processo).

## Dependências vulneráveis (2026-12-09)

Origem: lista de CVE/GHSA de Next.js, Vitest e pacotes transitivos. `npm audit` apontava 5 problemas (2 críticos).

- **Next.js 16.3.8 → 16.5.1** (e `eslint-config-next` junto). Cobre SVG no `/_next/image`, `use cache` (vazamento entre parâmetros/tenants), cookies HttpOnly em rotas Edge e injeção de resposta entre clientes. Compatível com o Payload 3.90.2 (peer `next >=16.3.3 <17`).
- **Vitest 4.0.18 → 4.1.12** (dev): leitura de arquivos/execução de código com UI/API de dev exposta. Leva junto `@vitest/mocker`.
- **postcss-selector-parser** preso a `^6.1.5` por `overrides` (vem do `@tailwindcss/typography`; o "fix" sugerido pelo audit era um downgrade para 0.5.4 e foi ignorado).
- Já corrigidos por `overrides` antes: happy-dom, fast-uri, ws. cross-spawn, esbuild, minimatch e zod instalados estão acima das versões da lista.
- Resultado: `npm audit` com 0 vulnerabilidades; `tsc` e `next build` (compilação e TypeScript) passam.
- Atenção: o `next build` local para na geração estática com o prompt do Payload "run in dev mode... proceed?" (banco local com push). Não é do upgrade; rodar o build contra um banco migrado (`docs/banco-e-migracoes.md`) ou no CI.
- Dev server do Vitest/Vite/esbuild nunca deve ficar exposto fora do localhost.

### Conferência item a item (2026-12-09)

Cada aviso foi consultado na base do GitHub (`gh api /advisories/...`) e comparado com **todas as cópias** instaladas (`npm ls --all`):

| Pacote | Corrigido em | Instalado |
|---|---|---|
| next | 16.4.5 | 16.5.1 |
| vitest / @vitest/mocker | 4.1.12 | 4.1.12 |
| happy-dom | 21.0.4 | 21.0.4 |
| fast-uri | 3.1.9 | 3.1.9 |
| ws | 8.23.0 | 8.23.1 |
| cross-spawn | 7.1.1 | 7.1.2 |
| esbuild | 0.25.0 | 0.25.12 e 0.28.2 |
| minimatch | 11.0.8 (faixa 7.x a 11.0.7) | 11.0.10; a 3.1.5 fica fora da faixa afetada |
| zod | 4.6.6 | 4.6.7 |
| postcss-selector-parser | 6.1.5 | 6.1.6 |
| librsvg (CVE-2026-96889, via sharp) | 2.63.2 | 2.63.4 (sharp 0.35.6); a imagem de produção é Alpine (musl) e o aviso é de glibc |

Se o scanner da infra ainda acusar algo, comparar o relatório dele com esta tabela: o provável é ele ler o `package-lock.json` antigo, ou uma imagem Docker base desatualizada.
