"""Generate remaining docs/screens/{ID}/uk-design.md from index.vue static scan."""
from __future__ import annotations

import re
from datetime import date
from pathlib import Path

FN_VIEW = Path("uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view")
OUT = Path("docs/screens")
TODAY = date.today().isoformat()

done = {p.name for p in OUT.iterdir() if p.is_dir() and (p / "uk-design.md").exists()}


def screen_id_from_rel(rel: str) -> str:
    parts = rel.replace("\\", "/").split("/")
    mod, num, var = parts[0], parts[1], parts[2]
    return f"{mod.upper()}{num}_{var.upper()}"


def classify(text: str, sid: str) -> dict:
    has_actions = "#actions" in text
    md = "app-master-detail-layout" in text
    form = "app-form-layout" in text
    dash = "app-dashboard-layout" in text
    pair = "app-pair-layout" in text
    report = "app-report-layout" in text
    workspace = "app-workspace-layout" in text
    approval = "app-approval-layout" in text
    tabs = "nts-tab-panel" in text
    tgrid = "nts-t-grid" in text
    glist = "nts-grid-list" in text
    html_table = "<table" in text
    native_input = bool(re.search(r"<input\b", text))
    screen_header = "nts-screen-header" in text

    gaps: list[str] = []
    prio = "low"
    ext = "no"

    if sid.startswith("DEMO001"):
        archetype = "Component Catalog / Demo (FN)"
        kinjiro = "N/A — catalog"
        layout = "catalog shell / app-page-layout"
        ext = "yes — component catalog"
        prio = "none"
        gaps = ["Catalog-only — out of product Phase 2 scope"]
    elif sid.startswith("HBM") or sid in ("FFR003_A", "FUNC001_A"):
        archetype = "Stub / Catalog host"
        kinjiro = "N/A"
        layout = "app-page-layout"
        ext = "yes — stub"
        prio = "none"
        gaps = ["Stub/catalog host — minimal OK"]
    elif sid.startswith(("HOME", "SIIF")):
        archetype = "Hub Dashboard (FN extension)"
        kinjiro = "Mẫu 1 (hub analog)"
        layout = "app-page-layout + app-dashboard-layout"
        ext = "yes — KPI hub"
        prio = "low" if has_actions else "medium"
        if not has_actions:
            gaps.append("Ensure hub commands in #actions")
    elif dash:
        archetype = "Dashboard / Hub"
        kinjiro = "Mẫu 1"
        layout = "app-page-layout + app-dashboard-layout" if "app-page-layout" in text else "app-dashboard-layout"
        ext = "yes" if sid.startswith(("CF001", "FOV", "HOME", "SIIF")) else "no"
        prio = "low" if has_actions else "medium"
        if not has_actions:
            gaps.append("Move criteria/commands to #actions")
    elif approval:
        archetype = "Approval (9)"
        kinjiro = "Approval"
        layout = "app-page-layout + app-approval-layout"
        prio = "low"
    elif report:
        archetype = "Report (6)"
        kinjiro = "Report"
        layout = "app-report-layout"
        prio = "medium" if "#toolbar" in text and not has_actions else "low"
        if "#toolbar" in text and not has_actions:
            gaps.append("Map report #toolbar → page #actions if needed")
    elif md and tabs:
        archetype = "Master-Detail (5) + Tabbed (10)"
        kinjiro = "Mẫu 2"
        layout = "app-page-layout + nts-tab-panel + app-master-detail-layout"
        prio = "medium" if glist and not tgrid else "low"
    elif md:
        archetype = "Master-Detail (5) + Form (8)"
        kinjiro = "Mẫu 2"
        layout = "app-page-layout + app-master-detail-layout"
        prio = "medium" if glist and not tgrid else "low"
    elif form and not md:
        archetype = "Form Entry (8)"
        kinjiro = "Mẫu 3 / Form"
        layout = "app-page-layout + app-form-layout"
        prio = "low"
    elif pair:
        archetype = "Pair Table‖Chart"
        kinjiro = "Analytics pair"
        layout = "app-page-layout + app-pair-layout"
        ext = "yes" if sid.startswith(("CFO", "CF", "CBM", "APAR")) else "no"
        prio = "low"
    elif workspace:
        archetype = "Sidebar Workspace (3)"
        kinjiro = "Mẫu 3"
        layout = "app-workspace-layout"
        prio = "low"
    elif tabs:
        archetype = "Tabbed Inquiry / Analytics"
        kinjiro = "Tabbed (10)"
        layout = "app-page-layout + nts-tab-panel"
        ext = "yes" if sid.startswith("CFO") else "no"
        prio = "low" if has_actions else "medium"
        if not has_actions:
            gaps.append("Ensure #actions present")
    else:
        archetype = "Page / Form"
        kinjiro = "Form (8)"
        layout = "app-page-layout" if "app-page-layout" in text else "custom"
        prio = "low" if has_actions else "medium"
        if not has_actions:
            gaps.append("Add/verify #actions")

    if glist and not tgrid and "Master-Detail" in archetype:
        gaps.append("Master nts-grid-list → nts-t-grid (P1)")
        if prio == "low":
            prio = "medium"
    if html_table and "catalog" not in archetype.lower() and "Stub" not in archetype:
        gaps.append("HTML table — migrate to grid unless ADR report/matrix")
    if native_input and "DEMO" not in sid and "Stub" not in archetype:
        gaps.append("Native <input> → nts-* editor (P2)")
    if screen_header:
        gaps.append("nts-screen-header → #actions (P0)")
        prio = "high"
    if (
        not has_actions
        and "DEMO" not in sid
        and "Stub" not in archetype
        and "Catalog" not in archetype
        and prio != "none"
    ):
        gaps.append("Missing #actions — add function bar (P0)")
        prio = "high"

    if sid.endswith(("_B", "_C")) and not sid.startswith("DEMO"):
        archetype = "Dialog / Sub-screen (modal or settings variant)"
        kinjiro = "Dialog shell"
        layout = "ScreenDialog / app-page-layout"
        gaps = [g for g in gaps if "Missing #actions" not in g]
        gaps.append("Dialog footer — screen-dialog-footer / #actions pattern")
        prio = "low"
        ext = "no"

    if "Master-Detail" in archetype:
        uk_ref = "view/cas/001/a/index.xhtml"
    elif "Hub" in archetype or "Dashboard" in archetype:
        uk_ref = "view/cps/018/a/index.xhtml"
    elif "Dialog" in archetype:
        uk_ref = "master/dialog.xhtml"
    elif "Form" in archetype:
        uk_ref = "view/cmm/001/a/index.xhtml"
    else:
        uk_ref = "view/cps/010/a/index.xhtml"

    if not gaps:
        gaps = ["Structure review — no major gap from static scan"]

    return {
        "archetype": archetype,
        "kinjiro": kinjiro,
        "layout": layout,
        "ext": ext,
        "prio": prio,
        "gaps": gaps,
        "uk_ref": uk_ref,
        "has_actions": has_actions,
        "tgrid": tgrid,
        "glist": glist,
        "tabs": tabs,
        "md": md,
        "form": form,
        "pair": pair,
        "dash": dash,
    }


def write_md(sid: str, rel: str, meta: dict) -> None:
    path = OUT / sid
    path.mkdir(parents=True, exist_ok=True)
    gap_rows = "\n".join(
        f"| {i + 1} | (scan) | {g} | — |" for i, g in enumerate(meta["gaps"])
    )
    signals = []
    if meta["has_actions"]:
        signals.append("#actions")
    if meta["md"]:
        signals.append("MD")
    if meta["form"]:
        signals.append("form")
    if meta["tabs"]:
        signals.append("tabs")
    if meta["tgrid"]:
        signals.append("nts-t-grid")
    if meta["glist"]:
        signals.append("nts-grid-list")
    if meta["pair"]:
        signals.append("pair")
    if meta["dash"]:
        signals.append("dashboard")
    sig = ", ".join(signals) or "minimal"
    role = (
        "dialog/sub"
        if "Dialog" in meta["archetype"]
        else (
            "catalog/stub"
            if "DEMO" in sid or "Stub" in meta["archetype"] or "Catalog" in meta["archetype"]
            else "main"
        )
    )
    css = sid.lower().replace("_", "-")
    actions_note = "✅ detected" if meta["has_actions"] else "⚠ MISSING / dialog footer"
    grid_note = (
        "nts-t-grid SoT ✅"
        if meta["tgrid"]
        else (
            "nts-grid-list — prefer nts-t-grid for catalogs"
            if meta["glist"]
            else "n/a or custom"
        )
    )
    tabs_note = "nts-tab-panel ✅" if meta["tabs"] else "n/a"
    actions_yn = "yes" if meta["has_actions"] else "no / N/A"

    content = f"""---
screen_id: {sid}
status: draft
uk_reference: {meta['uk_ref']}
uk_archetype: {meta['archetype']}
kinjiro_pattern: {meta['kinjiro']}
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/{rel}/
fn_layout: {meta['layout']}
design_md_version: 1
author: agent
date: {TODAY}
scan_signals: {sig}
---

# {sid} — UK UI Design Specification

## 1. Purpose
**User task:** Operate `{sid}` in UK shell (verbs in VM).
**Screen role:** {role}
**In scope UI:** layout regions, function bar, nts-* components
**Out of scope:** VM/API/@Bean business rules

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | {meta['archetype']} |
| Kinjiro mẫu | {meta['kinjiro']} |
| UK REF path | {meta['uk_ref']} |
| FN content layout | {meta['layout']} |
| FN extension? | {meta['ext']} |

## 3. Region Architecture (ASCII)

```text
ScreenLayout [inherited]
│
├─ #functions-area  ← #actions {actions_note}
│
└─ #contents-area
     └─ {meta['layout']}
          └─ signals: {sig}
```

## 4. UK Source Evidence
| # | UK region | UK file | FN region | FN component |
|---|-----------|---------|-----------|--------------|
| 1 | #functions-area | {meta['uk_ref']} | #actions | nts-button / nts-button-link |
| 2 | #contents-area | same | body | app-*-layout + nts-* |

## 5. Function Bar Specification
- Detected: **{actions_yn}**
- Phase 2: keep Save/Delete/Export in `#actions` (or dialog footer for `_B`/`_C`).

## 6. Content Sections
- Layout: `{meta['layout']}`
- Grid: {grid_note}
- Tabs: {tabs_note}

## 7. Component Inventory
Static scan: `{sig}` — expand at Phase 2 from index.vue.

## 8. Gap Analysis — Current vs Target
| # | Current | Target / Gap | Severity |
|---|---------|--------------|----------|
{gap_rows}

## 9. CSS & Density
- Classes: `.{css}-*` spacing only — no chrome overrides

## 10. Validation & Feedback
- ui-notification / dialog service — no alert()

## 11. Navigation
- path: `{rel}` · screenId: `{sid}`

## 12. Exceptions & ADR
| Exception | Reason |
|-----------|--------|
| Auto-draft from static scan | Refine at Phase 2 if domain ADR needed |

## 13. Acceptance Checklist
- [ ] Archetype matches task
- [ ] Single function bar (#actions or dialog footer)
- [ ] app-*-layout
- [ ] Grid SoT where catalog
- [ ] Tabs = nts-tab-panel (not chips)

## 14. Implementation Notes
- Touch: `index.vue` (+ style) only
- DO NOT touch: `*.vm.ts` rules, routing-graph
- Phase 2 priority: **{meta['prio']}**
- Gold refs: CF101_A · SYS101_A · APAR003_A
"""
    (path / "uk-design.md").write_text(content, encoding="utf-8")


def main() -> None:
    written = []
    for idx in FN_VIEW.rglob("index.vue"):
        rel_parts = idx.relative_to(FN_VIEW).parts
        if len(rel_parts) != 4:
            continue
        rel = "/".join(rel_parts[:3])
        sid = screen_id_from_rel(rel)
        if sid in done:
            continue
        text = idx.read_text(encoding="utf-8", errors="ignore")
        meta = classify(text, sid)
        write_md(sid, rel, meta)
        written.append((sid, meta["prio"], meta["archetype"][:48]))

    total = sum(1 for p in OUT.iterdir() if p.is_dir() and (p / "uk-design.md").exists())
    print(f"Wrote {len(written)} files; TOTAL_MD={total}")
    for sid, prio, arch in sorted(written):
        print(f"  {sid:16} prio={prio:8} {arch}")


if __name__ == "__main__":
    main()
