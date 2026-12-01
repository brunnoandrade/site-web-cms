# Digio: página Crédito do Trabalhador

Página de produto em `/credito-do-trabalhador/` (mesmo slug do site atual), montada com blocos a partir da captura de desktop (`produto-1.pdf`, 1280px). O celular segue o `produto.pdf` (375px), ver "Celular" no fim.

## Como rodar

`npm run digio:credit` recria a página (`src/endpoints/seed/digio-credit.ts`), as 5 perguntas e as imagens. Só para a carga inicial: sobrescreve o conteúdo. Não rodar em HML ou PRD depois que os editores assumirem. Os posts do blog vêm do `npm run digio:home`. Nos outros ambientes, rodar antes a migração `digio_credit_page`.

## Seção → bloco

| # | Seção | Bloco (nome no admin) | Situação |
|---|---|---|---|
| 1 | Hero com simulador | hero `brand` | Refinado: texto acima do título em selo; botão de limpar no simulador (vale também na home); hero mais alto quando não há a barra de atalhos logo abaixo (`digio.css`, `[data-hero='brand']`) |
| 2 | Vantagens | `benefits`, formato **Fileira** (Vantagens e condições) | Novo |
| 3 | O que é | `intro` (Texto com foto larga) | Novo |
| 4 | Como funciona | `stepsPanel` (Passos numerados) | Novo |
| 5 | Banco do grupo Bradesco | `photoBanner` (Foto com atendimento) | Novo |
| 6 | Condições | `benefits`, formato **Grade** | Novo |
| 7 | Portabilidade / Refinanciamento | `mediaTabs` (Imagem e texto) | Novo |
| 8 | Seção adicional | `mediaTabs` com um conteúdo, imagem à direita | Novo |
| 9 | Segurança (blog) | `archive` editorial | Já existia |
| 10 | Perguntas frequentes | `faqTabs` | Nova opção **Começar com todas as respostas abertas** |
| 11 | Fale com a gente | `support` (Canais de atendimento) | Novo |
| 12 | Chamada final | `finalCta` | Já existia |

**Vantagens:** seis cards em carrossel. A partir de 1024px as setas movem a fileira sem fim, com um movimento de mola (cliques seguidos somam, sem travar); o card que sai de um lado entra pelo outro. Com 4 cards ou menos as setas somem a partir de 1280px, onde todos cabem. Com movimento reduzido no sistema, a troca é imediata. No celular os cards ficam empilhados. A foto de "Atendimento humano" vem do PDF mobile.

**Hero:** a foto cobre o hero inteiro, sem o degradê azul, pelo campo "Foto cobre todo o hero, sem degradê" (`photoCover`, desligado por padrão; vale a partir de 1024px). A imagem é `credit-hero-wide.jpg` (1920 × 864 no desenho): o recorte do PDF, com céu e prédios espelhados nas laterais (400px à esquerda, 240px à direita, sem repetir a pessoa), para telas largas. **Pedir ao design a foto original mais larga** para trocar as laterais espelhadas.

**Cabeçalho:** nesta página a pílula é cinza translúcida (`rgb(17 17 24 / 0.16)`, a cor do PDF), pelo campo do hero "Cor do cabeçalho sobre o hero" (`headerTone`, padrão azul). A regra fica em `digio.css` (variável `--header-pill-bg`).

**Imagem e texto:** as luzes atrás da imagem são as do PDF (`public/brand/digio/glow-*.webp`), na posição e no tamanho do desenho; no lado direito são espelhadas. Os conteúdos das abas ocupam a mesma célula, então a troca não move a seção (a altura é a do maior).

Os blocos novos são só do tema `digio`. Peças comuns: `components/CtaButton` (seta, ou ícone do WhatsApp em link `wa.me`), `components/SectionIntro` (rótulo e título) e `fields/optionalLink`.

## Imagens

São os **originais embutidos no PDF** (não recortes da captura), em `seed/digio-assets/credit-*.jpg`. O PDF guarda as fotos como JPEG (`DCTDecode`), com a transparência em um objeto separado (`SMask`); dá para extrair sem ferramentas externas. A ilustração do passo 1 foi composta (card do PDF sobre um degradê; o cursor é vetor no PDF e foi redesenhado).

## Links

Simulação: `credito-trabalhador.digio.com.br` com as UTMs do banner da home atual; WhatsApp: o número do Crédito do Trabalhador (`digio-links.ts`). O menu "Pra você" e o rodapé apontam para esta página (`npm run digio:links` em um CMS que já tem conteúdo; o `bootstrap:dev` já cria a página). O botão do cabeçalho, o card da home e o menu "Simule" continuam indo direto para a contratação (`consignadoprivado.digio.com.br`).

## Diferenças de propósito

- Títulos dos passos fechados em azul-marinho a 65%: o cinza do desenho não passa no contraste AA.
- Ícones são os do lucide (contorno); o desenho usa ícones preenchidos.

## A confirmar (design, produto e jurídico)

- Textos entre colchetes: taxa e prazo nas vantagens, textos dos passos 2 a 5, horário do WhatsApp, regras da primeira pergunta.
- Passos 2 a 5: imagem de cada um (hoje repetem a do passo 1).
- Aba **Refinanciamento**: título, texto e imagem não aparecem na captura.
- "Seção adicional / Título": conteúdo provisório do desenho. Definir ou remover antes de publicar.
- Fileira de vantagens: há mais cards além dos 4?
- Telefones e horários dos canais; endereço do chat do SAC (hoje `/`).
- Simulador: a captura mostra R$ 14.850,00; com margem, taxa e prazo provisórios o cálculo dá R$ 14.867,70.
- "Como funciona a portabilidade" está sem ponto de interrogação, como no desenho.

## Celular (referência `produto.pdf`, 375 × 9954)

Tudo abaixo de 1024px (alguns ajustes só abaixo de 768px); o desktop não muda.

| Seção | No celular |
|---|---|
| Hero | Foto no recorte do PDF mobile (`credit-hero-mobile.jpg`, 375 × 579); vale até 767px, acima disso a foto larga. Título do simulador em uma linha |
| Vantagens | Cards empilhados (duas colunas no tablet), sem carrossel; botão na largura toda |
| O que é | Foto entre o resumo e o texto |
| Como funciona | Números em abas; título, texto, foto e botão do passo aberto |
| Foto com atendimento | A foto se funde no painel azul, atrás do título |
| Condições | Fileira arrastada com o dedo (duas colunas no tablet) |
| Portabilidade | Abas, título, foto, texto e botão; sem as luzes |
| Canais | O WhatsApp é um card inteiro clicável, sem botão separado |
| Chamada final | Título quebra sozinho quando a primeira linha tem mais de 18 letras |

Diferenças que ficaram, a confirmar com o design/conteúdo:

- o PDF mobile mostra **6 passos**; há 5 cadastrados;
- a **"Seção adicional / Título"** não aparece no PDF mobile; continua na página até a decisão;
- o bloco do blog no PDF mobile diz "Conteúdo · Acompanhe o Digio onde você estiver"; a página mantém "Segurança · O Digio nunca pede sua senha…";
- os textos de Portabilidade no PDF mobile diferem dos do desktop (há um texto só, para os dois).

