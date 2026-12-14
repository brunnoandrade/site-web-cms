#!/usr/bin/env python3
"""
Anonymous (public) attack-surface smoke test against a running CMS + website
(npm run dev, or any environment: CMS=https://... WEB=https://... python3 ...).

Usage: python3 scripts/public-api-smoke.py
"""
import json
import os
import sys
import urllib.error
import urllib.request

CMS = os.environ.get("CMS", "http://localhost:3000")
WEB = os.environ.get("WEB", "http://localhost:3000")
results = []


def call(url, data=None, headers=None, method=None):
    body = json.dumps(data).encode() if data is not None else None
    req = urllib.request.Request(url, body, {"Content-Type": "application/json", **(headers or {})}, method=method)
    try:
        res = urllib.request.urlopen(req, timeout=60)
    except urllib.error.HTTPError as err:
        res = err
    return res.status, res.read().decode("utf-8", "replace")


def check(name, condition, detail=""):
    results.append(condition)
    print(f"  {'OK ' if condition else 'FALHOU'} {name}{'' if condition else ' -> ' + detail}")


print("API pública (anônimo)")
for path in ("pages/versions", "posts/versions", "users", "payload-preferences"):
    status, _ = call(f"{CMS}/api/{path}")
    check(f"/api/{path} fechado", status == 403, str(status))

_, body = call(f"{CMS}/api/pages?draft=true&limit=100&depth=0")
statuses = {doc.get("_status") for doc in json.loads(body).get("docs", [])}
check("só páginas publicadas, mesmo com ?draft=true", statuses <= {"published"}, str(statuses))

status, _ = call(f"{CMS}/api/graphql", {"query": "{__typename}"}, method="POST")
check("GraphQL desligado", status == 404, str(status))

print("Site")
status, _ = call(f"{WEB}/api/revalidate/", {}, method="POST")
# Sem ADMIN_HOST (local) a rota responde e recusa pelo segredo; publicada, nem aparece.
expected = 401 if "localhost" in WEB else 404
check(f"revalidate anônimo: {expected}", status == expected, str(status))
if WEB != CMS:
    for path in ("users/me", "pages", "graphql"):
        status, _ = call(f"{WEB}/api/{path}")
        check(f"/api/{path} não existe no site público", status == 404, str(status))
for query in ("%00", "a", "%27"):
    status, _ = call(f"{WEB}/search/?q={query}")
    check(f"busca com q={query} não quebra", status == 200, str(status))
status, _ = call(f"{WEB}/next/preview/?path=//evil.com&previewToken=1.x")
check("preview recusa open redirect", status == 400, str(status))
status, _ = call(f"{WEB}/next/preview/?path=/&previewToken=1.x")
check("preview recusa token inválido", status == 403, str(status))

print()
print(f"{sum(results)}/{len(results)} verificações passaram")
sys.exit(0 if all(results) else 1)
