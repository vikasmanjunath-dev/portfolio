#!/usr/bin/env python3
"""Mechanical doc gates G1 (links), G2 (IDs), G3 (headers), G8 (claim words). Usage: python3 tools/docs_check.py
Skips docs/DOC_ENGINEER.md (the master prompt contains templates and placeholders)."""
import re, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = [p for p in (ROOT / "docs").rglob("*.md") if p.name != "DOC_ENGINEER.md"]
FIELDS = ["Version:", "Status:", "Owner:", "Reader:", "Answers:", "Classification:", "Source of truth:", "Current as of:"]
ID_ROW = re.compile(r"^\|\s*((?:FR|NFR|CL|TH|F|D|OQ|A|R|E)-\d{2,3})[ ,|]")
WORDS = re.compile(r"\b(fast|secure|accessible|robust|production-ready|accurate)\b", re.I)
errors, warns, ids = [], [], {}
for p in DOCS:
    text = p.read_text(encoding="utf-8"); rel = p.relative_to(ROOT)
    head = "\n".join(text.splitlines()[:8])
    for f in FIELDS:
        if f not in head: errors.append(f"G3 {rel}: missing header field {f}")
    if "## Document control" not in text: errors.append(f"G3 {rel}: no Document control table")
    in_code = False
    for n, line in enumerate(text.splitlines(), 1):
        if line.startswith("```"): in_code = not in_code
        if in_code: continue
        for m in re.finditer(r"\]\(([^)#\s]+)(#[^)]*)?\)", line):
            t = m.group(1)
            if re.match(r"[a-z]+:", t): continue
            if not (p.parent / t).resolve().exists(): errors.append(f"G1 {rel}:{n}: broken link {t}")
        m = ID_ROW.match(line)
        if m and p.name != "GLOSSARY.md":
            key = m.group(1)
            if key in ids and ids[key] != str(rel): errors.append(f"G2 {key} defined in {ids[key]} and {rel}")
            ids.setdefault(key, str(rel))
        if WORDS.search(line) and not re.search(r"\d", line) and line.startswith("|") is False and "must not" not in line:
            warns.append(f"G8 {rel}:{n}: quality word without a number")
for w in warns: print("warn", w)
for e in errors: print("ERROR", e)
print(f"docs_check: {len(errors)} errors, {len(warns)} warnings, {len(DOCS)} documents, {len(ids)} IDs")
sys.exit(1 if errors else 0)
