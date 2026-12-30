#!/usr/bin/env bash
# Atualiza um ambiente (HML) com o que veio do código, sem zerar o banco:
#   1. db:check (só leitura): para se houver o registro `dev` ou o banco estiver à frente do código;
#   2. migrações pendentes (NODE_ENV=production: nunca faz push, nunca apaga dados);
#   3. conteúdo e assets dos scripts de carga (texto, páginas, imagens da mídia), que são
#      idempotentes: criam o que falta e atualizam o que mudou (imagem com o mesmo nome e bytes
#      diferentes é substituída).
#
# Uso (na raiz do projeto, na máquina do ambiente, com o DATABASE_URL dele no .env ou exportado):
#   npm run sync:env                    # migra + carga de conteúdo da Digio (home, crédito, ajuda, perfis)
#   npm run sync:env -- --only-migrate  # só o schema
#   npm run sync:env -- home credit     # só estes conteúdos (home credit help links profile uber-pages uber-help uber-home)
#   npm run sync:env -- --yes           # sem perguntar (pipeline)
#   npm run sync:env -- --no-assets     # conteúdo sem enviar arquivos: reaproveita a mídia existente
#                                       # e deixa sem imagem o que faltar (não vale para uber-*)
set -euo pipefail
cd "$(dirname "$0")/.."

ONLY_MIGRATE=0; YES=0; NO_ASSETS=0; STEPS=()
for arg in "$@"; do
  case "$arg" in
    --only-migrate) ONLY_MIGRATE=1 ;;
    --yes|-y) YES=1 ;;
    --no-assets) NO_ASSETS=1 ;;
    *) STEPS+=("$arg") ;;
  esac
done
[ ${#STEPS[@]} -eq 0 ] && STEPS=(profile home credit help)

script_of() {
  case "$1" in
    home) echo "digio:home" ;;
    credit) echo "digio:credit" ;;
    help) echo "digio:help" ;;
    links) echo "digio:links" ;;
    profile) echo "tenants:profile" ;;
    uber-pages) echo "uber:pages" ;;
    uber-help) echo "uber:help" ;;
    uber-home) echo "uber:home" ;;
    *) echo "Conteúdo desconhecido: $1" >&2; exit 2 ;;
  esac
}
if [ $ONLY_MIGRATE -eq 0 ]; then
  for s in "${STEPS[@]}"; do
    script_of "$s" >/dev/null
    # As cargas da Uber Conta enviam arquivos por conta própria: não há como pulá-los.
    if [ $NO_ASSETS -eq 1 ] && [[ "$s" == uber-* ]]; then
      echo "--no-assets não vale para $s" >&2; exit 2
    fi
  done
fi

# A DATABASE_URL exportada vale mais que a do .env.
if [ -z "${DATABASE_URL:-}" ] && [ -f .env ]; then set -a; . ./.env; set +a; fi
: "${DATABASE_URL:?DATABASE_URL não definida (.env ou variável de ambiente)}"
TARGET=$(node -e 'const u=new URL(process.env.DATABASE_URL);console.log(u.hostname+":"+(u.port||5432)+u.pathname)')

echo "Banco alvo: $TARGET"
# Sempre definida aqui: só o --no-assets liga, qualquer que seja o .env ou o terminal.
export SKIP_ASSETS=$NO_ASSETS
if [ $NO_ASSETS -eq 1 ]; then echo "Sem envio de assets."; fi
if [ $YES -eq 0 ]; then
  read -r -p "Aplicar migrações$([ $ONLY_MIGRATE -eq 0 ] && echo " e conteúdo (${STEPS[*]})") neste banco? Digite o nome do host para confirmar: " ans
  [ "$ans" = "${TARGET%%:*}" ] || { echo "Cancelado."; exit 1; }
fi

echo "== 1/3 Conferindo o banco (db:check)"
npm run --silent db:check

echo "== 2/3 Migrações"
NODE_ENV=production npm run --silent payload migrate

if [ $ONLY_MIGRATE -eq 1 ]; then echo "Pronto (só schema)."; exit 0; fi

echo "== 3/3 Conteúdo e assets"
for s in "${STEPS[@]}"; do
  echo "-- $s"
  NODE_ENV=production ALLOW_CONTENT_SYNC=1 npm run --silent "$(script_of "$s")"
done
echo "Pronto. Confira /api/health/ready e uma página do site."
