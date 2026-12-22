# Banco e migrações

Como o schema chega a cada ambiente e como evitar que um deploy pare na migração.

## Como funciona

- **Local:** o `npm run dev` (e os testes) sincronizam o schema sozinhos (_push_ do Payload). Não há migração a rodar.
- **HML e PRD:** o schema vem só de `src/migrations`. A imagem roda com `NODE_ENV=production` e aplica as migrações pendentes ao subir (`prodMigrations` em `src/payload.config.ts`). Não é preciso rodar nada à mão. Com várias réplicas subindo ao mesmo tempo, prefira rodar `npm run payload migrate` uma vez antes, num job de deploy.
- **Nova migração:** ao mudar coleções ou campos, `npm run payload migrate:create <nome>` e versionar o `.ts` e o `.json` gerados. Revise o SQL: renomear um valor de enum, por exemplo, sai como "apagar e recriar o tipo", que falha num banco com dados (a `20261207_210831_rename_super_admin_to_root` foi reescrita à mão com `RENAME VALUE`).

## Atualizar HML (migração + conteúdo + assets) com um comando

Rotina de quem desenvolve aqui e envia os arquivos para a máquina de HML. **Não zera o banco**: migrações só acrescentam, e os scripts de carga criam o que falta e atualizam o que mudou.

Na máquina de HML, depois de copiar os arquivos (e `npm ci` se o `package-lock.json` mudou), com o `DATABASE_URL` de HML no `.env`:

```bash
npm run sync:env                      # migra + carga de conteúdo da Digio (profile, home, credit, help)
npm run sync:env -- --only-migrate    # só o schema
npm run sync:env -- home credit       # só estes conteúdos (também: help, links, profile, uber-pages, uber-help, uber-home)
npm run sync:env -- --yes             # sem pergunta (pipeline)
```

O que ele faz, nesta ordem (`scripts/sync-env.sh`):

1. Mostra o banco alvo e pede o nome do host para confirmar (trava contra rodar no banco errado).
2. `db:check` (só leitura): para se houver o registro `dev` ou o banco estiver à frente do código.
3. `NODE_ENV=production payload migrate`: aplica só as migrações pendentes, sem push.
4. Roda os scripts de carga com `NODE_ENV=production ALLOW_CONTENT_SYNC=1` (`src/utilities/contentSync.ts`; sem essa variável, `digio:home` e `digio:credit` continuam recusando produção).

**Assets:**

- Imagens da mídia (`src/endpoints/seed/*-assets`, vão para o storage S3): ao rodar a carga, arquivo com o mesmo nome e tamanho diferente **substitui** o armazenado (antes ficava a imagem antiga). Se só o conteúdo do arquivo mudou mantendo o tamanho em bytes, renomeie o arquivo.
- Arquivos de `public/` (ex.: `public/brand/...`) vão dentro da imagem: basta refazer o build/deploy.
- Vídeos e imagens enviados pelo admin não são tocados.

**Atenção:** as cargas **sobrescrevem** o conteúdo das páginas que gerenciam (home, crédito, central de ajuda). Edições feitas direto no admin de HML nessas páginas se perdem na próxima execução; rode só os conteúdos que você mudou (`-- home`).

## Registro `dev` no banco

O push grava em `payload_migrations` uma linha `dev` (batch `-1`). Num banco com essa linha, o `migrate` pergunta "data loss will occur… proceed?". No container ninguém responde: **o app fica parado e não sobe**.

O Payload faz push sempre que `NODE_ENV` não é `production`. Por isso a causa típica é rodar um script `payload run` (`digio:help`, `digio:credit`, `blog:migrate`, `bootstrap:dev`, `migrate:create`…) de uma máquina com o `DATABASE_URL` de HML ou PRD.

**Proteção:** o push só roda contra banco local (`localhost`, `127.0.0.1`, `::1` ou o serviço `postgres` do compose; regra em `src/utilities/localDatabase.ts`). Apontados para HML ou PRD, os scripts não alteram mais o schema. Para eles funcionarem, as migrações do código têm que estar aplicadas lá (o deploy faz isso).

## Nova migração e troca de máquina

Rotina para o schema chegar igual a todo lugar, sem criar o registro `dev` em HML ou PRD:

1. Criar a migração **na máquina de desenvolvimento, com o banco local**: `npm run payload migrate:create <nome>`. Versionar o `.ts`, o `.json` (snapshot) e o `src/migrations/index.ts`: sem eles a imagem sobe sem as colunas novas.
2. Provar a cadeia num banco vazio e descartável (nada de HML ou PRD):
   ```bash
   createdb tmp_check
   DATABASE_URL='postgres://<usuario>:<senha>@127.0.0.1:5432/tmp_check' NODE_ENV=production npm run payload migrate
   DATABASE_URL='postgres://<usuario>:<senha>@127.0.0.1:5432/tmp_check' npm run db:check   # OK e "Pendentes: nenhuma"
   dropdb tmp_check
   ```
   `NODE_ENV=production` é o que impede o push. Em 18/12/2026 as 34 migrações passaram assim.
3. Em HML e PRD, só o deploy aplica migrações (ou `NODE_ENV=production npm run payload migrate` uma vez, num job). Antes: snapshot e `npm run db:check` contra o banco do ambiente.

**O que cria o registro `dev`:** qualquer comando do Payload sem `NODE_ENV=production` contra um banco que o código reconhece como local. A trava é por nome de host. Portanto:

- **Túnel ou port-forward para HML/PRD** aparece como `localhost` e **passa pela trava**: com túnel aberto, rode só `db:check` (só leitura) ou `migrate` com `NODE_ENV=production`; nunca `dev`, `payload run`, `digio:*` ou `migrate:create`.
- **Não copie o banco local** (dump) para HML ou PRD: ele traz o `dev`. Banco novo recebe o schema pelas migrações.
- Banco local novo (outra máquina): subir o `docker compose` e rodar `npm run dev`; o push monta o schema e grava o `dev` só ali, o que é esperado. Para um banco local igual ao de HML, use `NODE_ENV=production npm run payload migrate` em vez do push.

## Antes de cada deploy em HML ou PRD

```bash
DATABASE_URL='postgres://<usuario>:<senha>@<host-do-banco>:5432/<banco>' npm run db:check
```

Só leitura. Mostra as migrações que o deploy vai aplicar, as que existem no banco e não no código (código mais antigo que o banco) e **sai com erro se houver o registro `dev`**. Sem erro, pode subir.

## HML ou PRD com o registro `dev`: passo a passo

**Sintoma:** o deploy não termina, o container fica reiniciando ou parado, e o log mostra "It looks like you've run Payload in dev mode… data loss will occur… proceed?". Ninguém responde à pergunta, então o app não sobe.

**Causa:** alguém rodou um script `payload run` (`digio:help`, `blog:migrate`, `bootstrap:dev`, `migrate:create`…) com o `DATABASE_URL` de HML ou PRD. O Payload fez push do schema e gravou a linha `dev` (batch `-1`) em `payload_migrations`. Desde a trava de `src/utilities/localDatabase.ts` isso não se repete, mas um banco já marcado continua marcado até ser saneado.

**Quem executa:** ambientes de HML e PRD são do responsável de infra. Quem tem acesso ao banco roda os passos; este guia é a receita.

### 1. Diagnosticar (só leitura)

```bash
DATABASE_URL='postgres://<usuario>:<senha>@<host-hml>:5432/<banco>' npm run db:check
```

Anote: se há registro `dev`, quais migrações estão **pendentes** (no código, mas não no banco) e se há migrações **só no banco** (código mais antigo que o banco: nesse caso, pare e use o código da versão certa).

### 2. Backup

Snapshot manual do RDS antes de qualquer alteração. Confirme que ele terminou (`available`) antes de seguir.

### 3. Decidir: as pendentes já existem no banco?

O push pode ter criado no banco o que as migrações pendentes criariam. Duas situações:

- **O schema do banco já é igual ao do código** (caso típico de quem rodou scripts de HML): as pendentes devem ser só **marcadas como aplicadas**, sem rodar. Rodá-las falha com "already exists".
- **O schema do banco está atrás do código** (as pendentes ainda não foram aplicadas): devem **rodar** no deploy normalmente.

Não adivinhe: prove. Restaure o snapshot em um banco temporário (ou use um banco vazio para o lado do código) e compare:

```bash
# banco vazio recebe só as migrações do código
DATABASE_URL='postgres://…/vazio' NODE_ENV=production npm run payload migrate
# compara os schemas (ignore linhas de COMMENT/REVOKE do schema public e tokens \restrict)
pg_dump --schema-only --no-owner "$URL_HML_RESTAURADO" | grep -vE '^(--|SET |$|\\)' | sort > hml.sql
pg_dump --schema-only --no-owner "$URL_VAZIO"          | grep -vE '^(--|SET |$|\\)' | sort > codigo.sql
diff hml.sql codigo.sql
```

Sem diferenças relevantes: vale o primeiro caso. Com diferenças: o banco está atrás ou divergente; **não marque nada como aplicado** e peça revisão antes.

### 4. Sanear o banco de HML

Primeiro caso (schema igual), numa única transação:

```sql
BEGIN;
DELETE FROM payload_migrations WHERE batch = -1;
-- uma linha por migração pendente listada no passo 1:
INSERT INTO payload_migrations (name, batch, updated_at, created_at)
VALUES ('<nome-da-migracao>', <ultimo batch + 1>, now(), now());
COMMIT;
```

Segundo caso (pendentes devem rodar): só `DELETE FROM payload_migrations WHERE batch = -1;` e deixe o deploy aplicá-las. Se alguma falhar com "already exists", confira que o banco tem o que ela cria e marque só essa, como acima.

### 5. Conferir e subir

```bash
DATABASE_URL='postgres://…hml…' npm run db:check   # deve dar OK, sem pendentes (ou só as que o deploy vai rodar)
```

Faça o deploy. O app sobe sem pergunta. Teste `/api/health/ready`, o login do admin e uma página do site.

### 6. Se algo der errado

Restaure o snapshot do passo 2. Não tente corrigir à mão sobre um estado desconhecido.

## Banco local com registro `dev`

Caso **diferente** do HML: o banco do `docker compose`, montado só por push, travava o `next build` local (o mesmo prompt na geração estática) e o `migrate`. Foi saneado em 2026-12-09 pela mesma lógica, só que sem snapshot, usando `pg_dump`:

1. Backup: `docker exec <postgres> pg_dump -U digio -d digio -Fc > digio.dump`.
2. Provar a cadeia: criar um banco vazio, rodar `NODE_ENV=production npm run payload migrate` e comparar `pg_dump --schema-only` dos dois.
3. No banco real, numa transação: apagar o registro `dev` e inserir as migrações pendentes como aplicadas.
4. `npm run db:check` deve dar OK e `npm run build` passar.

Resultado: 31 migrações aplicadas, 0 pendentes, schema idêntico ao de um banco criado só pelas migrações. Isso não alterou o HML.
