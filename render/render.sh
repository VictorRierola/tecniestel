#!/bin/bash
# Renderiza todas las escenas (o las indicadas) y actualiza src/assets.  Uso: bash render.sh [escena...]  (SKIP=1 conserva las ya hechas)
B="${BLENDER:-/c/Program Files/Blender Foundation/Blender 4.3/blender.exe}"
node signs.mjs; mkdir -p out
for s in ${@:-pasillo escalera emergencia plano mapa industria medida hogar}; do
  case $s in pasillo|escalera) size="1600 900 18";; industria) size="1200 900 14";; *) size="1200 900 12";; esac
  for m in day night; do [ -n "$SKIP" ] && [ -f out/${s}_$m.png ] && continue; "$B" -b -P scenes.py -- $s $m $size 2>&1 | grep -E "Error|Trace|MARK|^ ?Time:"; done
done
node assets.mjs
