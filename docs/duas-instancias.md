# Duas instâncias: site e admin

Pedido do arquiteto e do time de segurança: a **mesma imagem** implantada duas vezes, uma
pública para o site e outra para o admin, restrita à VPN. O código é um só; o papel de cada
instância vem de `APP_ROLE`.

```
internet --> ingress público --> pods "web"
                                     ^
                                     | /api/revalidate (Service interno + segredo)
VPN ------> ingress interno --> pods "admin"
                      os dois: mesmo Postgres e mesmo S3
```

## O que cada instância responde

| Caminho | `APP_ROLE=web` | `APP_ROLE=admin` |
| --- | --- | --- |
| `/admin`, `/auth/sso` | 404 sempre | só no `ADMIN_HOST` |
| `/api/*`, inclusive `/api/graphql` | 404 sempre | só no `ADMIN_HOST` |
| `/api/health`, `/api/health/ready`, `/api/help-suggest` | responde | responde |
| `/api/revalidate` | só pelo Service interno, com segredo | só pelo Service interno, com segredo |
| server actions (`POST` com `Next-Action`) | 404 sempre | responde |
| páginas do site | responde | responde (o ingress do admin só publica o `ADMIN_HOST`) |

Sem `APP_ROLE` a instância faz os dois papéis (ambiente local). Valor desconhecido vale
como `web`, para um erro de digitação não expor o CMS. A regra está em `src/lib/adminHost.ts`
e `src/proxy.ts`.

## Variáveis

| Variável | web | admin |
| --- | --- | --- |
| `APP_ROLE` | `web` | `admin` |
| `ADMIN_HOST` | host do admin | host do admin |
| `WEB_INTERNAL_URL` | Service do site, ex.: `http://site-web:3000` | o mesmo valor |
| `SERVER_URL` | URL do admin | URL do admin |
| `WEB_URL` | URL pública do site | URL pública do site |
| `DATABASE_URL`, `S3_*`, `MEDIA_PUBLIC_URL` | iguais | iguais |
| `PAYLOAD_SECRET`, `PREVIEW_SECRET`, `REVALIDATE_SECRET`, `CMS_API_KEY` | iguais | iguais |
| `CRON_SECRET`, `OIDC_*`, `AUTH_*` | como no admin, se o app exigir na subida | sim |

`WEB_INTERNAL_URL` é o mesmo nas duas: o admin usa para chamar o site, e o site usa para
reconhecer que a chamada veio por dentro. Sem ela, publicar não atualiza o site.

## Infra

- Dois Deployments e dois Services; o ingress do admin só na VPN.
- O ingress público sobrescreve sempre o `X-Forwarded-Host`, e o ingress/WAF bloqueia
  `/api/revalidate`: nessa rota o app ainda confia no host, além do segredo.
- O cron da publicação agendada (`/api/payload-jobs/run`, com `CRON_SECRET`) chama o admin,
  pelo `ADMIN_HOST`.
- **Migrações:** em produção o app aplica as migrações ao subir. Implantar o **admin primeiro**,
  esperar ficar pronto e só então o site, para as duas não migrarem ao mesmo tempo
  (`docs/banco-e-migracoes.md`).

## Pendente

- **Cache com várias réplicas do site:** a chamada ao Service chega a um pod por vez, e os
  outros seguem com o conteúdo antigo. Antes de usar mais de uma réplica, definir cache
  compartilhado (`cacheHandler`) ou outra forma de avisar todas.
- Os pods do site continuam com a mesma conexão ao banco, com escrita.

## Teste local (2026-12-14)

Imagem do `Dockerfile` em dois containers (`web` e `admin`), com o site chamado pelo nome do
serviço. Publicar, despublicar, mudar endereço, preview, live preview, publicação agendada,
mídia, isolamento entre propriedades e site no ar com o admin desligado: passaram. Falta
repetir com o ingress, a VPN e o Service reais.

- **Barra de admin em outros domínios:** no preview de uma propriedade que não é a do
  `WEB_URL` (ex.: Uber Conta), a chamada da barra a `/api/users/me` é recusada por CORS
  (`cors` em `payload.config.ts` só lista `SERVER_URL` e `WEB_URL`). Preview e live preview
  funcionam.

## Conferência depois do deploy

`CMS=https://<admin> WEB=https://<site> python3 scripts/public-api-smoke.py`, e publicar um
conteúdo para confirmar que o site atualiza.
