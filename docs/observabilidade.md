# Observabilidade: logs e erros

A aplicação **não envia nada ao CloudWatch**. Ela escreve **uma linha JSON por evento** no stdout (info, warn, debug) e no stderr (error). O cluster coleta e envia (Fluent Bit ou o add-on CloudWatch Observability do EKS). Isso é configuração do responsável de infra.

## Onde está no código

| Peça                                             | O que faz                                                                                                                                              |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/lib/logger.ts`                              | Logger JSON. `classifyError` descobre a origem (`source`) olhando a cadeia `cause` (o Drizzle e o Payload embrulham o erro original do `pg`).          |
| `src/instrumentation.ts`                         | `onRequestError`: todo erro de servidor (páginas, rotas, server components) sai logado, sem try/catch espalhado. Também `unhandledRejection` e `uncaughtException`. |
| `src/payload.config.ts` (`logger`)               | O logger do Payload (hooks, queries do CMS) também sai em JSON, com `source: "cms"` e o nível de `LOG_LEVEL`.                                           |
| `src/app/(frontend)/api/health/ready/route.ts`   | Loga o motivo real quando o banco não responde (o pod sai da rotação com 503).                                                                         |
| `src/app/(frontend)/error.tsx`, `src/app/global-error.tsx` | Mensagem amigável ao visitante, com o `digest` para achar a linha no log. Nunca mostra detalhe técnico.                                  |

## Formato

```json
{"time":"2026-12-03T15:40:00.000Z","level":"error","service":"web-platform","source":"database","msg":"request failed","method":"GET","path":"/blog/","routePath":"/[tenant]/blog","digest":"123","err":{"name":"Error","message":"Failed query","cause":{"name":"error","message":"connect ECONNREFUSED 10.0.0.5:5432","code":"ECONNREFUSED"}}}
```

`source`: `database` (erro do Postgres/`pg`: SQLSTATE, conexão recusada, pool esgotado, senha), `storage` (S3), `sso` (RH-SSO), `app` (o resto: bug de código) e `cms` (linhas do logger do Payload).

A classificação é um palpite pela forma do erro. Quando o código sabe a origem, passa `source` explícito e ele vale mais do que o palpite.

## Variáveis

| Variável                   | Padrão                                  | O quê                                                                                 |
| -------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------- |
| `LOG_LEVEL`                | `info`                                  | `debug`, `info`, `warn` ou `error`.                                                   |
| `LOG_FORMAT`               | `json` em produção, `pretty` no resto   | `pretty` é uma linha legível para o terminal local (`ERROR [database] msg \| 57P01 …`). |
| `DB_CONNECTION_TIMEOUT_MS` | `5000` em produção, `60000` no resto    | Quanto esperar por uma conexão com o banco, **incluindo a fila por uma conexão livre do pool**. Sem timeout, um banco inalcançável deixa a requisição pendurada e **nenhum erro aparece**. Fora de produção o padrão é maior porque o push de schema (dev e testes) dispara centenas de consultas ao mesmo tempo ao subir; com 5 s ele falhava com `timeout exceeded when trying to connect`. |

O logger do Payload (hooks, queries do CMS) só vira JSON em produção; localmente segue o formato legível dele.

## Casos tratados

- **Banco fora do ar ou inalcançável:** o timeout acima faz a requisição falhar em 5 s (em produção) com `source: "database"` em vez de travar.
- **Conexão ociosa derrubada** (troca de instância do RDS, reinício): o pool emite `error`; está tratado em `onInit` (`src/payload.config.ts`), logado como `database pool connection error`, e o pool abre outra conexão. O processo **não** cai.
- **Proxy** (`src/proxy.ts`): falha ao resolver a propriedade vira `tenant resolution failed` com o host, além do 503 ao visitante.
- **Erro no layout raiz:** `src/app/global-error.tsx`; nas demais páginas, `src/app/(frontend)/error.tsx`.

## Regras para novos logs

- Usar `logger` de `@/lib/logger`, não `console.*`. No CMS (hooks), `payload.logger`.
- Passar o erro em `err`, não em texto: o stack, o `code` e a causa saem estruturados.
- **Nunca** logar segredo, token, cookie, e-mail, corpo de requisição ou query string (pode carregar `code` do SSO e segredo de preview). O `onRequestError` grava só o caminho.
- Não logar em loop quente (cada render de página). Erros e eventos raros, sim.

## Consultas no CloudWatch Logs Insights

Erros por origem na última hora:

```
fields @timestamp, source, msg, err.message, err.cause.code, path
| filter level = "error"
| stats count() by source
```

É o banco? Erros de banco e a causa:

```
fields @timestamp, msg, path, err.cause.code, err.cause.message
| filter source = "database"
| sort @timestamp desc
| limit 50
```

Por que o pod saiu da rotação (readiness):

```
fields @timestamp, err.message, err.cause.code
| filter msg = "readiness check failed"
```

Achar o erro de um visitante pelo código mostrado na tela (`digest`):

```
fields @timestamp, msg, path, err.message
| filter digest = "123456789"
```

## O que pedir ao responsável de infra

- Coleta do stdout/stderr dos pods para um log group (um por ambiente).
- Retenção definida no log group (sem retenção, o custo cresce sem limite).
- Alarmes por metric filter, por exemplo `{ $.level = "error" && $.source = "database" }`, com limite de ocorrências em 5 minutos.
