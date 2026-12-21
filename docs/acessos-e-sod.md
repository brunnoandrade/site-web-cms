# Acessos e segregação de funções (SoD)

Base técnica da matriz entregue à Gestão de Acessos (planilha "Matriz SOD - Plataforma Web Digio (CMS)",
mantida fora do repositório). Fonte das permissões: `src/access/roles.ts` e o `access` de cada
coleção. Ao mudar uma permissão, atualizar a matriz.

## Perfis

| Perfil na matriz | No CMS | No RH-SSO |
|---|---|---|
| CMS_ROOT | `users.roles = root` | papel de realm `cms-root` (`OIDC_ROOT_ROLE`) |
| CMS_ADMIN | `admin` na propriedade | grupo `/tenants/<propriedade>/admin` |
| CMS_EDITOR | `editor` na propriedade | grupo `/tenants/<propriedade>/editor` |
| CMS_SEO | `seo` na propriedade | grupo `/tenants/<propriedade>/seo` |
| CMS_GA | `ga` na propriedade | grupo `/tenants/<propriedade>/ga` |
| CMS_PREVIEW | `users.roles = preview` (API key) | não usa SSO |

Para contas SSO, a concessão e a revogação são feitas no RH-SSO: o CMS recalcula os papéis no login e
a cada `SSO_REVALIDATE_SECONDS` (300 s).

## CMS_GA (Gestão de Acessos), criado em 21/12/2026

Papel por propriedade para quem executa concessão, alteração e revogação de acessos. Regras no código:

- Lê o conteúdo, o histórico de versões e os dados da propriedade; não edita nem publica nada.
- Em Usuários: consulta e altera contas e papéis por propriedade, e desbloqueia contas locais, só das
  propriedades que gerencia e só de contas sem papel de plataforma e exclusivas dessas propriedades
  (`USER_MANAGER_ROLES`, `src/access/roles.ts`). Não cria nem exclui contas (criar é do admin; excluir, do root).
- Não altera o próprio acesso e não concede nem retira `ga` de ninguém (só admin ou root), para não gerar
  outros GAs (`validateTenantAssignments`).
- `ga` com `admin`, `editor` ou `seo` na mesma propriedade é conflito de SoD: o CMS recusa a gravação (400) e,
  no SSO, não concede nenhum acesso àquela propriedade (`src/auth/claims.ts`).
- Banco: migração `20261221_120000_tenant_role_ga` (`ADD VALUE` no enum, mantém os usuários). Reino local:
  `docker/keycloak/digio-realm.json` ganhou o grupo `ga` nas duas propriedades.
- RH-SSO de HML e PRD: criar `/tenants/<propriedade>/ga` (o time do RH-SSO). Quem pode solicitar o
  CMS_ADMIN e o CMS_GA: só a Delivery Innovation; CMS_ADMIN só para Delivery Innovation e DevOps.

## Pontos de atenção para a SoD (estado em 10/12/2026)

- `seo` altera só a aba SEO de páginas e posts (`src/access/seoRole.ts`). Publica apenas quando o
  conteúdo pendente é igual ao publicado; caso contrário, salva rascunho. Não despublica, não
  restaura versões, não cria nem exclui. Tópicos de ajuda: só consulta (não têm campos de SEO).
  Ainda envia e edita mídia, inclusive trocando o arquivo de uma imagem já usada no site.
- Não há aprovação de publicação: quem edita publica.
- `admin` da propriedade altera domínios e GTM/GA4 e cria contas dos seus usuários.
- Desbloqueio de conta local (excesso de tentativas): `root` qualquer conta; `admin` só contas sem
  papel de plataforma e que pertençam apenas às propriedades que administra.
- Não há trilha de auditoria de exclusões, de usuários ou de papéis (ver
  [historico-de-versoes.md](historico-de-versoes.md)). Registros do RH-SSO e chamados cobrem
  concessão e revogação de acesso, não exclusões de conteúdo no CMS.
