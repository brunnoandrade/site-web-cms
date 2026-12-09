# Banco e migrações

Como o schema chega a cada ambiente e como evitar que um deploy pare na migração.

## Como funciona

- **Local:** o `npm run dev` (e os testes) sincronizam o schema sozinhos (_push_ do Payload). Não há migração a rodar.
- **HML e PRD:** o schema vem só de `src/migrations`. A imagem roda com `NODE_ENV=production` e aplica as migrações pendentes ao subir (`prodMigrations` em `src/payload.config.ts`). Não é preciso rodar nada à mão. Com várias réplicas subindo ao mesmo tempo, prefira rodar `npm run payload migrate` uma vez antes, num job de deploy.
- **Nova migração:** ao mudar coleções ou campos, `npm run payload migrate:create <nome>` e versionar o `.ts` e o `.json` gerados. Revise o SQL: renomear um valor de enum, por exemplo, sai como "apagar e recriar o tipo", que falha num banco com dados (a `20261207_210831_rename_super_admin_to_root` foi reescrita à mão com `RENAME VALUE`).

## Registro `dev` no banco

O push grava em `payload_migrations` uma linha `dev` (batch `-1`). Num banco com essa linha, o `migrate` pergunta "data loss will occur… proceed?". No container ninguém responde: **o app fica parado e não sobe**.

O Payload faz push sempre que `NODE_ENV` não é `production`. Por isso a causa típica é rodar um script `payload run` (`digio:help`, `digio:credit`, `blog:migrate`, `bootstrap:dev`, `migrate:create`…) de uma máquina com o `DATABASE_URL` de HML ou PRD.

**Proteção:** o push só roda contra banco local (`localhost`, `127.0.0.1`, `::1` ou o serviço `postgres` do compose; regra em `src/utilities/localDatabase.ts`). Apontados para HML ou PRD, os scripts não alteram mais o schema. Para eles funcionarem, as migrações do código têm que estar aplicadas lá (o deploy faz isso).

## Antes de cada deploy em HML ou PRD

```bash
DATABASE_URL='postgres://<usuario>:<senha>@<host-do-banco>:5432/<banco>' npm run db:check
```

Só leitura. Mostra as migrações que o deploy vai aplicar, as que existem no banco e não no código (código mais antigo que o banco) e **sai com erro se houver o registro `dev`**. Sem erro, pode subir.

## Se o `db:check` acusar o registro `dev`

O push pode ter alterado o schema além das migrações. Antes de mexer, faça backup (snapshot do RDS).

1. Apague o registro: `DELETE FROM payload_migrations WHERE batch = -1;`
2. Faça o deploy. As migrações pendentes rodam.
3. Se uma delas falhar com "already exists" (o push já tinha feito aquela mudança), confira que o banco tem o que ela cria e marque-a como aplicada: `INSERT INTO payload_migrations (name, batch, updated_at, created_at) VALUES ('<nome da migração>', <último batch + 1>, now(), now());` Depois, suba de novo.
