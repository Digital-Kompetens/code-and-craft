#!/usr/bin/env sh
# Makes the handbook as a Word file, for reading offline, printing and
# notes. Run from the repository root after npm run build; the file goes
# into dist/ and is published next to the app on GitHub Pages.
# Needs pandoc (the deploy workflow installs it).
set -e
pandoc handbooks/github-guide.md \
  --from gfm \
  --to docx \
  --resource-path handbooks \
  --metadata lang=sv-SE \
  --lua-filter scripts/handbook-docx/folds.lua \
  --output dist/github-guide-handbook.docx
