"""Forensic inventory of git stash@{1} vs current HEAD/worktree."""
from __future__ import annotations

import collections
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
STASH = "stash@{1}"
OUT = ROOT / "docs" / "recovery"


def run(*args: str) -> str:
    r = subprocess.run(
        ["git", *args],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    return r.stdout


def bucket(path: str) -> str:
    p = path.replace("\\", "/")
    if p.startswith(".claude") or p.startswith(".cursor"):
        return "AI_CONFIG"
    if "/dist/" in p or ".generated/" in p or "codegen-stamp" in p:
        return "GENERATED"
    if p.startswith("uk.fn/") and "/view/" in p:
        return "FE_SCREEN"
    if p.startswith("uk.vue/") and (
        "/vue-ui/" in p or "/screen-runtime/src/" in p or "/build/" in p
    ):
        return "FE_PLATFORM"
    if p.startswith("uk.com/") or p.startswith("uk.at/"):
        return "FE_LEGACY_WEB"
    if p.startswith("uk.vue/"):
        return "FE_VUE_OTHER"
    if "/src/main/java/" in p or p.startswith("uk.core/"):
        return "BE"
    if p.endswith((".xlsx",)) or "formula" in p.lower() or "financial-kpi" in p.lower():
        return "FINANCIAL"
    if p.endswith((".md", ".yaml", ".yml")):
        return "DOCS"
    if p.startswith("uk.fn/"):
        return "FE_FN_OTHER"
    return "OTHER"


def screen_id_from_path(path: str) -> str | None:
    # uk.fn/.../view/data/101/a/index.vue -> DATA101_A
    p = path.replace("\\", "/")
    m = None
    import re

    m = re.search(r"/view/([a-z]+)/(\d+)/([a-z])/", p)
    if not m:
        return None
    return f"{m.group(1).upper()}{m.group(2)}_{m.group(3).upper()}"


def file_exists(path: str) -> bool:
    return (ROOT / path).exists()


def line_count_worktree(path: str) -> int | None:
    fp = ROOT / path
    if not fp.is_file():
        return None
    try:
        return len(fp.read_text(encoding="utf-8", errors="replace").splitlines())
    except OSError:
        return None


def line_count_stash(path: str) -> int | None:
    r = subprocess.run(
        ["git", "show", f"{STASH}:{path}"],
        cwd=ROOT,
        capture_output=True,
    )
    if r.returncode != 0:
        return None
    try:
        text = r.stdout.decode("utf-8", errors="replace")
    except Exception:
        return None
    return len(text.splitlines())


def numstat_for(path: str) -> tuple[int, int]:
    """added, deleted for path in stash vs first parent."""
    out = run("diff", "--numstat", f"{STASH}^1", STASH, "--", path)
    for ln in out.splitlines():
        parts = ln.split("\t")
        if len(parts) >= 3:
            a, d = parts[0], parts[1]
            if a.isdigit() and d.isdigit():
                return int(a), int(d)
    return 0, 0


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    ns = run("stash", "show", "--name-status", STASH)
    rows: list[tuple[str, str, str | None]] = []
    for ln in ns.splitlines():
        if not ln.strip():
            continue
        parts = ln.split("\t")
        if len(parts) == 2:
            rows.append((parts[0], parts[1], None))
        elif len(parts) >= 3:
            rows.append((parts[0], parts[2], parts[1]))

    by = collections.Counter(bucket(p) for _, p, _ in rows)
    ext = collections.Counter(Path(p).suffix.lower() or "(none)" for _, p, _ in rows)

    tsv_lines = ["status\tpath\told_path\tbucket"]
    for st, path, old in rows:
        tsv_lines.append(f"{st}\t{path}\t{old or ''}\t{bucket(path)}")
    (OUT / "stash1_name_status.tsv").write_text("\n".join(tsv_lines) + "\n", encoding="utf-8")

    # FE screen matrix: group by screen id
    screen_files: dict[str, list[tuple[str, str]]] = collections.defaultdict(list)
    for st, path, _ in rows:
        if bucket(path) != "FE_SCREEN":
            continue
        sid = screen_id_from_path(path) or path
        screen_files[sid].append((st, path))

    # Also FE_LEGACY under view/
    legacy_screens: dict[str, list[tuple[str, str]]] = collections.defaultdict(list)
    for st, path, _ in rows:
        if bucket(path) != "FE_LEGACY_WEB":
            continue
        if "/view/" not in path.replace("\\", "/"):
            continue
        sid = screen_id_from_path(path) or path
        legacy_screens[sid].append((st, path))

    # Deep inspect key FE files: vue/ts/css with significant churn
    deep: list[dict] = []
    candidates = [
        (st, path)
        for st, path, _ in rows
        if bucket(path) in {"FE_SCREEN", "FE_PLATFORM", "FE_LEGACY_WEB", "FE_FN_OTHER"}
        and Path(path).suffix.lower() in {".vue", ".ts", ".tsx", ".js", ".css", ".scss"}
        and "dist/" not in path
        and ".generated/" not in path
    ]

    for st, path in candidates:
        a, d = numstat_for(path)
        lc_s = line_count_stash(path)
        lc_w = line_count_worktree(path)
        exists = file_exists(path)
        # Map legacy uk.com path -> possible uk.fn path
        mapped = None
        p = path.replace("\\", "/")
        if p.startswith("uk.com/com.web/nts.uk.com.web/src/main/webapp/view/"):
            mapped = p.replace(
                "uk.com/com.web/nts.uk.com.web/src/main/webapp/view/",
                "uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/",
            )
        elif p.startswith("uk.at/at.web/nts.uk.at.web/src/main/webapp/view/"):
            mapped = p.replace(
                "uk.at/at.web/nts.uk.at.web/src/main/webapp/view/",
                "uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/",
            )
        mapped_exists = bool(mapped and file_exists(mapped))
        mapped_lc = line_count_worktree(mapped) if mapped else None

        decision = "NEEDS_REVIEW"
        note = ""
        if not exists and not mapped_exists:
            if a + d > 0 or lc_s:
                decision = "RECOVER_FULL"
                note = "missing in current tree"
        elif not exists and mapped_exists:
            decision = "NEEDS_REVIEW"
            note = f"path moved? compare stash vs {mapped}"
            if lc_s and mapped_lc is not None and lc_s > mapped_lc * 1.5 + 50:
                decision = "EXTRACT_LOGIC"
                note = f"stash richer ({lc_s} vs mapped {mapped_lc} lines)"
            elif lc_s and mapped_lc is not None and mapped_lc > lc_s * 1.5 + 50:
                decision = "KEEP_CURRENT"
                note = f"current mapped richer ({mapped_lc} vs stash {lc_s})"
            else:
                decision = "MERGE_MANUALLY"
        elif exists:
            if lc_s is not None and lc_w is not None:
                if lc_s > lc_w * 1.5 + 80:
                    decision = "EXTRACT_LOGIC"
                    note = f"stash much larger ({lc_s} vs {lc_w})"
                elif lc_w > lc_s * 1.5 + 80:
                    decision = "KEEP_CURRENT"
                    note = f"current much larger ({lc_w} vs {lc_s})"
                elif a + d == 0:
                    decision = "SKIP_OBSOLETE"
                    note = "no line churn vs stash base"
                else:
                    decision = "MERGE_MANUALLY"
                    note = f"diverged +{a}/-{d} lines"
            else:
                decision = "MERGE_MANUALLY"
                note = "exists; compare manually"

        deep.append(
            {
                "status": st,
                "path": path,
                "bucket": bucket(path),
                "added": a,
                "deleted": d,
                "stash_lines": lc_s,
                "worktree_lines": lc_w,
                "exists": exists,
                "mapped": mapped,
                "mapped_exists": mapped_exists,
                "mapped_lines": mapped_lc,
                "decision": decision,
                "note": note,
            }
        )

    # Write deep TSV
    deep_tsv = [
        "decision\tstatus\tpath\tbucket\t+lines\t-lines\tstash_lc\tworktree_lc\texists\tmapped\tmapped_exists\tmapped_lc\tnote"
    ]
    for r in sorted(deep, key=lambda x: (x["decision"], x["path"])):
        deep_tsv.append(
            "\t".join(
                str(x)
                for x in [
                    r["decision"],
                    r["status"],
                    r["path"],
                    r["bucket"],
                    r["added"],
                    r["deleted"],
                    r["stash_lines"] if r["stash_lines"] is not None else "",
                    r["worktree_lines"] if r["worktree_lines"] is not None else "",
                    r["exists"],
                    r["mapped"] or "",
                    r["mapped_exists"],
                    r["mapped_lines"] if r["mapped_lines"] is not None else "",
                    r["note"],
                ]
            )
        )
    (OUT / "stash1_fe_deep.tsv").write_text("\n".join(deep_tsv) + "\n", encoding="utf-8")

    # Decision summary
    dec = collections.Counter(r["decision"] for r in deep)

    # Platform files summary
    plat = [r for r in deep if r["bucket"] == "FE_PLATFORM"]
    screen_deep = [r for r in deep if r["bucket"] == "FE_SCREEN"]
    legacy_deep = [r for r in deep if r["bucket"] == "FE_LEGACY_WEB"]

    # Build markdown matrix
    md: list[str] = []
    md.append("# FRONTEND_RECOVERY_MATRIX — stash@{1} forensic")
    md.append("")
    md.append("**Stash:** `stash@{1}` — WIP on `e763a88` (Merge .cursor → .claude)")
    md.append("")
    md.append("**Method:** name-status inventory + numstat + line-count compare (stash blob vs worktree / mapped `uk.fn` path).")
    md.append("")
    md.append("**Safety:** no full `stash apply`; no drop; no blind overwrite.")
    md.append("")
    md.append("## 1. Inventory summary")
    md.append("")
    md.append(f"| Metric | Value |")
    md.append(f"|--------|-------|")
    md.append(f"| Total changed paths in stash | **{len(rows)}** |")
    for k, v in by.most_common():
        md.append(f"| Bucket `{k}` | {v} |")
    md.append("")
    md.append("### FE deep-inspect decisions")
    md.append("")
    md.append("| Decision | Count |")
    md.append("|----------|-------|")
    for k, v in dec.most_common():
        md.append(f"| {k} | {v} |")
    md.append("")
    md.append(f"- Deep-inspected FE source files (vue/ts/css/scss, non-generated): **{len(deep)}**")
    md.append(f"- FE_SCREEN: {len(screen_deep)} · FE_PLATFORM: {len(plat)} · FE_LEGACY_WEB: {len(legacy_deep)}")
    md.append("")
    md.append("## 2. Critical finding — path migration")
    md.append("")
    md.append("Many stash FE paths live under `uk.com/.../view/` or `uk.at/.../view/`.")
    md.append("Current product screens live under `uk.fn/.../view/`.")
    md.append("")
    md.append("→ Treat as **SAME LOGIC — DIFFERENT PATH** until proven otherwise.")
    md.append("→ Decision column uses mapped `uk.fn` path when original legacy path is missing.")
    md.append("")
    md.append("## 3. Screen / module matrix (FE_SCREEN + mapped legacy)")
    md.append("")
    md.append("| Screen / Path | Current | Old Stash | Signal | Decision |")
    md.append("|---------------|---------|-----------|--------|----------|")

    # Prefer one row per screen id from deep FE_SCREEN + legacy index.vue
    seen_sid: set[str] = set()
    for r in sorted(deep, key=lambda x: x["path"]):
        if not r["path"].endswith("index.vue") and "/view/" not in r["path"].replace("\\", "/"):
            continue
        if Path(r["path"]).suffix not in {".vue"}:
            continue
        # only index.vue for screen rows
        if not r["path"].replace("\\", "/").endswith("/index.vue"):
            continue
        sid = screen_id_from_path(r["path"]) or r["path"]
        if sid in seen_sid:
            continue
        seen_sid.add(sid)
        cur = "Exists" if r["exists"] or r["mapped_exists"] else "Missing"
        if r["mapped_exists"] and not r["exists"]:
            cur = f"Exists@uk.fn ({r['mapped_lines']} LOC)"
        elif r["exists"]:
            cur = f"Exists ({r['worktree_lines']} LOC)"
        stash_s = f"{r['stash_lines']} LOC" if r["stash_lines"] is not None else "blob n/a"
        signal = r["note"] or f"+{r['added']}/-{r['deleted']}"
        md.append(f"| `{sid}` | {cur} | Modified ({stash_s}) | {signal} | **{r['decision']}** |")

    md.append("")
    md.append("## 4. P0 candidates (RECOVER_FULL / EXTRACT_LOGIC)")
    md.append("")
    p0 = [r for r in deep if r["decision"] in {"RECOVER_FULL", "EXTRACT_LOGIC"}]
    if not p0:
        md.append("_None auto-flagged at thresholds; see MERGE_MANUALLY list._")
    else:
        md.append("| Decision | Path | Note |")
        md.append("|----------|------|------|")
        for r in sorted(p0, key=lambda x: (x["decision"], x["path"])):
            md.append(f"| {r['decision']} | `{r['path']}` | {r['note']} |")
    md.append("")
    md.append("## 5. FE_PLATFORM (runtime / vue-ui / build) — top churn")
    md.append("")
    md.append("| Decision | Path | +/− | stash LOC | WT LOC | Note |")
    md.append("|----------|------|-----|-----------|--------|------|")
    plat_sorted = sorted(plat, key=lambda x: -(x["added"] + x["deleted"]))[:40]
    for r in plat_sorted:
        md.append(
            f"| {r['decision']} | `{r['path']}` | +{r['added']}/-{r['deleted']} | "
            f"{r['stash_lines']} | {r['worktree_lines']} | {r['note']} |"
        )
    md.append("")
    md.append("## 6. Non-FE buckets (for Master Recovery Matrix)")
    md.append("")
    md.append("| Area | Stash file count | Notes |")
    md.append("|------|------------------|-------|")
    md.append(f"| AI_CONFIG (.claude/.cursor) | {by.get('AI_CONFIG', 0)} | Rename conflict source — **do not full-apply** |")
    md.append(f"| GENERATED | {by.get('GENERATED', 0)} | Rebuild via `npm run uk -- build` — skip restore |")
    md.append(f"| DOCS | {by.get('DOCS', 0)} | Review separately |")
    md.append(f"| BE | {by.get('BE', 0)} | Compare Java/API next |")
    md.append(f"| FINANCIAL | {by.get('FINANCIAL', 0)} | Workbook/formula — separate pass |")
    md.append(f"| OTHER | {by.get('OTHER', 0)} | Triage |")
    md.append("")
    md.append("## 7. Recommended recovery order (controlled)")
    md.append("")
    md.append("1. **KEEP** both stashes (`stash@{0}` BACKUP UK Phase2, `stash@{1}` old WIP).")
    md.append("2. **Skip** GENERATED + AI_CONFIG full apply.")
    md.append("3. For each **EXTRACT_LOGIC / RECOVER_FULL** path: cherry-pick functions via `git show stash@{1}:path` → merge into current/`uk.fn` mapped file.")
    md.append("4. For **MERGE_MANUALLY**: open 3-way (stash base / stash / worktree) on screen clusters.")
    md.append("5. Rebuild FE after any recovered screen cluster.")
    md.append("")
    md.append("## 8. Artifacts")
    md.append("")
    md.append("- `docs/recovery/stash1_name_status.tsv` — full name-status + bucket")
    md.append("- `docs/recovery/stash1_fe_deep.tsv` — per-file FE decisions")
    md.append("- `docs/recovery/FRONTEND_RECOVERY_MATRIX.md` — this file")
    md.append("")
    md.append("---")
    md.append(f"_Generated by `docs/recovery/_inventory_stash1.py` against `{STASH}`._")
    md.append("")

    (OUT / "FRONTEND_RECOVERY_MATRIX.md").write_text("\n".join(md), encoding="utf-8")

    print("TOTAL", len(rows))
    print("BUCKETS", dict(by))
    print("DECISIONS", dict(dec))
    print("P0", len(p0))
    print("WROTE", OUT / "FRONTEND_RECOVERY_MATRIX.md")


if __name__ == "__main__":
    main()
