# Rebuild art3d/vendor/three.js: three.js plus its glTF loader, SkeletonUtils and the meshopt decoder, as one
# minified script that sets globalThis.THREE. Run from anywhere: bash tools/art/build-three.sh
set -e
T="$(cd "$(dirname "$0")" && pwd)"; G="$(dirname "$(dirname "$T")")"; W="$(mktemp -d)"; trap 'rm -rf "$W"' EXIT
cd "$W" && npm init -y >/dev/null && npm i -q --no-audit --no-fund three@0.187.0 esbuild@0.28.2 >/dev/null
cat > entry.js <<'X'
import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
globalThis.THREE = Object.assign({}, T, { GLTFLoader, SkeletonUtils, MeshoptDecoder });
X
npx esbuild entry.js --bundle --minify --format=iife --legal-comments=none --outfile="$G/art3d/vendor/three.js"
echo "/* three.js r187 (MIT, https://threejs.org) with GLTFLoader, SkeletonUtils and MeshoptDecoder; rebuild: bash tools/art/build-three.sh */" | cat - "$G/art3d/vendor/three.js" > "$W/t.js" && mv "$W/t.js" "$G/art3d/vendor/three.js"
