#!/usr/bin/env python3
"""Produce android/assets/www: the web app as a single classic script with local fonts.

The web app in the repository root uses native ES modules, which a file:// page
inside a WebView cannot load. This script concatenates the modules in dependency
order, strips import/export, replaces the Google Fonts link with bundled woff2
files, and writes everything into android/assets/www.
"""

import os
import re
import shutil
import sys
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, "assets")
OUT = os.path.join(HERE, "assets", "www")
ORDER = ["i18n.js", "templates.js", "engine.js", "ai.js", "app.js"]

shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(os.path.join(OUT, "assets", "js"))

shutil.copytree(os.path.join(SRC, "css"), os.path.join(OUT, "assets", "css"))
shutil.copytree(os.path.join(SRC, "img"), os.path.join(OUT, "assets", "img"))

parts = []
for name in ORDER:
    src = open(os.path.join(SRC, "js", name), encoding="utf-8").read()
    src = re.sub(r"^\s*import\s+[^;]+;\s*$", "", src, flags=re.M)
    src = re.sub(r"^export\s+", "", src, flags=re.M)
    parts.append("/* ==== %s ==== */\n%s" % (name, src))

bundle = "(function(){\n'use strict';\n" + "\n\n".join(parts) + "\n})();\n"
open(os.path.join(OUT, "assets", "js", "bundle.js"), "w", encoding="utf-8").write(bundle)

FONTS = os.path.join(OUT, "assets", "fonts")
os.makedirs(FONTS, exist_ok=True)
UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
)
FAMILY = "IBM+Plex+Sans+Arabic:wght@400;500;600;700"
KEEP = ("arabic", "latin")


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    return urllib.request.urlopen(req, timeout=60).read()


faces = []
try:
    css = get("https://fonts.googleapis.com/css2?family=%s&display=swap" % FAMILY).decode("utf-8")
    blocks = re.split(r"/\*\s*([a-z\-]+)\s*\*/", css)
    i = 1
    while i + 1 <= len(blocks) - 1:
        label, body = blocks[i], blocks[i + 1]
        i += 2
        if label not in KEEP:
            continue
        weight = re.search(r"font-weight:\s*(\d+)", body)
        url = re.search(r"url\((https://[^)]+\.woff2)\)", body)
        if not url:
            continue
        fname = "plex-%s-%s.woff2" % (weight.group(1) if weight else "400", label)
        open(os.path.join(FONTS, fname), "wb").write(get(url.group(1)))
        faces.append(
            re.sub(r"url\(https://[^)]+\.woff2\)", "url('../fonts/%s')" % fname, body).strip()
        )
except Exception as exc:  # noqa: BLE001
    print("font download failed:", exc, file=sys.stderr)

if faces:
    open(os.path.join(OUT, "assets", "css", "fonts.css"), "w", encoding="utf-8").write(
        "\n".join(faces)
    )

html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
html = re.sub(r"<link\b[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>\s*", "", html)
html = html.replace(
    '<link rel="stylesheet" href="assets/css/styles.css" />',
    '<link rel="stylesheet" href="assets/css/fonts.css" />\n'
    '    <link rel="stylesheet" href="assets/css/styles.css" />',
)
html = html.replace(
    '<script type="module" src="assets/js/app.js"></script>',
    '<script src="assets/js/bundle.js"></script>',
)
open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(html)
shutil.copy(os.path.join(ROOT, "manifest.webmanifest"), OUT)

total = sum(
    os.path.getsize(os.path.join(r, f)) for r, _d, fs in os.walk(OUT) for f in fs
)
print("wrote %s (%d bytes)" % (OUT, total))
