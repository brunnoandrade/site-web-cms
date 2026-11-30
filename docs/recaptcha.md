# reCAPTCHA

Não implementado no site novo (não há formulários nesta entrega).

## Como o site atual usa (levantado em 30/11/2026)

- **reCAPTCHA v3** (invisível, por pontuação), biblioteca `react-google-recaptcha-v3`. O provider fica
  no `_app`, então o script do Google carrega em todas as páginas. Chave do site (pública):
  `6Le6zTscAAAAAEmltWiFPBnj9rTKxJ8GdWzurmgc`.
- O token é usado em formulários de **proposta de cartão** (formulário genérico dos blocos, convite por
  indicação e campanha Joao Rock): nome, e-mail, celular, CPF e nascimento vão, com
  `recaptchaResponse`, direto do navegador para `POST .../acquirement/web/proposal`
  (`prd-platform.digio.com.br`; `hml-platform` em UAT). A validação do token é desse backend.
- Levantamento feito nos scripts publicados; as páginas que exibem cada formulário não foram mapeadas.

## Para o site novo

- Proposta é transacional e está fora de F0 + F1 (`AGENTS.md`). Sem formulário, não incluir o script.
- Quando houver formulário:
  - chave do site por propriedade em "Propriedades" (como o rastreio e o Hand Talk);
  - **chave secreta nunca em "Propriedades"**, cuja leitura é pública: variável de ambiente ou cofre;
  - validar o token no servidor (`siteverify`), conferindo `action` e pontuação, quando quem recebe o
    envio for o nosso app; se o envio for para a plataforma de propostas, ela continua validando e a
    chave do site precisa ser o par da secreta dela, com os novos domínios cadastrados;
  - carregar o script só nas páginas com formulário;
  - revisar com o time de privacidade (o reCAPTCHA envia dados ao Google).
