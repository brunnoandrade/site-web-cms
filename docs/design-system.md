# Design system do site

Cada propriedade tem um tema (`src/lib/themes.ts`) sobre os mesmos blocos. As seções "Design system da Digio" valem para o tema `digio`; as demais descrevem a base compartilhada.

## Isolamento entre temas (regra obrigatória)

Cada propriedade tem o seu tema. Uma mudança no visual de uma **não pode alterar nenhuma outra**. Blocos, heros, componentes e `globals.css` são compartilhados no código, e o tema é escolhido separadamente do layout de cabeçalho e rodapé. Nas Páginas, cada tema só oferece os seus blocos ("Blocos por tema", abaixo).

Para mudar o visual de uma propriedade:

| O que mudar | Como fazer |
|---|---|
| Cor, canto, medida | variável no preset da propriedade (`lib/themes.ts`). Se o componente ainda tem um valor fixo, trocar por `var(--nome, <valor atual>)`: sem a variável, nada muda |
| Classe (texto, espaçamento) | manter a classe atual e acrescentar a da propriedade atrás da variante dela: `lg:text-[3rem] digio:ds-display-4` |
| Regra de CSS | seletor começando por `[data-theme='<tema>']` |

Não fazer:

- alterar o valor padrão em `globals.css` (`@theme` e `:root`), em `buttonVariants.ts` ou o valor depois da vírgula de um `var()`;
- trocar um valor de um bloco compartilhado por um token de uma propriedade;
- usar `--ds-*` fora do preset da Digio ou `ds-*` sem a variante `digio:`.

`src/lib/themeIsolation.test.ts` confere as regras do `digio.css`, o uso dos tokens e das classes. Ele não detecta mudança em valor padrão: para isso, revisar o diff e conferir as outras propriedades no navegador.

## Blocos por tema

A gaveta **Adicionar Layout** das Páginas lista só os blocos do tema da propriedade da página (campo **Tema visual**), ao criar e ao editar; salvar com um bloco de outro tema dá erro de validação. A lista fica em `src/blocks/themeBlocks.ts`.

| Tema | Blocos |
|---|---|
| `digio` | Barra de atalhos, Cards de destaque, Vídeo com passos, Carrossel de cards, App (foto e benefícios), Banner de destaque, Vantagens e condições, Texto com foto larga, Passos numerados, Foto com atendimento, Imagem e texto (abas), Canais de atendimento, Posts do blog, Perguntas em abas, Chamada final |
| `uber-conta` | Cards, Depoimentos, Posts do blog, Mídia, Perguntas frequentes, Passo a passo, Imagem com texto, Contatos, Lista de documentos, Apresentação com vídeo, Foto com destaques, Linha do tempo |

Os nomes são os mesmos do catálogo (abaixo), e a ordem da gaveta é a dele: a do primeiro uso nas páginas publicadas, a partir da home. A ordem é fixa, definida no campo `layout` de `collections/Pages`; ao reordenar uma home, ajustar lá. Nomes curtos (até cerca de 22 caracteres) não são cortados no cartão.

Bloco ou tema novo precisa entrar na lista (`themeBlocks.test.ts` falha se um bloco ficar de fora). O filtro vale para as Páginas e o campo hero não é filtrado.

## Catálogo no admin

A tela **Design System** (`/admin/design-system`, no menu lateral, o último item do grupo Plataforma) lista as propriedades do usuário em uma tabela com busca, no padrão das outras listagens; ao escolher uma (`?propriedade=<id>`; "Ver documentação do tema", na aba Aparência da propriedade, já abre a dela), mostra **o que ela usa hoje**, com o tema dela. Com uma propriedade aberta, o seletor de propriedade do menu acompanha: abrir a tela seleciona a propriedade nele e escolher outra troca o design system. Para voltar à lista, use "Design System" na trilha do topo ou no menu. É só leitura e aberta a todos os usuários da propriedade. Tudo o que demora mostra um indicador de carregamento: a abertura de uma propriedade, o catálogo, o exemplo ao vivo e as miniaturas.

| Grupo | O que mostra |
|---|---|
| Exemplos → Blocos | Como a gaveta "Adicionar Layout": busca e grade com miniatura e nome. Cabeçalho, hero, cada bloco em uso, rodapé e a central de ajuda, com as variações em uso; o exemplo aberto é ao vivo, em 375, 768 ou 1280px |
| Fundamentos | Cores (com inspeção), tipografia, cantos e ícones |
| Componentes base | Botões (estados e tamanhos) |

### O iframe é do próprio host do admin

O catálogo roda num iframe (isola o CSS do site do CSS do admin), mas **servido pelo host do admin**, na mesma origem: `/design-system-frame/<propriedade>[/<exemplo>]`. O `proxy.ts` reescreve esse caminho para `[tenant]/preview-design-system/`, responde 404 na instância `web` (`APP_ROLE`) e fora do `ADMIN_HOST`, e envia `frame-ancestors 'self'`. Assim não depende do domínio da propriedade, não precisa de link assinado nem de cookie de draft entre hosts, e funciona com o site público fora do ar.

As duas páginas do catálogo (`preview-design-system` e `[sample]`) precisam de `export const dynamic = 'force-dynamic'`: a regra de acesso lê a sessão do admin (`headers()`), e o ISR do `[tenant]` não permite isso. Sem a linha, o build de produção responde 500 com `DYNAMIC_SERVER_USAGE` (o `next dev` não reproduz).

Quem abre: usuário logado no admin que tenha algum papel na propriedade (ou `root`), checado por `canOpenDesignSystem` com a sessão do admin; o draft mode continua valendo só para o script das miniaturas. Teste com `curl`: o cookie do admin só vale com `Sec-Fetch-Site: same-origin`, que o navegador envia e o `curl` não (`-H 'Sec-Fetch-Site: same-origin'`). O Hand Talk não carrega dentro de iframe.

### Miniaturas

Os cartões usam **imagens** (WebP de 480px em `public/brand/design-system/<propriedade>/`), para a galeria abrir sem renderizar páginas; só o exemplo aberto é ao vivo. Elas não se atualizam sozinhas: quando mudar a home, o cabeçalho, o rodapé, a central de ajuda ou o visual de um bloco, com o app no ar rode `npm run design-system:thumbs` (ou `tenant=digio`) e versione os arquivos. O índice é `lib/designSystem/thumbnails.json`; os nomes **não dependem do banco**: `own-<slug da página>-<tipo do bloco>-<n>` (o n-ésimo bloco daquele tipo na página, ex. `own-home-quickLinks-0`) e `own-<slug da página>-hero`, então as imagens versionadas casam em qualquer máquina e sobrevivem a mover um bloco na página. Só mudar o slug da página, ou o tipo ou a quantidade de blocos de um tipo, pede rodar o comando de novo; amostra sem imagem aparece como "Sem miniatura". Todas as imagens mostram a versão de computador (1280px), inclusive a de faixas finas como a Barra de atalhos.

A gaveta **Adicionar Layout** das Páginas usa o mesmo comando: uma imagem 3:2 por bloco em `public/brand/design-system/blocks/`, tirada de uma página publicada que o usa (a Digio tem preferência), ligada ao bloco por `withThumbnail` (`lib/designSystem/blockThumbnails.ts`). Bloco oferecido a mais de um tema (hoje só Posts do blog, `archive`) tem uma imagem por tema (`blocks/` para o primeiro, `blocks-<tema>/` para os demais): como o Payload aceita um endereço fixo por bloco, o dele aponta para `/api/block-thumbnail/<bloco>`, que responde com a imagem da propriedade selecionada no admin (cookie `payload-tenant`), sem cache. A rota envia o arquivo em vez de redirecionar: com redirecionamento, o navegador reaproveita a imagem do outro tema enquanto o admin fica aberto. Para refazer só um bloco: `npm run design-system:thumbs block=archive`. Bloco novo precisa de um nome em `examples.ts` e de uma página publicada que o use; sem isso, fica o desenho padrão do Payload. Depois de gerar, reinicie o app se a gaveta ainda mostrar o anterior.

Nas Páginas, o campo **Estilo** dos blocos Cards, Imagem com texto e Posts do blog mostra um cartão com imagem para cada opção (`components/admin/StylePicker`, ligado por `withStylePictures`). As imagens ficam em `public/brand/design-system/styles/`, saem do mesmo comando e vêm da primeira página publicada que usa o estilo (a Digio tem preferência): como Posts do blog é compartilhado, cada estilo dele aparece com o tema de quem o usa. Estilo novo precisa de uma página publicada que o use e de rodar o comando (sem imagem, o cartão mostra "Sem miniatura", e `blockThumbnails.test.ts` falha); bloco novo com estilos entra em `styledBlocks`.

Os exemplos saem do conteúdo publicado: **todas as páginas publicadas** da propriedade (na Digio, só a `home`: `homeOnly` em `inUse`), o cabeçalho, o rodapé e a central de ajuda. A tela não informa a origem. Bloco que deixa de ser usado sai do catálogo; estilo ou fundo diferente de um bloco, e cada formato de hero, vira uma variação (`lib/designSystem/examples.ts`). Não há conteúdo inventado.

Na Digio, `inUse` (`lib/designSystem/components.ts`) lista à mão os botões em uso (variantes `accent`, `outline`, `inverse` e `secondary`; tamanhos `sm`, `default` e `lg`): **atualizar quando um bloco passar a usar outro**. Os ícones são os escolhidos na home, no cabeçalho e nos temas da ajuda.

| Parte | Onde |
|---|---|
| Tela do admin, com o iframe | `components/admin/DesignSystem` |
| Catálogo, com o CSS e as fontes do site | `app/(frontend)/[tenant]/preview-design-system` e `components/DesignSystem` |
| Endereço do iframe e regra de acesso | `lib/designSystem/frame.ts` (rota), `lib/designSystem/access.ts` (quem abre) e o ramo `design-system-frame` do `proxy.ts` |
| Tokens e estilos | `lib/designSystem/catalog.ts` (cor nova em `globals.css` precisa entrar; `catalog.test.ts` falha se faltar) |
| Botões e fundos atrás deles | `lib/designSystem/components.ts` (variante nova quebra a checagem de tipos) |

A rota do site só existe em draft mode, aberta pelo mesmo link assinado do preview. Hover, pressionado e foco aparecem parados porque o catálogo copia, só na própria tela, as regras CSS desses estados para o atributo `data-force` (`lib/designSystem/forcedStates.ts`).

O preset do Uber Conta não define as cores semânticas (`--foreground`, `--primary`, `--secondary`...): o catálogo as mostra com o valor da base, marinho.

## Design system da Digio

Fonte: arquivo do Figma "Design System (Digio)", exportado em 26/11/2026. **Vale o design system**: ele substitui as cores medidas nas capturas da home.

| Camada | Onde | Conteúdo |
|---|---|---|
| Tokens | `src/lib/digioTokens.ts` | Cores `--ds-color1..6-100..900` e `--ds-gray-50..900` |
| Tema | `src/lib/themes.ts`, preset `digio` | Inclui os tokens e liga a eles os nomes usados nos blocos (`navy-900`, `brand-blue`...), os semânticos (`--primary`, `--border`...), o botão primário e as cores de componentes |
| Texto e regras | `src/app/(frontend)/digio.css` | Variante `digio:`, estilos `ds-display-3`, `ds-display-4`, `ds-heading-2/3/4` e regras com `[data-theme='digio']` |

Regra: valor novo da Digio não é escrito em hexadecimal no componente; vai para o tema.

### Cores

| Família | Tom base | Papel | Nome no código |
|---|---|---|---|
| color1 (azul) | 500 `#2E5EF4`, 800 `#122662` | destaque; texto e seções escuras | `brand-blue`, `navy-*` |
| color2 (vermelho) | 500 `#CC092F` | primária | `primary`, botão `accent` |
| color3 (âmbar) | 500 `#F8B019` | alerta | `warning` |
| color4 (verde) | 500 `#A6CE39` | sucesso | `success` |
| color5 (turquesa) | 500 `#33EDE2` | informação; hover de link em fundo escuro | `turquoise-400`, `accent` |
| color6 (vermelho vivo) | 500 `#CF0E0E` | erro | `destructive`, `error` |
| gray | 50 `#F5F6F7`, 100 `#EEEEF1`, 200 `#CBCDD6` | fundos claros e bordas | `lilac-50`, `lilac-100`, `line` |

### Texto

Montserrat; texto corrido em Medium (500) na cor color1/800. Títulos em Medium, com o destaque em Bold. Tamanhos (celular → a partir de 1024px):

| Estilo | Tamanho / entrelinha | Uso |
|---|---|---|
| `ds-display-3` | 32/40 → 64/72, -4% | hero, banner, CTA final |
| `ds-display-4` | 28/36 → 48/56, -4% | título de seção |
| `ds-heading-2` | 20/28 → 32/40 | título de card largo |
| `ds-heading-3` | 18/28 → 24/32 | título de card |
| `ds-heading-4` | 16/24 → 20/28 | título de barra |

### Botões

Os botões saem das variáveis `--button-*` do tema. Em `components/ui/buttonVariants.ts`, cada variável tem o valor da base compartilhada como padrão; a Digio muda só o preset.

| Figma | No código | Digio |
|---|---|---|
| Default | `default` e `accent` | vermelho color2/500, hover marinho, pressionado color2/600, cantos de 8px, SemiBold |
| Tertiary | `outline` | borda de 1px a 36% da cor do texto, cheia no hover |
| LG / MD / SM | `lg` / `default` / `sm` | 56 / 48 / 40px de altura e 20 / 16 / 12px nas laterais |

Diferenças que continuam:

- No arquivo, o pressionado é o vermelho com 22% de uma camada escura; usamos o token mais próximo (color2/600).
- Os tamanhos `default` e `sm` mantêm texto de 14px (o arquivo usa 16px no MD de Default e Secondary).
- O hover do `inverse` não vira branco translúcido: a variante também é usada em fundo claro, onde o texto sumiria. O cabeçalho faz isso por classe.
- `secondary` não mudou: os blocos que a usam já a ajustam por classe.
- `outline` não fica vermelho no hover em fundo claro: a variante não sabe a cor do fundo. Os blocos que precisam disso usam classe.
- O estado desabilitado segue com 50% de opacidade.

### Pendências para confirmar com o design

- O arquivo tem restos de outra marca: coleções "Caixa" e textos de botões e links em `CAIXA Std` e `Open Sans`. Usamos Montserrat.
- O token `warning` aponta para o vermelho (color2). No código usamos o âmbar (color3).
- No celular, a escala de texto não é crescente: `font-size-6xl` (52) é menor que `font-size-5xl` (56), e `line-height-xl` (24) é menor que `line-height-lg` (28).
- A opacidade das bordas em fundo colorido muda entre os modos: `border-color-on-color` é 36% no desktop e 16% no celular; `border-color-subtle-on-color`, 24% e 16%.
- O token de peso do botão é Bold (700), mas os componentes são desenhados em SemiBold (600). Usamos 600.
- Secondary em fundo branco fica sem contorno no hover (fundo branco, texto vermelho), como no arquivo.
- O logo (`DigioLogo`, `public/brand`) não está no arquivo e não foi alterado.
- Ainda não aplicados: `text-field` (o site não tem formulários) e a biblioteca de ícones do Figma (o site usa lucide).

## Base compartilhada

Referência de **layout**: o site do Uber Conta (ubercontabrasil.com.br). Os valores abaixo são os padrões de `globals.css`; cada tema os sobrescreve.

### Fundamentos

| Item | Valor | Onde |
|---|---|---|
| Fonte | Montserrat, pesos 400 a 700 | `app/(frontend)/layout.tsx` (`next/font`) |
| Marinho | `navy-900` `#1C2048` (950 `#04091C`, 800 `#212E55`, 700 `#1D2C5C`) | `globals.css`, `@theme` |
| Turquesa (destaque) | `turquoise-400` `#3FECE2`, 300 `#78E9E0` | idem |
| Azul | `brand-blue` `#2E5EF4` | idem |
| Coral | `coral-400` `#FF6776` | idem |
| Lilás (fundos claros) | `lilac-100` `#EAEDFB`, 50 `#F5F6FD` | idem |
| Texto de apoio | `ink-600` `#595959` | idem |
| Títulos | hero `text-display` (64px), seção `text-title` (48px); no celular, 40px e 32px | idem |
| Cantos | cards `rounded-card` (16px), botões em pílula | idem |
| Foco | contorno azul de 2px em `:focus-visible` | idem |

Botões (`components/ui/buttonVariants.ts`): `default` (marinho), `inverse` (branco, para fundos escuros), `accent` (turquesa), `secondary` (lilás), `outline`, `ghost` e `link`.

## Seções

Todo bloco com o campo **Fundo da seção** (`theme`) ocupa a largura toda e escolhe entre: branco, lilás claro, azul-marinho e azul. Componente: `components/Section` (`Section` e `SectionHeading`). Em fundo escuro, os botões e links do bloco trocam sozinhos para as variações claras.

## Template da página

Campo `template` em `pages` (barra lateral do admin). Menu e rodapé vêm do layout do site, não da página.

| Template | Menu e rodapé | Hero |
|---|---|---|
| Padrão (`default`) | sim | opcional (aba Hero; tipo "None" não renderiza nada) |
| Sem hero (`noHero`) | sim | aba escondida; o hook `clearHeroWithoutHero` zera o hero ao salvar |
| Landing (`landing`) | não, só o conteúdo | opcional |

Blog, central de ajuda e busca ficam em `app/(frontend)/[tenant]/(site)/`, cujo layout sempre aplica `SiteChrome`; a rota `[[...slug]]` e o 404 aplicam o `SiteChrome` conforme o template. No live preview, trocar o template esconde o hero na hora, mas menu e rodapé só mudam depois de salvar e recarregar.

## Blocos

| Bloco | Variações e uso | Referência no Uber Conta |
|---|---|---|
| Hero **Digio (fundo escuro)** | Título grande, texto, até 2 botões, imagem e aviso legal | Hero |
| Cards: **produto** | Card branco com imagem e link "Conhecer →" | Produtos |
| Cards: **ícones** | Card escuro com ícone turquesa e seta; título à esquerda | Grade de soluções |
| **Depoimentos** | Carrossel em faixa azul; `**texto**` fica em destaque. Sem rolagem automática (WCAG 2.2.2) | Depoimentos |
| **Lista de posts** | Título e botão "Ir para o blog" à esquerda, 3 posts à direita | Blog |
| **FAQ** | Perguntas em cards (`<details>`, uma aberta por vez) e link "Outras dúvidas" | FAQ |

Ícones disponíveis (lucide): `src/fields/icon.ts` e `src/components/Icon`.

## Exemplo

O `bootstrap:dev` cria a home de cada propriedade (a da Digio por `seedDigioHome`). Depoimentos de exemplo são **ilustrativos**: antes de publicar, trocar por depoimentos reais e autorizados.

O site tem um único tema (claro). Não há seletor claro/escuro/automático: as cores variam só por seção.

## Itens removidos (27/11/2026)

Para manter só o que está em uso, saíram do código os blocos **Abas com imagem** (`tabs`), **Texto** (`content`) e **Chamada** (`cta`); os heros **High**, **Medium** e **Low Impact** (o padrão de página nova passou a ser "Sem hero"); os estilos **Simples** e **Destaque com imagem** de Cards (padrão agora: Produto), **Lista** de FAQ (só Cards) e **Grade** da lista de posts (padrão agora: Editorial); e a página de demonstração `componentes` e a landing de exemplo. A migração `remove_unused_blocks` converte o conteúdo que ainda usasse esses estilos (hero vira "Sem hero") e **apaga as tabelas dos blocos removidos**.

## Simulador de crédito (bloco de conteúdo)

É um **bloco do Layout**, como os outros (`loanSimulator`, `blocks/LoanSimulator`): o editor o adiciona na página, **logo depois do hero**, e preenche todos os campos no próprio bloco (título, pergunta, exemplo, resultado, margem, taxa, prazo e botão). Só o tema Digio o oferece (`themeBlocks.ts`).

- **Posição:** no computador a seção tem altura zero na borda inferior do hero e o cartão flutua sobre o canto direito da foto (mesma ideia da Barra de atalhos), na mesma distância do `container` do hero; no celular vira uma faixa azul-marinho sob o hero, com uma linha fina acima. Por isso, no celular o aviso legal do hero fica **acima** do cartão.
- **Cartão e conta:** `components/LoanSimulator` (só o cartão; quem usa define a posição por `className`) e `lib/loanSimulator.ts` (a conta).
- **Banco:** `pages_blocks_loan_simulator` (e a tabela de versões). Os nomes dos campos são colunas: trocar um exige migração (`blocks/LoanSimulator/config.test.ts` avisa).
- **Migração `20261222_213741_loan_simulator_block`:** o simulador era um grupo dentro do hero (`hero.simulator`). A migração criou o bloco, como primeiro item do layout, para cada página (e cada versão salva) que o tinha ligado, empurrou os demais blocos uma posição e também os caminhos das relações (`layout.<posição>...`), e apagou as colunas do hero. Páginas com o simulador desligado perderam só os valores antigos, que não apareciam. O `down` desfaz. O seed do Crédito do Trabalhador (`endpoints/seed/digio-credit.ts`) já cria o bloco.
- **Exemplo do Design System e miniatura:** o bloco sozinho tem altura zero; a amostra (`preview-design-system/[sample]`) o põe sobre um fundo marinho, no meio.
