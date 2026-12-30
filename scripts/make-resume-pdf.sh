#!/usr/bin/env bash
# Rebuilds public/reuben-ingber-resume.pdf from the /resume/ page, in the site's fonts.
# Run after changing src/data/work.ts or src/pages/resume.astro, then commit the PDF.
# Needs WeasyPrint (pip install weasyprint) and network access to GitHub for the fonts.
set -euo pipefail
cd "$(dirname "$0")/.."

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir -p "$work/fonts"
base="https://raw.githubusercontent.com/google/fonts/main/ofl"
curl -sfL -o "$work/fonts/Newsreader.ttf" "$base/newsreader/Newsreader%5Bopsz,wght%5D.ttf"
curl -sfL -o "$work/fonts/Newsreader-Italic.ttf" "$base/newsreader/Newsreader-Italic%5Bopsz,wght%5D.ttf"
curl -sfL -o "$work/fonts/HankenGrotesk.ttf" "$base/hankengrotesk/HankenGrotesk%5Bwght%5D.ttf"
cp scripts/resume-pdf.css "$work/resume-pdf.css"

PUBLIC_CLOUDINARY_CLOUD_NAME="${PUBLIC_CLOUDINARY_CLOUD_NAME:-dt3vcpkj6}" npm run build >/dev/null
# Remote stylesheets (Google Fonts) are dropped so the local fonts are used.
sed -E 's#<link[^>]*fonts.googleapis[^>]*>##g' dist/resume/index.html > "$work/resume.html"

weasyprint --base-url "$work/" -s "$work/resume-pdf.css" "$work/resume.html" public/reuben-ingber-resume.pdf
echo "Wrote public/reuben-ingber-resume.pdf"
