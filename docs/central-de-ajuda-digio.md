# Central de ajuda da Digio

Carga dos dados do site atual no CMS e busca de perguntas (27/11/2026).

## Fonte

- `src/endpoints/seed/digio-help-data/faq.json`: exportação das perguntas do site atual (28 temas, 416 perguntas, todas ativas).
- As páginas de produção **não foram conferidas**: `www.digio.com.br/central-de-ajuda/` respondeu **403** ao acesso automatizado (capa, tema e pergunta). A referência foi o arquivo e duas capturas da busca. O escopo citava 29 temas e cerca de 418 perguntas: conferir a diferença.

## Carga

```bash
npm run digio:help dry-run   # confere a conversão, sem gravar (não baixa imagens)
npm run digio:help
```

- **Sobrescreve** temas e perguntas encontrados pelo slug (carga inicial; não rodar depois que os editores assumirem o conteúdo). Pode ser repetido: não duplica.
- Precisa de internet para os ícones e imagens de `faq.cbssdigital.com.br`; alertas aparecem no fim.
- Em ambientes com migrações, aplicar `digio_help_center` antes.

| Origem | CMS |
|---|---|
| (fixo) | uma categoria `temas`: "Central de autoatendimento Digio, selecione um tema:" |
| tema (`subject`, `icon`) | `help-topics`: título, slug, imagem, ícone vetorial (`iconName`, por slug), ordem do arquivo |
| `title` | pergunta e slug (acentos transliterados) |
| `body` (HTML) | resposta em texto rico; imagens vão para a mídia |
| `external_link` + `text_button` | link no fim da resposta |

Também liga, na home, **Barra de atalhos → Buscar na Central de Ajuda** (pulado se a home tiver rascunho).

### O que muda em relação à origem

- Estilos, `span`, `font` e `div` do HTML são removidos; texto, negrito, listas, links e imagens ficam (o texto é conferido na conversão).
- Imagem no meio de uma frase passa para depois do parágrafo ou da lista (o editor não tem imagem em linha). Afeta os ícones de pagamento por aproximação: revisar essas respostas.
- Não foram levados os campos do app: `client`, `tag`, `id`, `helpful`, `is_frequent_question`, `semantics`, `type_button`, `text_help_button` e `text_button` sem link.
- O tema vale pelo grupo do arquivo. Em 8 perguntas o `subject` da pergunta é outro (1 "DigioLoja" em Cartão Digio, 1 em Sacar dinheiro, 6 em Crédito Rotativo): conferir a URL atual delas.
- "Pix automático" vem sem ícone no arquivo (a tela usa o ícone vetorial).

## Busca

Na home (lupa da barra de atalhos) e na capa da central (`src/components/FaqSearch`, `GET /api/help-suggest?q=`):

- ao focar, pede 3 ou mais caracteres;
- procura só no **título** da pergunta, sem diferenciar acento e maiúscula;
- mostra todos os resultados como "Tema: Pergunta", em ordem alfabética, com o primeiro destacado;
- a lista segue o visual do site: tema em azul acima da pergunta, termo digitado em negrito, seta no item destacado;
- setas movem o destaque; Enter ou clique abrem `/central-de-ajuda/<tema>/<pergunta>/`; Esc ou clique fora fecham.

Só aparecem perguntas listadas em um tema publicado. A Uber Conta (estrutura plana) mantém a busca própria.

## Telas

Sem desenho próprio, seguem a arrumação da central da Uber Conta, com as cores e a fonte da Digio (`src/components/HelpCenter`):

| Tela | Conteúdo |
|---|---|
| Capa | abertura com a busca na borda e um cartão por tema |
| Tema | mesma abertura, botão voltar e trilha, ícone, título e lista de perguntas |
| Pergunta | botão voltar e trilha, resposta e "Assuntos relacionados" (as 9 perguntas seguintes do tema, em carrossel com setas de voltar e avançar a partir de 992px e arraste no celular) |

### Ícones dos temas

- Campo "Exibir no card" do tema (`iconType`): **Ícone** (padrão) ou **Imagem**. Só o campo escolhido aparece no admin; o outro mantém o valor, e alternar não apaga nada.
- **Ícone** (`iconName`): ícone vetorial do Lucide, escolhido numa grade com o desenho de cada um (`src/components/admin/IconPicker`; lista `HELP_ICONS` em `src/fields/icon.ts`, desenho em `src/components/Icon`).
- **Imagem** (`icon`): PNG ou SVG com fundo transparente. Com o mouse sobre o card a imagem é pintada de branco (um fundo opaco viraria um quadrado branco).
- A carga define o ícone de cada tema pelo slug (`THEME_ICONS` em `src/endpoints/seed/digio-help.ts`; tema sem ícone na lista usa a imagem) e volta a esse valor se rodar de novo.
- A migração `digio_help_icon_type` marca como **Imagem** os temas que só tinham imagem.

Os textos da abertura são fixos no código. A página `central-de-ajuda` do CMS (hero e blocos, como o cartão do app e os contatos da Uber) não é usada pela Digio.

## Categoria na pergunta

O campo **Categoria da ajuda** da pergunta (`faqs.category`) só é usado pela central plana (propriedade com "Estrutura da central de ajuda" = Plana). Nas demais, como a Digio, ele fica escondido no formulário (`src/components/admin/HelpCategoryField`) e o valor gravado é mantido. A coluna saiu das colunas padrão da listagem de perguntas para todas as propriedades; na Uber Conta, dá para ligá-la no seletor de colunas. A categoria do **tópico** continua obrigatória (na Digio, a única `temas`).

## URLs

A propriedade `digio` usa barra final; o endereço sem barra redireciona. O site atual escreve temas sem barra (`docs/digio-home-links.md`): decidir antes da virada (campo "barra final" da propriedade vale para o site todo) e validar as URLs antigas com `scripts/validate-urls.ts`.

## Pendências

- Validar o visual das três telas (não há desenho da Digio para elas).
- Os conteúdos de demonstração do `bootstrap:dev` (categorias "Conta" e "Cartão", tema "Meus dados") continuam no CMS local até serem apagados.
- Os links da home para temas ainda apontam para o site atual (`docs/digio-home-links.md`).
