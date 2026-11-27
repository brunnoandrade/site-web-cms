# Histórico de versões: quem fez cada alteração

Toda coleção com versões (Páginas, Posts, Tópicos da ajuda, Cabeçalho e Rodapé) grava e mostra o
autor de cada alteração. Código em `src/versionAuthor/`; uma coleção nova com `versions` entra
sozinha (e precisa de migração para as colunas novas).

## Onde aparece

- Lista de versões: coluna **Alterado por**.
- Comparação de versões: "por <autor>" na versão aberta e em cada opção de comparação.
- Documento: campo **Última alteração por** na barra lateral.

## O que é gravado

Dois campos, preenchidos só pelo servidor a partir da sessão (a API não aceita valor enviado):

- `lastChangedByName`: texto "Nome (e-mail)" do momento da alteração; permanece se a conta for
  renomeada ou apagada;
- `lastChangedBy`: relação com o usuário (fica vazia se a conta for apagada).

Nenhum dos dois sai na API pública.

| Situação                               | Autor registrado   |
| -------------------------------------- | ------------------ |
| Salvar, publicar, autosave             | usuário logado     |
| Restaurar versão                       | quem restaurou     |
| Despublicar                            | quem despublicou   |
| Publicação agendada                    | quem agendou       |
| Seed, migração do blog e outros scripts | Sistema            |
| Versões anteriores a este recurso      | Não registrado     |

## Limites

- O Payload não guardava o autor antes: não há como preencher o histórico antigo.
- Cada documento mantém as últimas 50 versões (`maxPerDoc`); as mais antigas são apagadas. Não é
  uma trilha de auditoria permanente.
- Exclusão de documento apaga as versões junto: não fica registro de quem excluiu.
- Mídias, perguntas (`faqs`), categorias, autores, propriedades e usuários não têm histórico.

## Detalhes do Payload (conferir ao atualizar a versão)

- O autosave reescreve a última versão de autosave. Se ela for de outra pessoa, o hook a congela e
  uma versão nova é criada. Efeito: mais versões consumindo o limite de 50.
- Despublicar reescreve a última versão. O hook duplica antes, para a anterior ser preservada.
- As telas nativas não permitem coluna extra: `VersionsView.tsx` e `VersionView.tsx` envolvem as do
  Payload, importadas por caminho relativo em `node_modules` (o pacote não as exporta). Ao atualizar
  o Payload, rodar `npm run test:e2e -- version-author`.
- Elementos React do servidor devem ser copiados com `cloneElement`; copiar o objeto na mão derruba
  o `next dev`.

## Testes

- `tests/int/version-author.int.spec.ts`: regras de autoria.
- `tests/e2e/version-author.e2e.spec.ts`: telas do admin.

## Ambiente local

Desligar um campo ou plugin com o `next dev` ou os testes rodando faz o schema push perguntar
"Accept warnings and push schema to database? (y/N)"; sem terminal interativo, o processo trava.
E, depois de adicionar componentes do admin, rodar `npm run generate:importmap`.

## Atualizar um banco que já tem conteúdo

- A primeira versão dos cabeçalhos e rodapés existentes é criada no fim da migração
  `version_author`, e não na `header_footer_drafts`: a Local API só funciona quando todas as colunas
  do config já existem (antes disso a atualização falhava com
  `column _header_v.version_last_changed_by_id does not exist`). Uma migração futura que adicione
  campos a `header` ou `footer` precisa levar esse bloco junto.
- Testar migrações com banco vazio não basta: esse erro só aparece com linhas em `header`/`footer`.
- Banco mantido pelo `npm run dev` (linha `dev` em `payload_migrations`): o push não roda o
  preenchimento das migrações. Cabeçalho e rodapé que já existiam ficam como rascunho e somem do
  site até serem publicados no admin.
