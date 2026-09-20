# -*- coding: utf-8 -*-
"""Initial violation inventory — English/jargon on L1 display text."""
from __future__ import annotations

import json
import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")

# Common bare English / jargon likely on screens (before dictionary)
SEED_BANNED = [
    r"\bWACC\b", r"\bCAPM\b", r"\bROE\b", r"\bROA\b", r"\bROI\b", r"\bNPV\b",
    r"\bIRR\b", r"\bDSCR\b", r"\bICR\b", r"\bDSO\b", r"\bDPO\b", r"\bDIO\b",
    r"\bCCC\b", r"\bEBITDA\b", r"\bEBIT\b", r"\bNWC\b", r"\bEVA\b",
    r"\bLGD\b", r"\bPD\b", r"\bBasel\b", r"\bcovenant\b", r"\bheadroom\b",
    r"\bbreach\b", r"\butil(?:ization)?\b", r"\bas[- ]?of\b", r"\basOf\b",
    r"\bbaseline\b", r"\boverride\b", r"\bWatch\b", r"\bPublish\b",
    r"\bDraft\b", r"\bCERT\b", r"\bTruthStore\b", r"\bfeed\b",
    r"\bSync\b", r"\bImport\b", r"\bExport\b", r"\bMatch\b",
    r"\bunmatched\b", r"\bstale\b", r"\bqueue\b", r"\bpipeline\b",
    r"\bschema\b", r"\bquality\b", r"\bmateriality\b", r"\brecon\b",
    r"\bParamOps\b", r"\bDecision\b", r"\bPosition\b", r"\bAging\b",
    r"\bFacility\b", r"\bTCTD\b", r"\bVB-?\d+\b", r"\bDupont\b",
    r"\bDuPont\b", r"\bZ[- ]?Score\b", r"\bAltman\b", r"\bBeta\b",
    r"\bERP\b", r"\bRf\b", r"\bRm\b", r"\bRd\b", r"\bRe\b",
    r"\bD/V\b", r"\bD/E\b", r"\bE/V\b", r"\blive\b", r"\bOK\b",
    r"\bMap OK\b", r"\bdisabled\b", r"\bpreview\b", r"\bsandbox\b",
    r"\bmock\b", r"\bAPI\b", r"\bGET\b", r"\bPUT\b", r"\bPOST\b",
    r"\bfixture\b", r"\bsourceClass\b", r"\bPublishedDraft\b",
]

TAG_TEXT = re.compile(
    r">([^<]{2,200})<",
)
ATTR_LABEL = re.compile(
    r'(?:aria-label|title|placeholder)=["\']([^"\']+)["\']',
    re.I,
)


def main() -> None:
    hits = []
    for dirpath, _, files in os.walk(ROOT):
        for fn in files:
            if fn not in ("section.html", "screen.js"):
                continue
            path = os.path.join(dirpath, fn)
            text = open(path, encoding="utf-8").read()
            # strip script strings that are code identifiers carefully — still scan display strings
            for i, line in enumerate(text.splitlines(), 1):
                if fn.endswith(".js"):
                    # skip pure code lines without quotes that look like UI
                    if "textContent" not in line and "innerHTML" not in line and "flash(" not in line and "'" not in line and '"' not in line:
                        if not re.search(r">[A-Za-z]", line):
                            continue
                for pat in SEED_BANNED:
                    for m in re.finditer(pat, line, re.I):
                        # allow if already in parentheses after Vietnamese? still flag for inventory
                        hits.append(
                            {
                                "file": os.path.relpath(path, ROOT).replace("\\", "/"),
                                "line": i,
                                "term": m.group(0),
                                "snippet": line.strip()[:160],
                            }
                        )
    # aggregate by term
    by_term = {}
    for h in hits:
        by_term.setdefault(h["term"].lower(), []).append(h)
    out = {
        "n_hits": len(hits),
        "n_terms": len(by_term),
        "by_term": {k: len(v) for k, v in sorted(by_term.items(), key=lambda x: -len(x[1]))},
        "sample": hits[:80],
    }
    path = os.path.join(os.path.dirname(__file__), "vn-term-violations.json")
    json.dump(out, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("hits", len(hits), "terms", len(by_term))
    for k, n in list(out["by_term"].items())[:40]:
        print(f"  {n:4}  {k}")
    print("wrote", path)


if __name__ == "__main__":
    main()
