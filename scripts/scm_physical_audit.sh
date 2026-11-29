#!/usr/bin/env bash
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

version=v1.0.0
sha=$(git rev-parse HEAD)
git diff --quiet HEAD -- || { echo 'Hay cambios en archivos versionados.' >&2; exit 1; }

printf 'Auditoría física %s | candidato %s-rc1 | commit %s\n' "$version" "$version" "$sha"
printf 'Hora UTC: %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)"
for ruta in .env.example migrations/001-investigacion.sql README.md package.json package-lock.json; do
    git cat-file -e "HEAD:$ruta"
    test -s "$ruta"
    printf 'Presente y versionado: %s\n' "$ruta"
done
test -z "$(git ls-files --cached --ignored --exclude-standard)"

mkdir -p dist
bom="dist/BOM_MANIFEST_$version.sha256"
temporal=$(mktemp "dist/.bom.XXXXXX")
trap 'rm -f "$temporal"' EXIT
git ls-tree -r -z --name-only "$sha" |
    while IFS= read -r -d '' ruta; do
        shasum -a 256 -- "$ruta"
    done > "$temporal"
shasum -a 256 -c "$temporal"
mv "$temporal" "$bom"
printf 'BOM verificado (%s archivos): %s\n' "$(wc -l < "$bom" | tr -d ' ')" "$bom"
shasum -a 256 "$bom"
