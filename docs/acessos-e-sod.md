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
| CMS_PREVIEW | `users.roles = preview` (API key) | não usa SSO |

Para contas SSO, a concessão e a revogação são feitas no RH-SSO: o CMS recalcula os papéis no login e
a cada `SSO_REVALIDATE_SECONDS` (300 s).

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
