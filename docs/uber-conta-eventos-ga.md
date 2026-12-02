# Eventos de GA do site atual do Uber Conta

Fonte: contêiner GTM `GTM-PFPD9ZJ` servido por ubercontabrasil.com.br (lido em 2026-12-02). O código do site (Nuxt) só carrega o GTM e **não faz `dataLayer.push` de evento próprio**: todos os eventos nascem de tags e gatilhos configurados dentro do GTM (cliques, visualizações de página e envios).

- GA4: `G-JQSS4HZP2J` (eventos de abertura de conta) e `G-9Z8GPM38GZ`. Há também uma tag legada UA (`UA-179344756-1`) e uma tag Insider (`INSIDER`).
- O parâmetro `button_click_info` acompanha os eventos `quero_abrir_conta*`.
- Como o novo site usa o mesmo GTM (`docs/seo.md`, `docs/virada.md`), os gatilhos do contêiner (seletor CSS, texto, URL) precisam continuar casando com o novo HTML. Conferir na virada.

## Padrão de nomes

`<pagina>_<acao>_<elemento>`, com `tap` para clique e `view` para visualização da página.

| Padrão | Exemplos |
| --- | --- |
| `<pagina>_view` | `home_view`, `cartao_view`, `cashback_view`, `cdb_view`, `conta_digital_view`, `cred_pe_view`, `cred_rpd_view`, `desct_view`, `fgts_view`, `info_finan_view`, `km_vantagens_view`, `seg_cel_view`, `uber_chip_view`, `ajuda_view`, `deb_veicu_digital_view`, `tag_veloe_digital_view` |
| `<pagina>_tap_btn_*` (CTAs da página) | `cartao_tap_btn_conhecer`, `cartao_tap_btn_ir_app`, `cdb_tap_btn_investir`, `fgts_tap_btn_contratar_wpp`, `tag_veloe_tap_btn_pedir_tag`, `uber_chip_tap_btn_contratar_agora` |
| `<pagina>_faq_tap_card_*` e `<pagina>_faq_tap_text_out_duv` | `pix_faq_tap_card_cad_chave_pix`, `fgts_faq_tap_card_ante`, `home_faq_tap_text_out_duv` |
| `<pagina>_blog_tap_btn_ir_blog` | `pix_blog_tap_btn_ir_blog`, `cdb_blog_tap_btn_ir_blog` |
| `menu_tap_*` | `menu_tap_logo_uber_conta`, `menu_tap_btn_abrir_conta`, `menu_tap_text_cartao` |
| `footer_tap_*` | `footer_tap_text_pix`, `footer_tap_btn_dwnld_google_play` |
| `home_*` | `home_tap_card_1..3`, `home_solu_tap_card_*`, `home_ep_tap_card_*`, `home_tap_btn_aproveitar_solu` |
| `info_finan_tap_btn_*_acessar` | `info_finan_tap_btn_cdb_acessar`, `info_finan_tap_btn_tarif_prat_acessar` |
| `ajuda_tap_card_*` | `ajuda_tap_card_pix`, `ajuda_tap_card_uber_conta`, `ajuda_tap_btn_ir_app` |
| `pergunta_*` (perguntas da ajuda por grupo, numeradas) | `pergunta_home_01..08`, `pergunta_abrir_conta_01..09`, `pergunta_cliente_02..10`, `pergunta_usar_app_01..09` |
| `botao_*` | `botao_home_ajuda`, `botao_perguntas_abrir_minha_conta`, `botao_perguntas_ja_sou_cliente` |
| Conversão e lojas | `quero_abrir_conta`, `quero_abrir_conta_header`, `quero_abrir_conta_cta_1`, `quero_abrir_conta_cta_3`, `open_account`, `open_account_sem`, `clique_loja_app_store`, `clique_loja_google_play` |
| Promoção | `lp_promo_btn_participar`, `lp_promo_btn_cadastre-se`, `lp_promo_btn_login_continuar`, `lp_promo_btn_minha_participacao`, `lp_promo_sucesso` |
| Outros | `404_tap_btn_pag_ini`, `sobre_tap_btn_*`, `renegocie_wpp_tap_card_uber_conta` |

Páginas de produto cobertas (prefixo): `cartao`, `cashback`, `cdb`, `conta_digital`, `cred_pe`, `cred_rpd`, `deb_veicu`, `desct`, `fgts`, `km_vantagens`, `pix`, `seg_cel`, `tag_veloe`, `uber_chip`.

Para a lista completa, extrair `vtp_eventName` do `gtm.js?id=GTM-PFPD9ZJ`.

## Como os gatilhos reconhecem cada clique (para o site novo)

Lido do mesmo contêiner (590 tags, 305 regras). Nenhum evento tem nome no `dataLayer`: o GTM escuta o clique (`gtm.click`, `gtm.linkClick`) e decide pelo **HTML do elemento** e pelo **caminho da página** (sem barra final, como a política do Uber).

- **Id do elemento** (maioria): `hero-button`, `header-button`, `header-logo`, `acquire-button`, `blog-button`, `related-button`, `faq-button`, `partner-button`, `talk-button`, `solutions-button`, `increase-button`, `search`, `menu`, `category-link-<slug>` (uber-conta, conta-digital, pix, emprestimos, cartao, solucoes, beneficios), `documents-dropdown-button`, e os numerados `faq-item-N`, `shortcut-item-N`, `solution-item-N`, `lending-item-N`, `divider-button-N`, `documents-item-button-N`.
- **Texto do elemento**: `quero_abrir_conta` ("Quero Abrir Minha Conta"), `botao_home_ajuda` ("Ajuda"), as `pergunta_*` (texto exato da pergunta), `menu_tap_text_*`/`footer_tap_text_*` (texto do link, com `menu` no id ou classe `nav-link link`).
- **Classe**: `btn btn-blue text-resize-btn` (`quero_abrir_conta_header`), `nav-link link` (rodapé).
- **URL do link**: `clique_loja_google_play` (`g-play`), `clique_loja_app_store`.
- **Página**: `*_view` dispara em `gtm.js` com o caminho (`/`, `/pix`, `/cartao`…). `lp_promo_sucesso` em `/cadastro/sucesso` (mudança de histórico).

## Como o site novo atende (2026-12-02)

Só o tenant `uber-conta`. O contêiner e os nomes de evento são os do site atual: o marketing não precisa mexer no GTM.

| Onde | Como | Código |
| --- | --- | --- |
| Cabeçalho (`header-logo`, `header-button`, `menu-N`, `menu-N-subitem-N`, `mobile-menu-…`) | ids fixos no HTML, como no original | `layouts/uber-conta/Header.client.tsx` (`CMSLink` ganhou a prop `id`) |
| Rodapé (classe `nav-link link`, `nav-link` nos selos) | classe emprestada só durante o clique (a classe tem de ser exatamente essa, e o estilo é Tailwind) | `components/Tracking/UberClickIds.tsx` |
| Blocos compartilhados com a Digio (hero, passos, blog, FAQ, cards, documentos, central, sobre) | id emprestado só durante o clique, pela âncora do bloco e pela ordem do item; o HTML dos blocos não muda | `lib/uberClickIds.ts` (regras e testes) |
| 404 | texto "Ir para página inicial" (só no Uber) | `[tenant]/not-found.tsx` |
| `*_view` | já funcionam: dependem só do caminho (sem barra final) | |

Marcadores no HTML compartilhado (atributos inertes, sem efeito na Digio): `data-hero` nos heros e `data-anchor` no wrapper da âncora do bloco (`RenderBlocks`).

**Atenção ao editar o conteúdo.** Como no site atual, o id depende da posição: reordenar as perguntas do FAQ, os cards ou os documentos muda o evento (`faq-item-N`, `shortcut-item-N`, `documents-item-button-N`), e trocar o texto de um item de menu ou do rodapé deixa de casar (o GTM compara o texto exato, com maiúsculas). Os blocos têm de manter as âncoras `contratar`, `blog`, `ajuda`, `relacionadas`, `aumente`, `atalhos`, `emprestimo`, `solucoes`, `documentos`, `parceria`, `contato`.

**Informações financeiras.** O GTM espera `documents-item-button-76` a `-86`; o site atual hoje serve `-109` a `-119` (os ids do Strapi mudaram), então esses 11 eventos **não disparam lá**. No site novo foram ligados aos ids do GTM (76 a 86): voltam a disparar.

### Conferência (navegador local, 1440px e menus também a 390px)

Cada elemento clicável de 18 páginas foi clicado e o que o GTM enxerga (id, classe, texto, link, caminho) foi comparado com os 295 gatilhos do contêiner: **207 de 233 gatilhos de clique casam, mais os 18 do menu (desktop e celular) conferidos à parte, o 404 e os 17 `*_view`**. Depois dos cliques o DOM fica idêntico ao de antes (nenhum id ou classe sobrando).

**Não cobertos, de propósito (já não existem no site atual):** `pergunta_home_01` a `05` (textos "Google Pay disponível" etc. não estão mais na home), `clique_loja_app_store`/`_google_play` (nenhum link atual tem `app-store`/`g-play` no endereço), `quero_abrir_conta*` (texto e classe antigos). **Fora do site:** `lp_promo_*` (landing de promoção), `open_account*` (vêm do app), `pergunta_cliente_*`, `pergunta_abrir_conta_*`, `pergunta_usar_app_*` e `pergunta_home_06` a `08` (páginas de `/conheca-uber-conta/`, que hoje redireciona), `INSIDER`.

**Pendente para a virada:** conferir no GA4 em tempo real, no domínio real (o `home_view` exige `ubercontabrasil.com.br` no host).

## Decisão: perfil por tenant agora, perfil padrão depois

Uber e Digio têm código próprio de rastreio de cliques (`lib/uberClickIds.ts` e `lib/clickEvents.ts`) porque cada um tem um GTM legado, em produção, que espera ids e eventos específicos. Isso é exigência da virada, não um padrão para tenants novos.

Para uma propriedade ou landing nova, o plano é um **perfil `padrão`**: um evento único no `dataLayer` (por exemplo `site_click`, com `tenant`, `page`, `section`, `component`, `label`, `position` e `href`), derivado da âncora, do tipo e da posição do bloco, com um campo opcional "Nome do evento" no CMS. O marketing configura um gatilho e uma tag GA4 uma só vez. Os perfis legados passariam a ser escolhidos por um campo do tenant (hoje é um `if` no `[tenant]/layout.tsx`) e seriam apagados quando o marketing migrar o GTM.

**Ainda não implementado, de propósito:** só vale quando houver a primeira propriedade ou landing nova, e o esquema de evento precisa ser validado com o marketing antes. Até lá, o código atual é isolado por tenant e fácil de trocar.
