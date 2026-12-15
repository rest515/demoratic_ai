#!/usr/bin/env python3
"""Append new cases to data/cases.json (weekly research sync).

Usage (from repo root):  python3 tools/add_cases.py new_cases.json
new_cases.json is a list of objects with these fields:
  ko, en, country, branch, domain, verdict, stage, of, by, for   (required, values as in the 서재 색인 row)
  overlap [list], layer [1-2 of earth infra data dev labor service user gov],
  desc {ko, en, ja}, source (http URL or omit), note (ko one line or omit),
  mark (optional list: ["ai4d"] for digital democracy cases that use AI as a tool)
Rows whose ko name already exists are skipped. id = max id + 1. reviewed is always false.
After this, run: python3 tools/build.py
"""
import json, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
P = ROOT / "data/cases.json"
BRANCH = {"민주적 AI", "디지털 민주주의", "디지털 공공재", "생태·평화"}
VERDICT = {"민주적 AI", "공익 기술", "인접 범주", "경계선", "반례", "기반 사례"}
STAGE = {"운영", "시범", "제안", "종료", "사고"}
AXIS = {"서", "일부", "빔", "·"}
LAYER = {"earth", "infra", "data", "dev", "labor", "service", "user", "gov"}

def check(r):
    errs = []
    for k in ("ko", "en", "country", "branch", "domain", "verdict", "stage", "of", "by", "for"):
        if not r.get(k): errs.append(f"missing {k}")
    if r.get("branch") not in BRANCH: errs.append("branch")
    if r.get("verdict") not in VERDICT: errs.append("verdict")
    if r.get("stage") not in STAGE: errs.append("stage")
    for a in ("of", "by", "for"):
        if r.get(a) not in AXIS: errs.append(a)
    lay = r.get("layer") or []
    if not (1 <= len(lay) <= 2 and set(lay) <= LAYER): errs.append("layer")
    d = r.get("desc") or {}
    if not all(d.get(l) for l in ("ko", "en", "ja")): errs.append("desc ko/en/ja")
    if r.get("source") and not str(r["source"]).startswith("http"): errs.append("source")
    return errs

def main():
    data = json.loads(P.read_text(encoding="utf-8"))
    new = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"))
    names = {r["ko"] for r in data}
    nid = max(r["id"] for r in data) + 1
    added = 0
    for r in new:
        if r["ko"] in names:
            print("skip (exists):", r["ko"]); continue
        e = check(r)
        if e:
            print("REJECT", r.get("ko"), e); continue
        row = {k: r[k] for k in ("ko", "en", "country", "branch", "domain", "verdict", "stage", "of", "by", "for")}
        row.update(overlap=r.get("overlap", []), combo=r.get("combo", []), reviewed=False, id=nid, scope="base" if r["verdict"] == "기반 사례" else "ai",
                   layer=r["layer"], desc=r["desc"])
        if r.get("source"): row["source"] = r["source"]
        if r.get("note"): row["note"] = r["note"]
        if r.get("mark"): row["mark"] = r["mark"]
        data.append(row); names.add(r["ko"]); nid += 1; added += 1
        print("added", row["id"], row["ko"])
    P.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    print("total", len(data), "added", added)

if __name__ == "__main__":
    main()
