#!/usr/bin/env bash
# Regenerate the README screenshots from the built gallery.
set -euo pipefail

node packages/compiler/cli.mjs build
mkdir -p docs

shot() {
  local target="$1" out="$2"
  chromium --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
    --window-size=1400,1800 --screenshot="$out" "$target" 2>/dev/null || \
    google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
      --window-size=1400,1800 --screenshot="$out" "$target" 2>/dev/null
}

shot "file://$PWD/dist/index.html" docs/preview.png

sed 's/<html lang="en" data-theme="light">/<html lang="en" data-theme="dark">/' \
  dist/index.html > /tmp/yui-dark.html
shot "file:///tmp/yui-dark.html" docs/preview-dark.png

echo "wrote docs/preview.png and docs/preview-dark.png"
