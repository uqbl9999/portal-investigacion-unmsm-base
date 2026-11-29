#!/usr/bin/env bash
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
base=${1:-7915ceb}
git merge-base --is-ancestor "$base" HEAD
git log --format='%h%x09%s' "$base..HEAD" | (
    estado=0
    while IFS=$'\t' read -r sha asunto; do
        pruebas=""
        [[ "$asunto" != *'[US-07]'* ]] || pruebas+=" tests/unit/lineas.test.js features/lineas.feature"
        [[ "$asunto" != *'[US-11]'* ]] || pruebas+=" tests/unit/scopus.test.js"
        [[ "$asunto" != *'[US-12]'* ]] || pruebas+=" tests/unit/wos.test.js"
        resultado=VERIFICADO
        if [[ ! "$asunto" =~ ^(feat|test|refactor|chore|docs)\([a-z-]+\):[[:space:]] || -z "$pruebas" ]]; then
            resultado=OBSERVADO
        fi
        for prueba in $pruebas; do
            git cat-file -e "HEAD:$prueba" || resultado=OBSERVADO
        done
        [[ "$resultado" == VERIFICADO ]] || estado=1
        printf '%s | %s | %s |%s\n' "$sha" "$resultado" "$asunto" "$pruebas"
    done
    exit "$estado"
)
