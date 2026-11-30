#!/usr/bin/env python3
"""Make the standalone (GitHub Pages) copy of the Yantra Colour Studio from the artifact's index.html.

Usage: python3 standalone.py SRC_DIR OUT_DIR
Copies index.html (patched), yantra.svg, presets.json, ziggurat.json, areas.json.
"""
import os, shutil, sys

src, out = sys.argv[1], sys.argv[2]
here = os.path.dirname(os.path.abspath(__file__))
s = open(os.path.join(src, "index.html"), encoding="utf-8").read()
shim = open(os.path.join(here, "standalone_shim.js"), encoding="utf-8").read()


def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:70], s.count(a))
    s = s.replace(a, b)


# the stand-in for Claude's runtime goes before the page's own script
rep("<script>\n", "<script>" + shim + "</script>\n<script>\n")
# Save is for everyone here (palettes stay in each visitor's browser); Calibrate stays hidden (no owner)
rep('$("saveHead").hidden = $("saveRow").hidden = !isOwner;',
    '$("saveHead").hidden = $("saveRow").hidden = !(isOwner || window.__standalone);')
rep("Saved palettes are stored with this page, so Claude can read them.",
    "Saved palettes are kept in this browser only.")
rep("Couldn't save: ", "Couldn't save: ")  # sanity: the save path exists

os.makedirs(out, exist_ok=True)
open(os.path.join(out, "index.html"), "w", encoding="utf-8").write(s)
for f in ["yantra.svg", "presets.json", "ziggurat.json", "areas.json"]:
    shutil.copy(os.path.join(src, f), os.path.join(out, f))
print("wrote", out)
