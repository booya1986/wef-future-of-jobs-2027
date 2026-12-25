#!/usr/bin/env python3
"""Build data/report-index.json from the WEF Future of Jobs 2027 PDF.

Usage: python3 scripts/build_index.py /path/to/WEF_Future_of_Jobs_Report_2027.pdf
Each entry is one passage: {"p": pdf_page, "t": text}. Needs pdftotext (poppler).
"""
import json, re, subprocess, sys, pathlib

pdf = sys.argv[1]
pages = int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", pdf], capture_output=True, text=True).stdout).group(1))
out, MAX = [], 900

def clean(t):
    t = re.sub(r"(\w)-\n(\w)", r"\1\2", t)
    t = re.sub(r"\s*\n\s*", " ", t)
    return re.sub(r"\s{2,}", " ", t).strip()

for p in range(1, pages + 1):
    raw = subprocess.run(["pdftotext", "-f", str(p), "-l", str(p), pdf, "-"], capture_output=True, text=True).stdout
    paras = [clean(x) for x in re.split(r"\n\s*\n", raw)]
    buf = ""
    for para in paras:
        if not para or re.fullmatch(r"[\d\s.,%–-]+|Future of Jobs Report 2027|December 2026", para):
            continue
        if len(buf) + len(para) + 1 <= MAX:
            buf = (buf + " " + para).strip()
        else:
            if len(buf) >= 60:
                out.append({"p": p, "t": buf})
            buf = para[:MAX * 2]
    if len(buf) >= 60:
        out.append({"p": p, "t": buf})

dest = pathlib.Path(__file__).resolve().parent.parent / "data" / "report-index.json"
dest.parent.mkdir(exist_ok=True)
dest.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(f"{len(out)} passages, {dest.stat().st_size // 1024} KB -> {dest}")
