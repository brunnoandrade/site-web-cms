# Digio: links da nova home convivendo com o site atual

Levantamento de 27/11/2026 em `https://www.digio.com.br/`. Cenário: **só a home** passa para o CMS; todas as outras páginas continuam no site atual.

**Atualização de 01/12/2026**: a página Crédito do Trabalhador passou para o CMS. Ao publicar fora do local, rodar a carga dela antes de `digio:links`, e a CDN precisa enviar `/credito-do-trabalhador/` ao app novo.

## Regras

- Links para o site atual são **absolutos** (`https://www.digio.com.br/...`): funcionam também no local e em HML, onde essas páginas não existem.
- Formato do site atual: páginas **sem barra final** (`/digioconta/` responde 308); blog e a capa da central de ajuda **com** barra; tópicos da ajuda sem barra.
- Endereço inexistente **não dá 404**: responde 307 para a home. Ao conferir um link, olhar o endereço final, não só o status.
- Âncoras da própria home (`#produtos`) e o logo (`/`) continuam relativos.

O mapa está em `src/endpoints/seed/digio-links.ts` (usado pelo `digio:home`). Em um CMS que já tem conteúdo: `npm run digio:links dry-run` e depois `npm run digio:links`. Só troca links provisórios (`/`, `#`, `https://wa.me/`, raiz das redes sociais, `/blog/`, `/central-de-ajuda/`); o que um editor digitou fica como está, e documento com rascunho pendente é pulado. Aplicado no CMS local em 27/11/2026.

## Destinos

| Item na nova home | Destino |
|---|---|
| Empréstimos, Empréstimo pessoal | `/emprestimo` |
| Cartão de crédito, Cartão e Conta, "Solicitar cartão" | `/digiocartao` |
| Conta digital, "Abrir conta" | `/digioconta` |
| Crédito do Trabalhador (menu "Pra você", rodapé) | `/credito-do-trabalhador/`, a **página do novo site** (relativo; `digio-credito-do-trabalhador.md`). `digio:links` também troca o endereço antigo do site atual |
| Botão do cabeçalho, card Crédito do Trabalhador e menu Simule > Crédito do Trabalhador | `consignadoprivado.digio.com.br` (UTM abaixo) |
| "Simular" do hero | `credito-trabalhador.digio.com.br` (UTM abaixo) |
| "Simular pelo WhatsApp" | `wa.me/551130038734` (número da página do Crédito do Trabalhador) |
| Consignado INSS e Público | `/consignado` (uma página para os dois) |
| Antecipação FGTS | `/emprestimo/antecipar-saque-aniversario-fgts` |
| Descontinho | `/descontinho` |
| Plano odontológico | `loja.odontoprev.com.br/parceiro/digio` |
| "Baixar o app", Chat app | `digio.onelink.me/E7Gt/59a9696e` (da página da Conta Digio) |
| Blog, "Ir para o Blog", "Ver tudo" (Aprenda) | `/blog/` |
| Menu Aprenda: empréstimos / cartão / conta | `/blog/emprestimos/`, `/central-de-ajuda/cartao-digio`, `/central-de-ajuda/conta-digio` |
| Central de Segurança | `/blog/seguranca/` (não há página de segurança) |
| Fraude Pix / Golpe consignado | `/blog/seguranca/golpe-com-pix/`, `/blog/seguranca/golpes-credito-consignado/` |
| Compra não reconhecida | `/central-de-ajuda/nao-reconheco-uma-compra` |
| Ajuda, Celular roubado, Meus Empréstimos, Seguros (menu Ajuda) | `/central-de-ajuda/` |
| Minha Conta / Meu Cartão | `/central-de-ajuda/conta-digio`, `/central-de-ajuda/cartao-digio` |
| Digio / Financeiro / Regulatório / Privacidade | `/conheca-o-digio`, `/informacoes`, `/politicas`, `/diretiva-de-privacidade` |
| Libras / Negociação | endereços do rodapé atual |
| Redes sociais | perfis do rodapé atual |

## UTMs e rastreio

Conferido em 27/11/2026 nas páginas, no código do site atual e no contêiner `GTM-536PM49` (o mesmo configurado na propriedade).

| Onde na nova home | `utm_source` | `utm_medium` | `utm_campaign` | Origem na home atual |
|---|---|---|---|---|
| Botão do cabeçalho, card e menu Simule (Crédito do Trabalhador) | `site` | `botao-header` | `consignado_privado` | botão do cabeçalho (inserido pelo GTM) e card de empréstimo |
| "Simular" do hero | `site` | `redirect` | `20260915-ct-web-banner` | banner do Crédito do Trabalhador |

- Os valores são os atuais, para os relatórios continuarem. Para separar a nova home, o marketing define nomes novos (card e menu Simule hoje caem em `botao-header`).
- Links para `www.digio.com.br` não levam UTM, como no site atual. O formulário do cartão envia ao backend os `utm_source`, `utm_medium`, `utm_campaign` e `utm_content` do endereço: UTM interna apareceria como campanha.
- UTM de entrada (anúncio que chega na home) não é repassada aos links. Não foi encontrado repasse no site atual; avaliar com o marketing.
- **App**: o link usado é o da página Conta Digio, com `c=site digioconta`, e atribui instalações a ela. O rodapé atual usa `pid=website-digio&c=website-digio-rodape-android` (e `-ios`). Marketing define a campanha da home; formato sugerido: `https://digio.onelink.me/E7Gt?pid=website-digio&c=website-digio-home&is_retargeting=true&af_force_deeplink=true&af_dp=digio%3A%2F%2F` (testar em Android, iOS e computador).

### Eventos da nova home

`src/components/Tracking/ClickEvents.tsx` (só no tenant `digio`, fora do preview; regra e testes em `src/lib/clickEvents.ts`) envia ao `dataLayer`, no formato do site atual: `{ event: 'eventTracking', category, action, label }`. O `label` é o texto em minúsculas, sem acentos e com hífens.

| Onde | `category` | `action` | `label` |
|---|---|---|---|
| Cabeçalho (botão, menus, categorias, itens) | `digio-menu` | `clique` | nome do item |
| Rodapé (links, redes, canais, grupos no celular) | `digio-footer` | `clique` | nome do item ou do canal |
| "Simular" do hero | `digio-home` | `banner` | título do simulador |
| Cards de produtos e carrossel | `digio-home` | `card` | título do card |
| Pergunta do FAQ | `digio-home` | `duvida` | a pergunta |
| "Ir para o Blog" | `digio-home` | `clique` | `veja-todas-postagens` |
| Demais links da página | `digio-home` (outras páginas: `digio-<caminho>`) | `clique` | texto do link ou título do post |

O logo não gera evento. Em um componente novo, `data-track-label`, `data-track-action`, `data-track-slot` e `data-track-ignore` ajustam o que o texto sozinho não diz.

Durante o clique, o elemento recebe o id que o GTM espera: `btn_fgts_header` (`btn_fgts_header_mobile` abaixo de 900px), `banner-item-3` ("Simular" do hero) e `banner-item-5` (card Consignado INSS). Os dois primeiros dependem de o link continuar em `consignadoprivado.digio.com.br`. O id não fica na página porque um script do GTM muda o estilo de `#btn_fgts_header`.

Conferido em 27/11/2026 no navegador, a 1280 e 390px, com o contêiner real e todo envio bloqueado (o rastreio continua desligado no local). O GTM disparou: `web_interaction_menu`, `web_footer`, `web_banner`, `web_btn` (card), `web_duvidas`, `web_outbound_links`, `click_btn_ct_header`, `btn_fgts_header_mobile`, `click_banner_ct_home`, `click_banner_inss_home`.

### Ajustes que dependem de quem administra o GTM

- Não disparam na nova home, por dependerem de textos ou classes antigas: `site_tap_home_saiba_mais`, `site_tap_home_ative_conta`, `site_tap_home_ver_descontos`, `site_tap_home_veja_postagens`, `home_banner_clique` e o `web_btn` `blog-…`.
- O parâmetro `menu` de `web_interaction_menu` e `web_footer` chega vazio: o GTM o calcula a partir dos nomes dos itens antigos.
- O parâmetro `btn` dos cards leva o texto inteiro do card (o GTM lê o texto clicado; o GA4 corta em 100 caracteres). Usar a variável `label`.
- Tags de HTML do carrossel antigo rodam em `/` e geram erro no console (`Cannot read properties of null (reading 'style')`): pausar.

## Sem destino no site atual (continuam em `/`)

Seguro Prestamista (só existe a página de sorteios), Assistências, atalho "Seguros e Assistências", Acessibilidade e Mapa do site. Decidir: esconder os itens ou informar o endereço.

## No site atual e ainda fora da nova home

- Menu: Digio One (`/cartao-digio-one`), Grana Extra (`/emprestimo/grana-extra`), Pix (`/pix`), CDB (`/cdb`), Indicar amigos (`/indique-amigos`), Negocie (`/negocie`), Cidadania Financeira, Trabalhe Conosco, Cotação do dólar.
- Rodapé: Carteiras digitais, Imprensa (`/conheca-imprensa`), Ouvidoria (`/ouvidoria`), SAC digital, atendimento ao RH.
- **Informações úteis (conferir obrigação com o jurídico)**: Código de Defesa do Consumidor, correspondentes bancários (PDF), Portal do Consumidor, PROCONS, tarifas (PDF), termos do site (PDF hoje em `static-uat`), canal de denúncias, código de conduta (PDF), sorteios, consultas Febraban e ABBC.
- Não usar: `/emprestimopessoal/login` ("Ambiente Desativado"), `/quem-indica-amigo-e` e `/digiocashback` (redirecionam para a home).

## Antes de publicar

- **Busca**: aponta para `/search/`, que no site atual redireciona para a home. A busca do blog atual usa `?termos=`, e a caixa envia `?q=`. Desligar a busca no bloco ou ajustar o código.
- **Cards do blog**: são os posts do CMS, com links `/blog/<categoria>/<post>/` que o WordPress vai responder. Rodar `npm run blog:migrate tenant=digio` e despublicar os 3 posts de exemplo do seed (os endereços deles não existem no site atual). Post novo no WordPress só aparece na home após nova migração.
- **CDN**: enviar ao app novo só `/` e os arquivos dele (`/_next/`, `/brand/`, `/fonts/`, favicon). O site atual também é Next.js e usa `/_next/`: as regras precisam separar os dois (por exemplo, `assetPrefix` no app novo, que não cobre `/_next/image`). Resolver com a infra; nada foi mudado no código.
- **UTMs, app e eventos**: pendências na seção abaixo.
- **Link "Saber mais" do aviso legal** (CMS local): aponta para `/` (apontava para a página de teste `componentes`, removida em 27/11/2026).
- **Divergências com o rodapé atual**: endereço (atual: Avenida Alphaville, 779, 9º andar; novo: Alameda Xingu, 512, 7º andar) e horário de Empréstimos (atual: 8h às 20h; novo: 8h às 22h).
- A virada em ondas (`virada.md`) previa a home por último; este cenário a antecipa.

## Itens sem página conhecida (30/12/2026)

A confirmar com o negócio; até lá:

| Item | Destino provisório |
|---|---|
| Teatro Bradesco, Cinemark, Tag Veloe (carrossel) | `/digiocartao` |
| Seguro Prestamista, Assistências, Acessibilidade, Mapa do site (rodapé) | home do site atual |
| "Ver condições", "Clique aqui" (RH), "Outras dúvidas" | `/central-de-ajuda/` |
| Chat do SAC | app (`digio.onelink.me`) |

`digio:links` não troca o que a página já tem de endereço digitado; na página de crédito, rodar `digio:credit` (sobrescreve a página) ou editar no admin.

## Cards do blog (30/12/2026)

Enquanto o blog estiver no site atual, o bloco "Posts do blog" (estilo Editorial) usa o campo "Endereço do blog atual": o card abre `<endereço>/<categoria>/<post>/`. Só funciona para post que existe no WordPress com a mesma categoria e slug. Na virada do blog, esvaziar o campo na home e na página de crédito.

## Só a home e o Crédito do Trabalhador vêm do CMS (30/12/2026)

Em produção, **todas as outras telas são as do site atual**, mesmo as que já existem no CMS. A CDN envia ao app novo só `/`, `/credito-do-trabalhador/` e os arquivos que elas usam (`/_next/`, `/api/`, `/brand/`, mídia). Nessas duas páginas:

- link para outra tela é absoluto (`https://www.digio.com.br/...`);
- cards do blog: campo "Endereço do blog atual" do bloco "Posts do blog";
- sugestões da busca: campo "Endereço da central de ajuda atual" da barra de atalhos (`/central-de-ajuda/<tema>/<pergunta>`, sem barra final);
- resposta do FAQ com pergunta equivalente na central: link para a página dela. Sem equivalente: "O que é o Digio?" (já leva a "Conheça o Digio"), "O Digio é confiável?", "Meu empregador fica sabendo do empréstimo?", "O Digio pede senha ou código por telefone?", "Como falar com o Digio?" e as perguntas do Crédito do Trabalhador.
