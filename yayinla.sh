#!/bin/bash
# Cloudflare Pages icin yalnizca ana site ve ornekleri _site klasorune hazirlar.
set -e
rm -rf _site && mkdir _site
cp -r index.html *-web-sitesi web-sitesi-fiyatlari d91d0cdc01b3af3bbd6a1ee02a432805.txt _redirects google-dogrulama.txt google8ed0986d3bef0ac3.html 404.html robots.txt sitemap.xml ortak ornek-otel otel psikolog kuafor restoran oto-servis sigorta _site/
find _site -name '*.html' -exec sed -i 's#https://dokuzluoglu-bilisim.github.io/ornek-siteler/#https://dokuzluoglubilisim.pages.dev/#g' {} +
