# Fetch the CC0 model packs from npm and write optimized, self-contained .glb files to art3d/models/.
# Run from anywhere: bash tools/art/fetch-models.sh   (needs node/npm; Blender is not needed)
# The packs: KayKit and Kenney models mirrored in the `hearthling` package, and Quaternius/Kenney models in
# `@netforge/asset-library-files` (both list their sources; every model used here is CC0 1.0).
set -e
T="$(cd "$(dirname "$0")" && pwd)"; G="$(dirname "$(dirname "$T")")"; OUT="$G/art3d/models"
W="$(mktemp -d)"; trap 'rm -rf "$W"' EXIT
cd "$W" && npm init -y >/dev/null && npm i -q --no-audit --no-fund @gltf-transform/cli@4.5.1 >/dev/null
for p in hearthling@0.2.0 @netforge/asset-library-files@0.2.0; do
  n="${p%@*}"; n="${n##*/}"; mkdir -p "$n"; npm pack -q "$p" >/dev/null; tar xzf ./*.tgz -C "$n"; rm ./*.tgz
done
mkdir -p "$OUT"
grep -v '^#' "$T/models.txt" | while read -r id pkg path; do
  [ -z "$id" ] && continue
  [ "$pkg" = netforge ] && pkg=asset-library-files
  ./node_modules/.bin/gltf-transform optimize "$pkg/package/$path" "$OUT/$id.glb" --compress meshopt --texture-compress false --simplify false >/dev/null
  echo "$id $(wc -c < "$OUT/$id.glb")"
done
