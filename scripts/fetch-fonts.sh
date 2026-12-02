#!/usr/bin/env bash
# Downloads the official Thmanyah font files into public/fonts/.
# The license (font.thmanyah.com/licenses) allows use on websites/apps
# but forbids redistributing the files, so they are not committed to git.
set -euo pipefail
mkdir -p "$(dirname "$0")/../public/fonts"
cd "$(dirname "$0")/../public/fonts"
BASE="https://framerusercontent.com/assets"
curl -fsSL -o thm-serif-display-black.woff2 "$BASE/nnypLYbKUZkzxb2fSq2xv8ipY.woff2"
curl -fsSL -o thm-serif-display-bold.woff2  "$BASE/rr1nqTnEDEZ0JxjHNdnRm6q0jdY.woff2"
curl -fsSL -o thm-serif-text.woff2          "$BASE/3WPjrTAizPcMoDaKDtKdNB0Jo50.woff2"
curl -fsSL -o thm-serif-text-med.woff2      "$BASE/bsVNF5mKouPfUJiPWsBKDU324NM.woff2"
curl -fsSL -o thm-sans-bold.woff2           "$BASE/0SzM07uZ5RKGQlPCh6YyxMpGsaM.woff2"
echo "Done. Fonts are from font.thmanyah.com — check the license before publishing."
