# Migração do blog (WordPress → Payload)

Script: [scripts/migrate-wordpress.ts](../scripts/migrate-wordpress.ts). A lógica fica em [src/wordpress/](../src/wordpress/).

## Como rodar

```bash
# Simulação: lê e converte tudo, não grava nada (recomendado antes de cada execução)
npm run blog:migrate tenant=digio dry-run

# Teste com os N posts mais antigos
npm run blog:migrate tenant=digio limit=20

# Teste com os N posts mais recentes
npm run blog:migrate tenant=digio latest=10

# Migração completa
npm run blog:migrate tenant=digio

# Reprocessar mesmo o que não mudou no WordPress (por exemplo, depois de melhorar o conversor)
npm run blog:migrate tenant=digio force
```

Opções: `source=<url do blog>` (padrão `https://www.digio.com.br/blog`, ou a variável `WP_BLOG_URL`), `limit=N`, `latest=N`, `dry-run` e `force`.

- **Bloqueio do site atual:** em 30/12/2026, uma simulação com `latest=10` rodou e, minutos depois, `www.digio.com.br/blog` passou a responder 403 "Access Denied" (página HTML) à mesma máquina, ainda bloqueada 5 minutos depois. Antes da carga completa, pedir à infra a liberação do IP que vai rodar a migração.
- **Pode rodar quantas vezes quiser.** Categorias, autores e posts são reconhecidos pelo ID do WordPress, e imagens pela URL de origem. Um post que não mudou no WordPress desde a última execução é pulado: nada é baixado de novo e nenhuma versão nova é criada.
- **Cache do site:** ao terminar, o script avisa o site para atualizar o cache.

## Pelo admin (botão)

Na lista de **Posts** (`/admin/collections/posts`), usuários root veem, com a propriedade Digio selecionada no seletor, o painel "Migração do blog (WordPress)", acima da tabela. Não há variável de ambiente nova: o botão usa o mesmo `WP_BLOG_URL` do script e grava sempre na propriedade `digio`.

- **Simular:** lê e converte tudo, não grava nada. **Migrar:** grava (pede confirmação). "Reprocessar" equivale a `force`.
- Roda em segundo plano no próprio servidor do CMS: o painel mostra a situação e o registro ao vivo (atualiza a cada 3s). A última execução fica guardada na coleção `blog-migrations`, que não tem tela no admin (`admin.hidden`): só o painel a mostra.
- Só uma execução por vez. Se o servidor reiniciar no meio, a execução aparece como "interrompida" e basta rodar de novo (nada é duplicado).
- Código: [BlogMigrations](../src/collections/BlogMigrations/index.ts) (endpoints `/api/blog-migrations/start` e `/status`), [run.ts](../src/wordpress/run.ts) e o painel em [BlogMigration](../src/components/admin/BlogMigration/index.tsx). Script e botão usam a mesma função (`migrateWordPress`).
- **Cuidado depois da virada:** rodar de novo sobrescreve, nos posts alterados no WordPress, as edições feitas no CMS. Com o botão sempre disponível para usuários root, essa é a única proteção (a confirmação). Se isso for um risco em PRD, o botão precisa de um desligamento (por exemplo, uma opção na propriedade).

## O que é migrado

| Dado | De onde vem | Observação |
|---|---|---|
| Posts publicados | `/wp-json/wp/v2/posts` (público) | título, slug, conteúdo, data de publicação |
| Categoria | categoria embutida no post (`_embed`) | a API de categorias exige login no WordPress (plugin DRA); a categoria do post define a URL `/blog/<categoria>/<slug>/` |
| Autor | autor embutido no post | ver "Autores" abaixo |
| SEO: título, descrição e imagem | `<head>` da página publicada de cada post | a API não traz os dados de SEO (não há campos do Yoast) |
| Imagem de destaque | `og:image` da página | usada como imagem do topo e imagem de SEO |
| Imagens do conteúdo | `<img>` do conteúdo | enviadas para o storage, na pasta da propriedade |

## Conversão do conteúdo

- **Formatação do Word:** o HTML colado do Word (`<span class="TextRun">`…) é limpo.
- **Links internos:** links para o próprio site viram caminhos relativos (`/blog/noticias/x/`). Como as URLs são as mesmas, continuam funcionando.
- **Imagens:** saem de dentro de parágrafos e de links para o próprio arquivo, porque o editor trata imagem como bloco.
- **Tabelas:** são mantidas. O recurso de tabela do editor ainda é marcado como experimental pelo Payload.
- **Vídeos do YouTube:** viram um link para o vídeo, porque ainda não há bloco de vídeo.
- **Verificação de perda:** para cada post, o script compara itens de lista, imagens, tabelas, títulos e links antes e depois da conversão. Qualquer perda aparece no relatório, e o comando termina com erro.

## URLs

A URL nova é comparada com a URL do post no WordPress. Se forem diferentes, o script lista a diferença no relatório (`urlChanges`); como o CMS não tem redirects, a URL antiga precisa ser tratada na CDN. Nos 518 posts atuais, as URLs são todas iguais.

Se um post trocar de slug ou de categoria no WordPress entre duas execuções, o post é atualizado e o endereço antigo deixa de existir, sem redirect (o CMS não tem redirects): conferir com `validate-urls` e tratar na CDN.

## Resultado da simulação completa (25/09/2026)

518 posts, 0 erros, 0 perdas de conteúdo, 0 URLs diferentes, 650 imagens, 41 vídeos convertidos em link. Tempo: cerca de 1min30 sem baixar imagens.

## Inventário e pendências (01/12/2026)

Leitura das 6 páginas da API (sem rodar o script): 518 posts, IDs e slugs únicos, todos com uma categoria e URL no padrão `/blog/<categoria>/<slug>/`. Categorias: salvando-grana 303, meu-digio 62, emprestimos 51, games 50, seguranca 34, noticias 18. 215 imagens únicas no corpo, 41 iframes, 105 tabelas, nenhum post com `featured_media` (o destaque vem do `og:image`). Post mais novo de 04/11/2026; há edições em 01/12/2026.

Resolver antes da carga completa:

1. **Imagens com endereço de VPN:** o post `celular-com-nfc` tem 4 imagens em `vpn.digio.com.br/proxy/.../https/www.digio.com.br/...`, inacessíveis de fora; o post inteiro falharia. As originais em `www.digio.com.br` respondem (2 das 4 testadas): o conversor precisa reescrever o endereço, ou o post é corrigido no WordPress.
2. **FAQPage (resolvido):** 66 posts trazem JSON-LD `FAQPage` em `<script>` dentro do conteúdo. As perguntas são lidas antes da conversão ([faq.ts](../src/wordpress/faq.ts)) e gravadas no campo "Perguntas frequentes (SEO)" do post, que gera o `FAQPage` da página; bloco JSON-LD ilegível aparece no relatório como perda. Posts migrados antes disso precisam de `force`.
3. **Falha ao ler o SEO:** se a página do post responder erro (4xx, ou 5xx após 3 tentativas), o post é gravado sem SEO e sem destaque, sem aviso, e é pulado na execução seguinte (só `force` refaz).
4. **Nova execução:** post modificado no WordPress (ou qualquer um, com `force`) sobrescreve ajustes feitos no CMS; post apagado no WordPress continua no CMS.

## Rodar em HML ou PRD

- A imagem de produção (Next standalone) não leva os scripts: rodar fora do container do app, em um job pontual (pipeline ou máquina com acesso ao banco e ao storage), com as variáveis do ambiente de destino.
- Usar `NODE_ENV=production`: sem isso o Payload sincroniza o schema (push) direto no banco do ambiente.

## Decisões

1. **Autores (decidido em 25/09/2026):** os posts assinados por "Usuário de serviço ADM via cofre" (conta de sistema) são migrados como **"Digio"** (`DEFAULT_AUTHOR_OVERRIDES` em [migrate.ts](../src/wordpress/migrate.ts)).
2. **Vídeos (decidido em 25/09/2026):** os 41 vídeos do YouTube ficam como link. Um bloco de vídeo pode ser criado depois, se necessário.
3. **Migração completa:** por enquanto o ambiente é só local, com 20 posts migrados para teste. A migração dos 518 é feita quando houver um ambiente real (a simulação completa já passou sem erros).
4. **Arquivos do WordPress:** links para `wp-content` (PDFs etc.) que sobrarem no conteúdo aparecem no relatório. Eles precisam ser importados ou substituídos antes de desligar o WordPress.
