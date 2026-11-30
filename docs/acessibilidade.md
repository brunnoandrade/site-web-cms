# Acessibilidade: Libras e recursos assistivos

## Como o site atual da Digio faz (levantado em 30/11/2026)

Os botões "Acessível em Libras" e "Recursos Assistivos" de https://www.digio.com.br/ vêm de um único
plugin de terceiro, o **Hand Talk** (https://www.handtalk.me/br/plugin/). Ele é carregado no `_app` do
Next.js atual, direto no código (não pelo GTM):

```html
<script async src="https://plugin.handtalk.me/web/latest/handtalk.min.js"></script>
<script>
  // depois do load do script acima
  new HT({ token: '4f24a51e499245b90ec748d233807813', avatar: 'MAYA' })
</script>
```

- Textos dos botões no próprio script: `Acessível em {{signLanguageName}}` (Libras, tradução com
  avatar) e `Recursos Assistivos` (tamanho de texto, alto contraste, guia de leitura, fonte para
  dislexia, daltonismo, pausar animações, leitor de tela).
- O script também carrega configuração remota por token (`plugin.handtalk.me/remote-config/<token>.json`)
  e usa `translation-v3.handtalk.me` para a tradução.
- O token é público (vai no JavaScript do site). O uso depende do contrato da Digio com a Hand Talk;
  confirmar se vale para o site novo e para os domínios de DEV/HML.
- À parte do plugin, o rodapé tem o link "Acessar atendimento em Libras por chamada de vídeo"
  (atendimento humano), já mapeado em `src/endpoints/seed/digio-links.ts`.

## No site novo

O plugin é configurado por propriedade, em **Propriedades > Acessibilidade**:

| Campo | Efeito |
|---|---|
| Token do plugin | Fornecido pela Hand Talk. Vazio: nada é carregado |
| Avatar | Maya (padrão) ou Hugo, os únicos aceitos pelo script |

- Componente em `src/components/HandTalk`, incluído no layout da propriedade. Carrega quando o
  navegador fica ocioso (`lazyOnload`) e não é carregado no preview do admin.
- Não depende do banner de consentimento (é recurso de acessibilidade, não de rastreio). Confirmar com
  o time de privacidade, porque o plugin é um serviço de terceiro.
- Diferente do GTM, também carrega em localhost, mas lá não funciona (ver abaixo).
- O seed (`src/endpoints/seed/tenant-profiles.ts`) preenche só a Digio, com o token do site atual. Em um
  banco já existente, preencha no admin (`npm run tenants:profile` também serve, mas sobrescreve os
  demais dados públicos das propriedades).

## Token não autorizado em localhost (30/11/2026)

Em `localhost:3000`, os dois botões aparecem, mas os dois abrem um painel quase igual com "Plugin
indisponível. Ops! Site sem Hand Talk Plugin.", o que dá a impressão de que o botão de Libras abre os
recursos assistivos. Causa: `translation-v3.handtalk.me` (`/api/v2/sign/auth` e
`/api/v2/addons/auth`) responde `401 Token não autorizado.` Provavelmente o token só vale para os
domínios cadastrados na Hand Talk (não confirmado com o fornecedor). Pedir a liberação de localhost,
DEV, HML e do domínio final, ou um token de teste.

## Pendências

- `docs/escopo.md` (M.15) pede Libras; o site novo usa o **Hand Talk**, como o atual, e não o
  Octagora antes citado em `AGENTS.md`.
- Confirmar que o contrato da Hand Talk vale para o site novo e para os domínios de DEV/HML.
- O plugin não substitui a conformidade WCAG 2.2 AA do próprio site.
