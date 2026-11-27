# Design system do site

Cada propriedade tem um tema (`src/lib/themes.ts`) sobre os mesmos blocos. As seções "Design system da Digio" valem para o tema `digio`; as demais descrevem a base compartilhada.

## Isolamento entre temas (regra obrigatória)

Cada propriedade tem o seu tema. Uma mudança no visual de uma **não pode alterar nenhuma outra**. Blocos, heros, componentes e `globals.css` são compartilhados: qualquer propriedade pode usar qualquer bloco, mesmo os criados para a Digio, e o tema é escolhido separadamente do layout de cabeçalho e rodapé.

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
| Cards: **destaque** | Card grande com cor de fundo (marinho, azul, lilás ou branco) e imagem | "Conta, cartão e mais" |
| Cards: **produto** | Card branco com imagem e link "Conhecer →" | Produtos |
| Cards: **ícones** | Card escuro com ícone turquesa e seta; título à esquerda | Grade de soluções |
| Cards: **simples** | Título, texto e imagem opcional | — |
| **Depoimentos** | Carrossel em faixa azul; `**texto**` fica em destaque. Sem rolagem automática (WCAG 2.2.2) | Depoimentos |
| **Lista de posts** | Título e botão "Ir para o blog" à esquerda, 3 posts à direita | Blog |
| **FAQ** | Duas colunas, perguntas em `<details>`, link "Outras dúvidas" | FAQ |
| **Chamada (CTA)** e **Texto** | Com fundo da seção | — |

Ícones disponíveis (lucide): `src/fields/icon.ts` e `src/components/Icon`.

## Exemplo

O `bootstrap:dev` cria a home da Digio com todos esses blocos. Os depoimentos são **ilustrativos**: antes de publicar, trocar por depoimentos reais e autorizados.

O site tem um único tema (claro). Não há seletor claro/escuro/automático: as cores variam só por seção.
