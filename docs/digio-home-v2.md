# Digio V2: nova home (layout Orbital)

Nova home do tenant `digio`, recriada com os blocos da plataforma, no mesmo método do Uber Conta (`docs/uber-conta.md`): tema por tokens, layout próprio de cabeçalho e rodapé, seed da home, conferência em 1440px e 390px.

**Só existe um visual Digio**: o layout e o tema novos substituem os antigos (preset `digio` em `src/lib/themes.ts`, layout `src/layouts/digio/`). Não há opção "V2" no tenant.

Fonte do layout: `desktop.pdf` e `mobile.pdf` (capturas de página inteira, largura de conteúdo de 1128px a 1280px). Cores, tipografia e botões seguem o design system do Figma (`docs/design-system.md`), que substituiu as cores medidas nas capturas.

Para ler os PDFs sem instalar nada: `sips -s format png arquivo.pdf --out arquivo.png` (macOS) e recortar com `sharp`.

## Como rodar

`npm run digio:home` recria a `home` do tenant `digio` e o cabeçalho (`src/endpoints/seed/digio-home.ts`). Só para a carga inicial: sobrescreve o conteúdo. As imagens (`seed/digio-assets/`) são **recortes provisórios do PDF** (baixa resolução): trocar pelos originais.

## Links

Destinos no site atual (só a home passa para o CMS), pendências e o comando `npm run digio:links`: [digio-home-links.md](digio-home-links.md).

## Decisões

- Simulador do Crédito do Trabalhador: era um card estático; em 26/11/2026 passou a **estimar o valor no navegador** (decisão que antecipa parte da F2 prevista em `escopo.md`). Nada é enviado nem guardado, e proposta continua fora do escopo.\
  Cálculo (Tabela Price, `src/lib/loanSimulator.ts`): parcela máxima = salário × margem; valor = parcela × (1 − (1 + taxa)^−prazo) ÷ taxa, arredondado para baixo. **Sem IOF, tarifas e seguro.**\
  Margem, taxa e prazo são campos do CMS; sem os três, o card volta a ser estático. Os valores do seed (35%, 2,4% a.m., 48 meses) são **placeholders**, escolhidos para dar perto dos R$ 14.850 do design: confirmar com produto e jurídico, junto com o aviso legal (`[prazo]`, `[x]%`, CET), antes de publicar.
- Tokens: começar pelas estimativas e corrigir depois.
- Textos de placeholder do design ("Button", "Description", "Plan/Con", "Sueito") não vão para o conteúdo; usar o texto correto e marcar a confirmação.
- Valores regulatórios (CDB até 102% do CDI, limite de 5% do salário líquido, telefones) dependem de confirmação do jurídico.

## Seção → bloco

| # | Seção | Bloco | Situação |
|---|---|---|---|
| 1 | Cabeçalho | `header` + layout `digio` | Feito, **duas versões**, como no protótipo: o cabeçalho é **fixo no topo** e acompanha a rolagem, menu e botão (pedido de 30/12/2026; antes rolava junto com a página). **Ao rolar, continua translúcido**, com um azul uniforme a 70% (`data-header-scrolled`, no `digio.css`) para o texto branco não sumir sobre conteúdo claro; os links de âncora param abaixo dele (`scroll-margin-top` no `digio.css`). No topo da página com hero (`data-header-hero`): pílula azul translúcida, texto e logo brancos, CTA vermelho (branco até 18/12/2026). Demais páginas: pílula clara com borda, texto e logo azuis, CTA vermelho. Só CSS (variante `header-dark` no `globals.css`), sem piscar. Redimensionar a janela por 1024px não pode animar cores: as cores da pílula interna valem em todas as larguras (abaixo de 1024px coincidem com as da pílula externa), a transição só existe a partir de 1024px e o mega menu fecha ao encolher. Botão em destaque: 48px de altura e 16px de recuo lateral a partir de 1024px (198×48 com "Crédito do Trabalhador" em 1280px, como no `desktop.pdf`); no celular, 40px. Painel do celular segue a versão. **Mega menu** (desktop): cada item com seta abre, ao passar o mouse ou clicar/Enter, um painel sob a pílula: categorias à esquerda (título grande, botão da categoria ativa com borda azul-marinho, hover vermelho), itens da categoria no meio (ícone, título, descrição; hover azul) e card de destaque à direita. **Com o menu aberto o cabeçalho assume a versão clara mesmo sobre o hero** (pílula clara com borda, CTA vermelho, item aberto em azul): o atributo `data-menu-open` desliga a variante `header-dark`. Esc, clique fora ou tirar o mouse fecham. Campos no CMS: `navItems[].mega.categories` (nome + itens com ícone, descrição e link), botão vermelho opcional ao fim da lista (`footerLink`, ex.: "Ver tudo") e, no cabeçalho, o card `promo` (imagem, ícone, título, link). No celular, cada menu vira uma sanfona de categorias (sem desenho; ajustar quando houver). Links do seed apontam para `/` até as páginas existirem; a foto do card cobre o card inteiro, sem degradê nem zoom (`menu-promo-card.png`, 1012×1293, recorte do original 1127×1293 da foto do consignado). O layout Uber Conta segue usando `mega.groups`. |
| 2 | Hero | hero `brand` (reescrito) | Feito: foto à direita (acima do texto no celular), título com parte em negrito, 2 CTAs, aviso legal. Campos novos: texto acima do título, imagem do celular e card do simulador. As imagens de todas as heros não podem ser arrastadas (`draggable={false}`, nas duas propriedades). |
| 3 | Simulador | bloco `loanSimulator` logo depois do hero `brand` (`blocks/LoanSimulator`; componente `components/LoanSimulator`; a home de 12/2026 não usa) | Feito, **com cálculo**: o salário é digitado (máscara em centavos) e o valor atualiza a cada dígito; botão leva ao produto (ver Decisões). |
| 4 | "Do que você precisa?" | bloco novo `quickLinks` | Feito: painel flutuante sobre o hero no desktop; seção com grade 2×2 no celular. Hover (Digio): atalho com borda e texto vermelhos; lupa com fundo branco e ícone vermelho. A lupa abre a caixa de busca da direita para a esquerda; X, Esc ou um clique fora da caixa fecham no sentido contrário (no clique fora o foco fica onde a pessoa clicou; selecionar o texto e soltar fora não fecha). **O título "Temos tudo pra você / Do que você precisa?" continua visível**: no desktop a caixa cobre só os atalhos; no celular (sem desenho) abre numa linha abaixo do título. Com **Buscar na Central de Ajuda** (padrão da home), a caixa sugere perguntas e abre a página escolhida (`docs/central-de-ajuda-digio.md`); sem a opção, Enter vai para o destino configurado no bloco, com `?q=`. |
| 5 | "Tudo o que você precisa" | bloco novo `showcase` | Feito: card largo (texto + imagem) e card alto; no celular o primeiro vira card azul com a imagem em cima e botão "Conhecer". |
| 6 | Cartão / Conta (abas) | bloco novo `tabs` | Feito: faixa escura arredondada, seletor em pílula (WAI-ARIA tablist com setas, Home e End), imagem larga com texto e botão sobre ela (abaixo dela no celular). A aba "Conta Digital" **não aparece na captura**: usei textos do bloco do app e a mesma imagem, para confirmar. |
| 7 | "Mais soluções pra você" | bloco novo `carousel` | Feito: cards altos com imagem de fundo, quadrado de ícone e botão "Conhecer"; setas acima (desktop), rolagem por toque no celular, cards "espiam" nas bordas. A captura mostra só 3 cards inteiros e um quarto cortado ("Plan…"): ficaram 3; falta o 4º e os demais. |
| 8 | "Seu banco na palma da mão" | bloco novo `appPromo` | Feito: foto à esquerda, faixa de avatares ("3k+"), título, benefícios com ícone e botão. As etiquetas Simples/Seguro/Prático (campo `chips`) ficaram **na imagem** provisória; com a foto original, cadastre-as no campo para virarem texto. |
| 9 | Banner Bradesco | bloco novo `spotlight` | Feito: banner azul arredondado com brilho e anéis em CSS, imagem central (logos), título com negrito, texto e botão. A imagem central é um recorte do PDF, com as bordas esmaecidas. |
| 10 | Blog | `archive` variante nova `editorial` | Feito: rótulo vermelho, título, botão "Ir para o Blog" e 3 cards (imagem, título, descrição, "Saiba mais"); rolagem lateral no celular. Usa os posts mais recentes da propriedade; o seed cria 3 posts de exemplo (categoria Notícias). |
| 11 | FAQ com abas | bloco novo `faqTabs` | Feito: cartão branco, abas em pílula e acordeão (um aberto por vez). Reaproveita a coleção `faqs`. A aba "Já sou cliente" **não aparece na captura**: 3 perguntas de exemplo. Desde 30/12/2026 a home usa o mesmo FAQ do Crédito do Trabalhador ("Para Clientes" e "Para RH", estilo fichário). |
| 12 | CTA final | bloco novo `finalCta` | Feito: degradê claro→azul com a marca d'água "digio"; o rodapé continua o azul. |
| 13 | Rodapé | `footer` + layout `digio` | Feito: logo igual à do cabeçalho escuro (branca com pingos turquesa); links sem sublinhado, com hover `#40ede2` (o mesmo do menu); redes sociais, colunas (campo `stack` empilha uma coluna sob a outra), canais de atendimento (`serviceGroups`; acordeão no celular), endereço e crédito. Medidas do desktop conferidas no `desktop.pdf` (1280px): 4 colunas com 16px de espaço (canais da Central com 20px), títulos de grupo 16px semibold, nome do canal 14px, demais textos 12px; nomes e horários não quebram (entre 1024 e 1279px ficam 1px menores para caber). O degradê começa em `#0051cb` (`--footer-from`, medido no layout, também a cor final do CTA acima). **Telefones e horários vieram da captura: confirmar.** |

## Etapas (uma por revisão)

1. **Tema, cabeçalho e rodapé** (feito; o rodapé ainda é o simples): preset `digio` (tokens + botão de destaque vermelho via `--button-accent-*` + largura do container `--container-max`), layout `digio`. O tenant `digio` já usa esse tema e layout.
2. ~~Hero, seletor e "Tudo o que você precisa"~~ (feito, aguardando revisão). Migração `20261124_224906_digio_home_blocks` cria as tabelas dos blocos novos.
3. ~~Abas (cartão/conta) e carrossel de soluções~~ (feito, aguardando revisão; migração `digio_tabs_carousel`).
4. ~~App, banner, blog, FAQ com abas, CTA final e rodapé completo~~ (feito, aguardando revisão; migração `digio_home_sections`). O seed também cria o rodapé, as FAQs e 3 posts de exemplo da propriedade.
5. Seed da página `home-v2`, conferência e ajuste fino.

Não rodar o seed em HML ou PRD depois que os editores assumirem o conteúdo.

## Abas com vídeo (Cartão de Crédito / Conta Digital)

Cada aba aceita um vídeo opcional (campo "Vídeo (computador)", mp4/webm, 16:9). A imagem da aba é o poster e também a imagem do celular: o vídeo só é pedido na primeira vez que a aba é aberta em telas de 1024px ou mais, toca mudo e em loop só enquanto a aba está visível, e não toca com "reduzir movimento" ligado. Com vídeo, a área da aba passa a ser 16:9 e começa atrás do título. Os arquivos (`home_cartoes.mp4`, 12,9 MB, e `home_conta_desktop.mp4`, 8,2 MB, 3000×1688) foram enviados pelo admin e não estão no repositório; o `npm run digio:home` não os recria. Em 26/11/2026 foram comprimidos no CMS local para 1920×1080 (0,4 e 0,9 MB; comando em `docs/desempenho.md`); nos outros ambientes, enviar as versões comprimidas. A migração `digio_tabs_video` precisa rodar nos outros ambientes (no local o `push` do modo dev já criou a coluna).

## Carrossel "Mais soluções pra você"

Cada card tem título, descrição opcional, ícone, imagem e botão. Em repouso mostra título e botão; no hover ou foco do teclado (o card inteiro é o link), a imagem dá zoom, a descrição abre embaixo do título e o botão ganha borda sólida: branca nos cards escuros e na cor de destaque da propriedade nos claros ("Cor do texto: azul-marinho", para imagem clara). Em telas de toque, sem hover, a descrição fica sempre visível. O seed traz 5 cards com as imagens originais (INSS, FGTS, Descontinho, Plano odontológico e Empréstimo pessoal; os dois últimos têm texto criado, a confirmar). O último card é o que aparece cortado à esquerda do primeiro. As migrações `digio_carousel_description` e `digio_tooth_icon` (novo ícone "Dente") precisam rodar nos outros ambientes.

## Celular (conferência com o `mobile.pdf`, 375px)

- Ajustes de celular em blocos compartilhados usam sempre `digio:max-lg:` (ou `digio:max-md:`): sem o `max-`, a variante `digio:` vence também as classes `lg:` do computador.
- A captura tem 375px de largura: comparar nesse viewport. Medidas do design no celular: textos de apoio 10 a 14px, botões grandes com texto de 14px.
- Diferenças em relação ao computador, como no design: sem o botão "Ver mais soluções" no bloco `showcase`; com o botão "Ir para o Blog"; no `appPromo` a foto fica entre o título e os benefícios; o carrossel centraliza o card atual; o banner `spotlight` ignora as quebras de linha do título.
- Para conferir pelo Playwright usar `http://localhost:3000/` (domínio do tenant `digio` no local; `digio.localhost` responde 404).

## Layout novo (PDFs de 2026-11-26, 11h18): de-para do celular

`desktop.pdf` e `mobile.pdf` foram substituídos na mesma pasta. No celular a altura total (8035px) e a de cada seção continuam iguais; do app (3607px) até o rodapé nada mudou.

| Seção (celular) | Antes | Depois | O que exige |
|---|---|---|---|
| Hero | "Somos o Digio" + "Cuidar do seu dinheiro ficou **mais simples.**" | sem texto acima; "Simule seu **crédito** pelo celular" | conteúdo; manter a posição do título sem o texto acima |
| `showcase`, card 1 | "Empréstimo rápido e sem burocracia", com ícone | "Crédito do Trabalhador", sem ícone no celular; imagem de 318px para 367px de altura | conteúdo e ajuste de código |
| `showcase`, card 2 | Investimentos (CDB) | "Consignado INSS", foto no card inteiro, texto branco, botão "Simular" | imagem nova e variante de código |
| `tabs` | abas Cartão de Crédito / Conta Digital | uma seção só, selo "Empréstimos com o Digio" | código (selo com uma aba só) |
| `carousel` | "Mais soluções pra você", começa em Consignado INSS | "Mais produtos pra você", começa em Consignado Público | conteúdo e imagens novas |

O computador já foi aplicado (ver o de-para do computador, no fim deste arquivo); o que é só do celular nesta tabela ainda não.

## Logo sem turquesa

A logo da Digio é de uma cor só, sem os pingos turquesa:

- **Fundo escuro** (cabeçalho sobre o hero, rodapé, marca d'água da chamada final): toda branca (`public/brand/logo-digio-branco.svg`).
- **Fundo claro** (cabeçalho após rolar ou com menu aberto): toda azul-escura `#1c2048` (`public/brand/logo-digio.svg`).
- **Admin** (`src/components/DigioLogo`): segue o tema (azul-escura no claro, branca no escuro). Favicon (`public/brand/icon.svg`) com "d" branco.
- **Ícones da propriedade** (app e instalação, em `src/endpoints/seed/tenant-assets`): pingos brancos. O de instalação sai de `node scripts/make-manifest-icons.mjs`. A mídia é gravada no CMS só quando não existe: em outros ambientes, trocar pelo admin (propriedade Digio).

## Chamada final (`finalCta`)

No tema Digio, o degradê (`--final-cta-bg`) termina em `--ds-color1-600`, a mesma cor em que o rodapé começa (`--footer-from`). Ao mudar uma, mudar a outra (`src/lib/themes.ts`). O `#0047bd` fixo nos componentes é só o valor padrão de outros temas.

Os arquivos de `public/brand` ficam 30 dias no cache do navegador: ao mudar um deles, aumentar o `?v=` onde é usado (`Logo.tsx`, `FinalCta`, `payload.config.ts`).

## Cores da seção Bradesco (`spotlight`)

Fundo e brilho vêm do tema (`--spotlight-bg`, `--spotlight-glow-core/from/to` em `src/lib/themes.ts`). O brilho usa `mix-blend-mode: screen`, que só soma luz e mantém o branco da arte. As bordas da arte são esmaecidas por máscara, e o círculo do Bradesco é repetido acima do brilho para o vermelho não ficar roxo: a posição do recorte (`64.9% 40.5%`) é a da arte atual; ao trocar a imagem por outra com composição diferente, ajustar em `src/blocks/Spotlight/Component.tsx`.

## Conferência do desktop (26/11/2026)

Comparação com o `desktop.pdf` **anterior** (substituído no mesmo dia, ver o de-para abaixo) a 1280px, mais capturas a 1024, 1440 e 1920px.

- **Seletor "Do que você precisa?"**: entre 1024 e 1279px usa pílulas menores (texto de 12px); antes passava da largura e criava rolagem lateral.
- **Medidas ajustadas ao desenho**, só na Digio: 80px entre seções a partir de 992px, título dos cards do carrossel e do blog em 20px, descrição do blog em 14px, cantos da foto do app em 20px, ícone antes do texto no botão do banner, links do rodapé a cada 24px e sem a linha acima da primeira pergunta do FAQ.
- **Diferenças de propósito**: cores e pesos seguem o design system; as faixas das abas e do banner têm margem de 8px e altura limitada à tela.

## De-para: layout novo (PDFs de 26/11/2026, 11h18)

Os `desktop.pdf` e `mobile.pdf` foram substituídos. **Aplicado no computador em 26/11/2026** (a coluna "Hoje" é o estado anterior). Desktop novo: 1280 × 8469 (o anterior tinha 8373).

| # | Seção | Hoje | Layout novo | Mudança |
|---|---|---|---|---|
| 1 | Cabeçalho | menu e CTA | igual | Nenhuma |
| 2 | Hero | "Somos o Digio" + "Cuidar do seu dinheiro ficou **mais simples.**" | sem o texto acima; "Simule seu / **crédito** / pelo celular" | Pequena (conteúdo). Texto, botões, aviso, foto e card iguais |
| 3 | Do que você precisa? | barra flutuante | igual | Nenhuma |
| 4 | Tudo o que você precisa | título à esquerda, botão "Ver mais soluções", 2 cards fixos | título centralizado, sem o botão, setas abaixo (a anterior desativada: não dá a volta) | **Grande** (bloco `showcase`) |
| 4a | Card largo | "Empréstimo rápido e sem burocracia", foto do cartão com notas | "Crédito do Trabalhador" / "Para quem tem carteira assinada, com parcelas descontadas direto na folha de pagamento.", foto do homem com notebook | Conteúdo; repouso em cinza claro |
| 4b | Card alto | "Investimentos", fundo claro | "Consignado INSS", só o título sobre foto escura, texto branco | Conteúdo; precisa de texto branco sobre a imagem |
| 5 | Abas Cartão / Conta | bloco `tabs` com vídeo | **removida** | **Grande** |
| 5' | Simule o valor (nova) | não existe | faixa arredondada com imagem de fundo (celular em perspectiva), selo "Empréstimos com o Digio", título "Simule o valor e as condições que **cabem no seu bolso.**", 3 passos com ícone (celular, sino, confirmação) e botão "Simular pelo WhatsApp" | **Bloco novo** |
| 6 | Carrossel | "Mais soluções pra você": INSS, FGTS, Descontinho, Plano odontológico, Empréstimo pessoal | "Mais produtos pra você": Consignado Público ("Simular"), Cartão de crédito ("Solicitar cartão"), Conta digital ("Abrir conta"), Descontinho; um card à esquerda parece ser o FGTS | Média (conteúdo e imagens; o bloco atende) |
| 7 | Seu banco na palma da mão | `appPromo` | igual | Nenhuma |
| 8 | Banner Bradesco | `spotlight` | igual | Nenhuma |
| 9 | Blog | `archive` editorial | igual (ainda com "Description") | Nenhuma |
| 10 | FAQ | `faqTabs` | igual | Nenhuma |
| 11 | Chamada final | `finalCta` | igual | Nenhuma |
| 12 | Rodapé | rodapé Digio | igual | Nenhuma |

Seções 7, 9, 10, 11 e 12 conferidas por diferença de pixels entre o PDF antigo e o novo; a 8, visualmente. As demais "Nenhuma", visualmente.

### Como ficou

- **Hero e carrossel**: conteúdo novo; sem o texto acima do título, o título mantém a posição. Cards escuros do carrossel têm sombra embaixo (só na Digio). INSS saiu do carrossel; Plano odontológico e Empréstimo pessoal continuam; FGTS é o último (o que aparece à esquerda).
- **`showcase`, ancoragem de rolagem**: a fileira usa `overflow-anchor: none`. O hover move o texto dentro do card (88px no card largo) e o Chrome rolava a página para manter o texto parado, empurrando as seções para baixo quando o card estava cortado no topo da tela. Vale para qualquer hover que mova texto. Entre 768 e 1023px o card largo tem altura mínima de 28rem, para o botão não aumentar o card.
- **`showcase`**: título centralizado quando não há botão da seção; a partir do terceiro card rola com setas, sem dar a volta (abaixo de 1024px os cards ficam empilhados). Card alto: imagem no card inteiro; no hover ou foco, zoom de 6%, descrição abaixo do título, rótulo e botão redondo (vermelho; com o ponteiro sobre ele, passa ao azul-marinho do tema, `--button-accent-hover`). Sem hover (toque), a descrição fica visível. Quatro cards: Crédito do Trabalhador, Consignado INSS, Cartão de crédito e Conta digital (textos conferidos por capturas do desenho; imagem da Conta digital em `home-conta-digital-card.jpg`). Quinto card (31/12/2026): "Uber Conta", com imagem (`home-uber-conta.png`, 360×554; um arquivo em 2x ficaria mais nítido em tela retina), descrição e botão "Abrir conta" para https://ubercontabrasil.com.br/.
- **Bloco novo `videoSteps`** ("Vídeo com passos"), no lugar das abas: selo, título, passos, botão e vídeo `home_conta_desktop-v2.mp4` (3000×1688, 7,9 MB, 4,96 s). A notificação, o escurecimento e a acomodação do celular **fazem parte do vídeo**: desde 30/12/2026 (pedido) ele **repete sem parar**, sem som, a partir de 1024px, enquanto a seção está na tela (antes tocava uma vez e parava no último quadro); como não há botão de pausa, falta atender ao WCAG 2.2.2. O último quadro (`video-steps-poster.jpg`) é a imagem do celular, de "reduzir movimento" e do `npm run digio:home`; o vídeo está no repositório desde 30/12/2026 (antes só no admin; comprimido no CMS local em 26/11/2026: 1920×1080, 0,8 MB; o último quadro continua batendo com o poster). Link para `wa.me`/`whatsapp.com` ganha o ícone. Migração `digio_video_steps` (inclui os ícones "Notificação" e "Aprovado").
- O bloco `tabs` foi removido do código em 27/11/2026 (ver `design-system.md`, "Itens removidos").
- **Fotos**: os originais estão embutidos no PDF (`desktop.pdf`); os arquivos `home-*.jpg` de `seed/digio-assets` são recortes deles no enquadramento do desenho. O mesmo vale para as demais fotos da home, que ainda são recortes da captura.
- Captura de página inteira do Playwright mostra o card largo azul-escuro (estilos de celular); em captura da janela ele aparece correto.

### A confirmar com o design

- Seção do vídeo no celular: o `mobile.pdf` mostra outra coisa (imagem dos cartões, "A contratação é 100% digital e acontece em poucos passos." e "Conhecer"). Hoje o celular mostra selo, título, imagem, passos e botão do computador.
- Número ou link do WhatsApp (hoje `https://wa.me/`).
- Cards ocultos da seção 4 e lista completa do carrossel.
- Hover do card largo (a captura só mostra o do card alto): mantido azul com o botão "Conhecer".
- Foto do card "Crédito do Trabalhador" no celular (o `mobile.pdf` ainda usa a do cartão com notas).

## De-para: layout de 17/12/2026 (`desktop (1).pdf`, 1280 × 7646)

Só o computador foi conferido; o `mobile.pdf` desta rodada não foi recebido. A altura caiu de 8469 para 7646 (a seção do app saiu). Os originais das fotos estão embutidos no PDF em JPEG (extraídos lendo os streams `DCTDecode`, sem ferramenta extra); o `scripts` não tem rotina para isso.

| # | Seção | Antes | Agora | Como ficou |
|---|---|---|---|---|
| 1 | Cabeçalho | menu e CTA | igual | Nenhuma |
| 2 | Hero | "Simule seu **crédito** pelo celular", simulador, 2 botões, aviso legal, foto da mulher de camisa vermelha | "Somos o Digio" / "Cuidar do seu dinheiro ficou **mais simples.**", "O Digio é um banco 100% digital. Resolva tudo pelo app, sem burocracia.", **1 botão** ("Conhecer os produtos"), **sem simulador e sem aviso**, foto nova (mulher de suéter com caneca vermelha) | Seed: texto acima do título, 1 link, sem o bloco `loanSimulator` (basta adicioná-lo depois do hero para voltar), aviso vazio, fotos `hero-home*.jpg` (nome novo: o seed reaproveita mídia de mesmo nome, então trocar o arquivo sem trocar o nome não atualiza o CMS) |
| 3 | Do que você precisa? | "Temos tudo pra você"; Empréstimos, Cartão e Conta, Seguros e Assistências, Baixar o app | "**Produtos pra você**"; Empréstimos, **Cartão de Crédito**, **Consignados**, **Oportunidades** + lupa | Seed (conteúdo) |
| 4 | Tudo o que você precisa | igual | igual | Nenhuma |
| 5 | Simule o valor (`videoSteps`) | igual | igual | Nenhuma |
| 6 | Carrossel | "Mais produtos pra você" (Consignado Público, Cartão, Conta, Descontinho, Plano, Empréstimo pessoal, FGTS) | "**Oportunidades** pra você": **MGM - Indique seus amigos** ("Indicar"), Descontinho, **Benefícios exclusivos**, Conta digital ("Abrir conta"), Cartão de crédito ("Solicitar cartão", o que aparece cortado à esquerda) | Seed (conteúdo). Foto nova do MGM (`home-mgm.jpg`); Benefícios usa a foto do casal no sofá já existente |
| 7 | Seu banco na palma da mão (`appPromo`) | fotos, avatares, benefícios e botão | **removida** (a frase só volta na chamada final) | Seed: bloco fora da home. O bloco continua no código |
| 8 | Banner Bradesco (`spotlight`) | "A solidez do Bradesco. **A praticidade do Digio.**", texto e botão "Baixar o app" | "**A praticidade do digio.** A solidez do Bradesco.", **sem botão**, com dois benefícios ao lado: "Seu dinheiro sob controle" e "Crédito acessível e descomplicado" | **Campo novo** `features` (ícone, título, texto) no bloco; quando preenchido, substitui o texto e o botão. Migração `digio_spotlight_features` |
| 9 | Blog | igual | igual (ainda com "Description" no desenho) | Nenhuma |
| 10 | FAQ | igual | igual | Nenhuma |
| 11 | Chamada final | título, texto, botão "Baixar app" | título e texto; **o desenho não mostra botão** | **Não alterado**: o campo de link é obrigatório; confirmar com o design se o botão sai |
| 12 | Rodapé | igual | igual | Nenhuma |

Para aplicar em um CMS que já tem a home: `npm run digio:home` (sobrescreve o conteúdo; só local) ou editar no admin. Fora do local, rodar antes a migração `digio_spotlight_features`.

### Espaçamento do hero sem simulador e sem aviso

O hero reserva espaço embaixo para o card do simulador e o aviso legal. Sem os dois, o `BrandHero` marca a seção com `data-no-disclaimer` e o `digio.css` usa outras proporções (`--hero-top`/`--hero-bottom`) quando o hero é seguido pela barra de atalhos: texto 45px mais alto e barra 75px mais baixa, que é o desenho do PDF de 17/12/2026 a 1280px (botão a 169px da barra). Com card ou aviso, valem as proporções anteriores. Só vale de 1024px para cima; o celular não mudou.

### Texto acima do título e simulador no admin

- **Texto acima do título** (hero, aba Hero): campo "Estilo do texto acima do título", **Com fundo (pílula)** ou **Sem fundo (texto simples)**. Padrão: com fundo, então páginas já salvas não mudam. Home: sem fundo (como no PDF de 17/12/2026); Crédito do Trabalhador: com fundo. Migração `hero_eyebrow_style`.
- **Simulador**: os campos só aparecem no admin com "Mostrar o simulador" marcado; desmarcado, ficam escondidos e os valores continuam salvos.

### A confirmar com o design

- Destinos de "MGM - Indique seus amigos", "Benefícios exclusivos" e "Oportunidades" (ficaram `/`, provisórios).
- Ícones dos atalhos (Consignados e Oportunidades) e do card MGM.
- Foto do hero: a nova tem proporção 3:2 (1536 × 1024) e a anterior era mais alta; conferir o enquadramento a 1280, 1440 e 1920px (`photoCover` continua desligado).
- Cards do carrossel fora da tela (o desenho mostra só os dois das pontas).
- Celular: aguardando o `mobile.pdf` desta rodada.

## De-para: layout de 18/12/2026 (`desktop (2).pdf`, 1280 × 7646)

Frente ao `desktop (1).pdf`, só mudou uma coisa (diferença de pixels): as **duas linhas divisórias** dos benefícios do banner Bradesco agora aparecem. A conferência abaixo compara o (2) com a home local a 1280px. A tabela registra o estado **antes** da correção.

| # | Seção | PDF | Site local |
|---|---|---|---|
| 1 | Cabeçalho sobre o hero | CTA vermelho | CTA branco (`Header.client.tsx`, de propósito até aqui) |
| 2 | Card "Crédito do Trabalhador" | título 40px, texto com entrelinha 24px | 32px e 20px |
| 3 | Vídeo com passos, título | "Simule o valor / e as condições" | "Simule o valor e / as condições" |
| 4 | Carrossel | setas abaixo dos cards | setas acima |
| 5 | Banner Bradesco | divisórias nos benefícios | sem divisórias |
| 6 | FAQ, pergunta aberta | azul-marinho; "Conhecer o Digio" em linha própria | azul; link na mesma linha |
| 7 | Chamada final | sem botão; degradê mais suave e marca d'água discreta | botão "Baixar app" (link obrigatório no bloco); faixa azul mais clara e marca d'água forte |
| 8 | Ícones (atalhos, passos, benefícios, carrossel) | preenchidos, alguns com outro desenho | de contorno |
| 9 | Vídeo, Bradesco e FAQ | de borda a borda, sem cantos | cantos arredondados (margem de 8px nas duas primeiras: decisão de 26/11/2026) |
| 10 | Rodapé | sem crédito | "Em parceria com a Orbital" |
| 11 | Detalhes | textos do hero mais pesados; descrição do blog em 1 linha | peso menor, título 14px mais baixo; descrição em 3 linhas |

Não conferidos: celular (sem `mobile.pdf`), mega menus, hover e links.

### Aplicado em 18/12/2026

- Itens 1 a 8 corrigidos, só em blocos e no layout da Digio. O CTA do cabeçalho é vermelho também sobre o hero.
- **Ícones preenchidos**: `src/components/Icon/solid.tsx`, usados com `<Icon solid />` nos atalhos, passos do vídeo, benefícios e carrossel (só os ícones desenhados ali; os demais seguem de contorno). Ícone novo "Baixar no celular" na barra de atalhos (migração `digio_install_mobile_icon`).
- **Chamada final**: o botão passou a ser opcional e saiu da home.
- **Item 9 (cantos arredondados)**: não mexer, por decisão de 18/12/2026.
- **Item 10**: o crédito "Em parceria com a Orbital" saiu dos rodapés das duas propriedades (seed e CMS local). O campo "Crédito" continua existindo.
- **Outros ambientes**: rodar a migração e, no admin, limpar o campo "Crédito" de cada rodapé, ajustar a home (quebra do título do vídeo, botão da chamada final, ícones) e pôr o link "Conhecer o Digio" em parágrafo próprio na pergunta "O que é o Digio?".

## Mostrar ou esconder o simulador

No admin: a página (Home) → aba **Hero** → grupo **Simulador** → caixa **Mostrar o simulador** → publicar. Desmarcada, o hero fica sem o card e os campos continuam salvos. O **aviso legal** do hero é um campo separado: o texto atual cita a simulação e precisa ser ajustado à mão quando o simulador estiver escondido.

## Autonomia do marketing (conferência de 26/11/2026)

Testado com o perfil **editor** da Digio: salvar home, cabeçalho e rodapé; criar página com o hero da Digio e todos os blocos da home; reordenar, editar e excluir; conferir que o site atualiza sem deploy.

### Onde se edita cada parte

| Parte | Onde no admin |
|---|---|
| Hero, simulador, aviso legal | Páginas → Home → aba Hero |
| Seções (adicionar, remover, reordenar, âncora) | Páginas → Home → aba Content |
| Menu, mega menus, card de destaque, botão, logos | Layout → Cabeçalho |
| Logos, redes, colunas, canais de atendimento, textos legais | Layout → Rodapé |
| Cards do blog | Posts (a seção mostra os mais recentes) |
| Perguntas | Perguntas frequentes (e a seção escolhe quais) |
| Banner de cookies, título e SEO da propriedade | Propriedades (papel de administrador) |

### O que foi corrigido

- Os links "Saber mais" do aviso legal e o botão do simulador eram obrigatórios: não dava para criar uma página com o hero da Digio sem eles, nem remover o primeiro. `link()` ganhou a opção `required: false`.
- O "Saber mais" era salvo e não aparecia no site. Agora aparece, mas só junto do texto do aviso: sem texto, o "Saber mais" não é exibido (17/12/2026).
- O layout Digio ignorava as logos do cabeçalho e do rodapé e a imagem no lugar do texto nos links do rodapé.
- No celular, o botão do fim do mega menu (ex.: "Ver tudo") não aparecia.
- Viraram campos: "Categorias" (mega menu), "Siga o Digio", texto da caixa de busca, ícone do botão do banner Bradesco, marca d'água da chamada final e textos do banner de cookies. Vazios, valem os textos anteriores.
- Banner Bradesco: desmarcar "Arte original Digio × Bradesco" ao trocar a imagem.
- O site não atualizava ao trocar ou recortar uma mídia, nem atualizava menu e rodapé quando uma página ou post linkado mudava de endereço.

Migração `home_editable_fields` precisa rodar nos outros ambientes.

### Limites atuais

- Cabeçalho e rodapé têm rascunho, versões e preview (`docs/live-preview.md`): só **Publicar** muda o site.
- Layout, cores e tipos de bloco são código; a lista de ícones é fechada (`src/fields/icon.ts`).
- Textos de acessibilidade ("Abrir menu", "Pular para o conteúdo", "Fechar busca") são fixos.
- Logos em PNG ou WebP (SVG é recusado); arquivos de até 50 MB.
- A página `/search/` (destino possível da barra de atalhos) só procura posts e ainda tem textos fixos em inglês.


## De-para: layout de 29/12/2026 (`Desktop - Home.pdf` 1280 × 7655, `Mobile - Home.pdf` 375 × 6954)

Comparado com o `desktop (2).pdf` e o `mobile.pdf` de 26/11. Aplicado no computador e no celular.

| Seção | Mudança | Como ficou |
|---|---|---|
| Hero | "Somos o Digio" / "O banco digital do **Bradesco**" / "Cuidar do seu dinheiro ficou mais simples." / "Conheça nossos produtos" | Seed. No celular o texto acima do título não aparece (só o estilo "Sem fundo", só na Digio). Alturas em `digio.css` (`--hero-top`, `--hero-bottom`, `--hero-links-gap`) |
| Do que você precisa? | "Oportunidades" virou "**Benefícios**" | Aponta para `#beneficios` (âncora do carrossel) |
| Tudo o que você precisa | O PDF leva a fileira até a borda direita da tela, com o 3º card cortado. **Não aplicado** (decisão de 29/12/2026): os cards continuam alinhados ao container | `blocks/Showcase/Track.tsx` (sem mudança) |
| Simule o valor | Botão "Simular Crédito" (sem WhatsApp). No celular: cartões, "A contratação é 100% digital e acontece em poucos passos." e "Conhecer" | Campos novos no bloco, em "Versão do celular": imagem, texto e texto do botão. Desde 30/12/2026 os dois vídeos da seção estão no repositório (`digio-assets/home-video-steps.mp4` e `home-video-steps-mobile.mp4`) e vão com o seed (`npm run sync:env -- home`); um vídeo que o ambiente já tenha no bloco é **preservado**. Desde 30/12/2026 o celular tem vídeo próprio (campo "Vídeo no celular", `home_cartoes_mobile.mp4`, comprimido para 720×1280, em corte quadrado sobre a imagem; repete sem som; migração `digio_video_steps_mobile`) |
| Carrossel | "**Benefícios** pra você": Teatro Bradesco, Cinemark, Tag Veloe, Consignado Público, Descontinho | Opção nova "Descrição sempre visível e título grande" |
| Banner | Selo de proteção no lugar do logo do Bradesco; título "A praticidade do Digio."; ícones translúcidos; no celular um parágrafo no lugar da lista | `spotlight-shield.png`; o campo "Texto", preenchido junto com os benefícios, substitui a lista no celular |
| Rodapé | Barra final com "Baixe o App" (Google Play e App Store) e "Siga o Digio:" (com "Blog"); redes saíram de baixo do logo; endereço novo | Campos novos no rodapé: texto e endereços das lojas; rede "blog" |
| WhatsApp flutuante | Novo, em todas as páginas com o rodapé da Digio | Campo do rodapé "Botão flutuante do WhatsApp" (vazio = sem botão). Desde 30/12/2026 (`src/layouts/digio/WhatsappButton.tsx`): a partir de 1024px fica à direita da tela com a margem do desenho (76px a partir de 1280px; antes no canto, para não cobrir a lupa da barra de atalhos), e no hover ou foco do teclado sai do botão, da direita para a esquerda, um cartão com texto fixo e a imagem do QR code. **Manutenção:** no rodapé (padrão do site: link do computador, link do celular e imagem do QR code) e na aba "WhatsApp" de cada página (campo vazio herda o do rodapé; página com link de computador próprio não usa o QR do rodapé). Migração `digio_whatsapp_button`. A home e o Crédito do Trabalhador têm os links e o QR code **preenchidos na própria aba** (pedido de 30/12/2026, `digio-whatsapp.ts`): para elas, mudar só o rodapé não tem efeito. No celular é só o botão, no canto |

Migração: `digio_layout_2026_12_29` (só acrescenta). Para aplicar em um ambiente: `npm run sync:env -- home credit` (**sobrescreve** home, crédito, cabeçalho e rodapé).

### A confirmar

- **WhatsApp flutuante**: `wa.link/ow60bt` (computador) e `wa.link/ydz05r` (celular), ambos para `551130038734`. O QR code enviado aponta para `bit.ly/4jWuxg0`, que leva ao mesmo número e mensagem.
- **Lojas**: os dois botões usam o mesmo link `onelink.me`.
- **Endereço** novo do rodapé (Av. Alphaville, 779), com o jurídico.
- Carrossel: o 4º card aparece cortado no desenho ("MC… / Tud…") e o que espia à esquerda é uma foto sem texto. Ficaram Consignado Público e Descontinho.
- Destinos de Teatro Bradesco, Cinemark e Tag Veloe (hoje `/`) e os textos das ofertas.
- O celular usa rótulos diferentes nos atalhos ("Temos tudo pra você", "Cartão e Conta", "Consignado") e só mostra 2 cards em "Tudo o que você precisa": ficou o conteúdo do computador.
- Os títulos dos posts do desenho são de exemplo; a seção mostra os posts mais recentes da propriedade.
- As setas de "Tudo o que você precisa" aparecem as duas ativas no desenho; a anterior continua desativada no início (a fileira não dá a volta).

## FAQ igual ao da página de produto (30/12/2026)

Decisão: a home usa o mesmo FAQ do Crédito do Trabalhador (`faqTabs`, aparência `folder`: abas em formato de pasta, setas redondas, perguntas fechadas), com as próprias perguntas e abas. O desenho da home mostra abas em pílula; não seguir. Onde o seed não roda, trocar no admin: Home → bloco FAQ com abas → Aparência.

## "Benefícios pra você": Plano Odonto (31/12/2026)

O card "Descontinho" deu lugar ao "Plano Odonto" (imagem `digio-assets/home-plano-odonto.png`, 365×430; um arquivo em 2x ficaria mais nítido), com link para a loja da Odontoprev. O carrossel ganhou o campo opcional "Subtítulo": nos cards que o têm, o subtítulo fica sempre visível e a descrição sobe ao passar o mouse, mesmo com "Descrição sempre visível" marcado no bloco; sem hover (toque), aparece tudo. Migração `digio_carousel_subtitle`.

Depois, Teatro Bradesco, Cinemark e Tag Veloe passaram a usar o mesmo padrão (a frase antiga virou subtítulo e entrou uma descrição), e "Consignado Público" deu lugar a "MGM" (`home-mgm-laptop.png`). A confirmar: o texto e o link do MGM (hoje o do consignado, porque a descrição fala de servidores públicos).
