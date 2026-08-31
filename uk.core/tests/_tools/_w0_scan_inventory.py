"""W0 scanner — no refactor. Writes inventory.md under formula/ SoT (not next to this file)."""
from __future__ import annotations

import ast
import re
from collections import defaultdict
from pathlib import Path

APP_ROOT = Path(__file__).resolve()
for _ in range(20):
    if (APP_ROOT / "uk.core").is_dir() and (APP_ROOT / "uk.fn").is_dir():
        break
    APP_ROOT = APP_ROOT.parent

ROOT = (
    APP_ROOT
    / "uk.fn"
    / "fn.ctx"
    / "func"
    / "func.dom"
    / "src"
    / "main"
    / "python"
    / "nts"
    / "uk"
    / "ctx"
    / "func"
    / "dom"
    / "formula"
)
PHASE_DIR = ROOT / "eval"
NATIVE_DIR = ROOT / "native"
TESTS_DIR = APP_ROOT / "uk.core" / "tests"
VIEW_DIR = (
    APP_ROOT
    / "uk.fn"
    / "fn.web"
    / "nts.uk.fn.web"
    / "src"
    / "main"
    / "webapp"
    / "view"
)

RESERVED = {151, 152, 153, 154, 155, 156, 157, 158, 159, 250, 251, 252, 253, 254}

BANDS = [
    (1, 10, "statements"),
    (11, 30, "ratios"),
    (31, 44, "tvm"),
    (45, 52, "bond"),
    (53, 61, "stock"),
    (62, 70, "budgeting"),
    (71, 82, "risk-core"),
    (83, 90, "capital"),
    (91, 96, "leverage"),
    (97, 105, "working"),
    (106, 112, "options"),
    (113, 116, "international"),
    (117, 164, "additional-core"),
    (165, 185, "cashflow"),
    (186, 205, "tax"),
    (206, 225, "portfolio"),
    (226, 245, "models"),
    (246, 255, "ifrs16"),
    (256, 265, "credit"),
    (266, 275, "simulation"),
    (276, 285, "banking"),
    (286, 295, "structured"),
    (296, 305, "esg"),
    (306, 338, "risk-extended"),
    (339, 343, "bond-extended"),
    (344, 349, "stock-extended"),
    (350, 358, "ratio-extended"),
    (359, 363, "tvm-extended"),
    (364, 375, "options-extended"),
    (376, 384, "international-extended"),
    (385, 393, "core-extended"),
    (394, 405, "leverage-extended"),
    (406, 430, "academic"),
    (431, 438, "frontier"),
    (439, 444, "apv-full"),
    (445, 450, "trinomial"),
    (451, 455, "quant-adv"),
    (456, 490, "capital-structure-analysis"),
    (491, 495, "apv-scenario"),
    (496, 505, "portfolio-scenario"),
    (506, 510, "finance-scenario"),
]


def band_of(n: int) -> str:
    for a, b, name in BANDS:
        if a <= n <= b:
            return name
    return "?"


def parse_dispatch() -> dict[int, str]:
    """#ID -> Facade.method from phase match cases."""
    out: dict[int, str] = {}
    case_re = re.compile(r"case\s+(\d+)(?:\s*\|\s*(\d+))?\s*:")
    call_re = re.compile(
        r"(?:return\s+|=\s*)([A-Za-z0-9_]+)\.([A-Za-z0-9_]+)\("
    )
    for path in sorted(PHASE_DIR.glob("formula_evaluate_phase[1-5].py")):
        text = path.read_text(encoding="utf-8")
        in_dispatch = False
        pending: list[int] = []
        for line in text.splitlines():
            if "def _dispatch" in line or "def dispatch" in line:
                in_dispatch = True
            if in_dispatch and line.startswith("    def ") and "_dispatch" not in line:
                in_dispatch = False
            if not in_dispatch:
                continue
            m = case_re.search(line)
            if m:
                pending = [int(m.group(1))]
                if m.group(2):
                    pending.append(int(m.group(2)))
            c = call_re.search(line)
            if c and pending:
                target = f"{c.group(1)}.{c.group(2)}"
                for n in pending:
                    out[n] = target
                pending = []
    return out


def parse_native() -> list[tuple[str, str, list[int]]]:
    rows = []
    id_re = re.compile(r"#(\d{1,3})")
    for path in sorted(NATIVE_DIR.glob("*.py")):
        if path.name in {"__init__.py", "bridge.py"}:
            continue
        tree = ast.parse(path.read_text(encoding="utf-8"))
        for node in tree.body:
            if isinstance(node, ast.FunctionDef) and not node.name.startswith("_"):
                doc = ast.get_docstring(node) or ""
                ids = [int(x) for x in id_re.findall(doc + " " + (path.read_text(encoding="utf-8").split(f"def {node.name}")[0][-80:] if False else doc))]
                rows.append((path.name, node.name, ids))
    return rows


def parse_facades() -> list[tuple[str, str, str]]:
    """file, method, body kind: dCall | inline | other."""
    rows = []
    for path in ROOT.rglob("*formulas.py"):
        text = path.read_text(encoding="utf-8")
        tree = ast.parse(text)
        for node in tree.body:
            if not isinstance(node, ast.ClassDef):
                continue
            for item in node.body:
                if not isinstance(item, ast.FunctionDef):
                    continue
                src = ast.get_source_segment(text, item) or ""
                if "dCall" in src:
                    kind = "dCall"
                elif "FinanceMath" in src or "+" in src or "/" in src:
                    kind = "inline"
                else:
                    kind = "other"
                rows.append((str(path.relative_to(ROOT)).replace("\\", "/"), f"{node.name}.{item.name}", kind))
    return rows


def parse_golden_ids() -> set[int]:
    ids: set[int] = set()
    num_re = re.compile(r"FormulaEvaluateRequest\(\s*(\d+)")
    eval_re = re.compile(r"_eval\(\s*(\d+)")
    fn_re = re.compile(r"formulaNumber[\"']?\s*[:=]\s*(\d+)")
    hash_re = re.compile(r"#(\d{1,3})\b")
    files = list(PHASE_DIR.glob("*golden*.py"))
    if TESTS_DIR.is_dir():
        files += list(TESTS_DIR.glob("test_formula_*.py"))
    for path in files:
        text = path.read_text(encoding="utf-8", errors="replace")
        ids.update(int(x) for x in num_re.findall(text))
        ids.update(int(x) for x in eval_re.findall(text))
        ids.update(int(x) for x in fn_re.findall(text))
        # only count #N in test files when it looks like a catalog id in comments near evaluate
    return ids


def parse_test_files_for_ids() -> dict[int, list[str]]:
    out: dict[int, list[str]] = defaultdict(list)
    if not TESTS_DIR.is_dir():
        return out
    re_ids = [
        re.compile(r"FormulaEvaluateRequest\(\s*(\d+)"),
        re.compile(r"_eval\(\s*(\d+)"),
        re.compile(r"[\"']formulaNumber[\"']\s*:\s*(\d+)"),
        re.compile(r"formulaNumber:\s*(\d+)"),
        re.compile(r"evaluate\((\d+),"),
    ]
    for path in TESTS_DIR.glob("test_formula_*.py"):
        text = path.read_text(encoding="utf-8", errors="replace")
        found: set[int] = set()
        for rx in re_ids:
            found.update(int(x) for x in rx.findall(text))
        for n in found:
            out[n].append(path.name)
    return out


def scan_vms() -> list[tuple[str, str, str]]:
    """(screen, kind, note)"""
    rows = []
    if not VIEW_DIR.is_dir():
        return rows
    math_fn = re.compile(
        r"function\s+(npv|irr|mirr|pi|discountedPayback|simulateWc)\b",
        re.I,
    )
    eval_api = re.compile(r"formula/evaluate|formulaNumber:\s*\d+")
    canon = re.compile(
        r"WACC_CANONICAL|WACC_MAC_DINH|WACC_BASELINE|ROE_BASELINE|DSO_BASELINE|DPO_BASELINE"
    )
    local_math = re.compile(
        r"(1\s*\+\s*r)\s*\*\*|Math\.pow|/\s*\(1\s*\+\s*|bisection|gordon|hamada|altman|mertonDD|unlever",
        re.I,
    )
    skip_prefixes = {"cbm/"}  # user: don't touch CBM
    for path in VIEW_DIR.rglob("*.a.vm.ts"):
        rel = path.relative_to(VIEW_DIR).as_posix()
        if any(rel.startswith(p) for p in skip_prefixes):
            continue
        text = path.read_text(encoding="utf-8", errors="replace")
        kinds = []
        if math_fn.search(text):
            kinds.append("reimplements-kernel")
        if local_math.search(text) and "function npv" not in text:
            if any(
                x in text
                for x in (
                    "simulateWc",
                    "mertonDD",
                    "betaNganh",
                    "d1.value /",
                    "unleveredBeta",
                    "altman",
                    "Z″",
                    "zPrime",
                    "6.56",
                    "6,56",
                )
            ):
                kinds.append("local-math")
        if canon.search(text):
            kinds.append("canonical-const")
        uses_api = bool(eval_api.search(text))
        if kinds:
            note = ",".join(sorted(set(kinds)))
            if uses_api:
                note += "+evaluate-api"
            rows.append(
                (rel, note, "leak" if "reimplements" in note or "local-math" in note else "freeze")
            )
    extra = [
        ("cfo/005/a/cfo005.a.vm.ts", "canonical-SGR-from-ROE", "freeze"),
        ("cfo/007/a/cfo007.a.vm.ts", "canonical-ROE-Z-DSO-freeze", "freeze"),
        ("cfo/008/a/cfo008.a.vm.ts", "dupont-projection-local", "leak"),
        ("home/001/a/home001.a.vm.ts", "canonical-ROE-18.5-freeze", "freeze"),
        ("apar/001/a/apar001.a.vm.ts", "DSO-series-mock-not-#17", "leak"),
        ("apar/002/a/apar002.a.vm.ts", "DPO-series-mock-not-#19", "leak"),
        ("fov/001/a/fov001.a.vm.ts", "evaluate-api-#11-#20-#456-#474", "ok"),
        ("frp/002/a/frp002.a.vm.ts", "evaluate-api-#10-#181-#182", "ok"),
    ]
    have = {r[0] for r in rows}
    for item in extra:
        if item[0] not in have:
            rows.append(item)
    return rows


def native_lookup() -> dict[str, str]:
    """Facade.method -> native file.func via dCall K.func"""
    map_: dict[str, str] = {}
    for path in ROOT.rglob("*formulas.py"):
        text = path.read_text(encoding="utf-8")
        import_k = re.search(
            r"from func.dom.formula.native import (\w+) as (K|Bud|Cap)",
            text,
        )
        native_mod = import_k.group(1) if import_k else "?"
        tree = ast.parse(text)
        for node in tree.body:
            if not isinstance(node, ast.ClassDef):
                continue
            for item in node.body:
                if not isinstance(item, ast.FunctionDef):
                    continue
                src = ast.get_source_segment(text, item) or ""
                m = re.search(r"(?:K|Bud|Cap)\.([A-Za-z0-9_]+)", src)
                if m:
                    map_[f"{node.name}.{item.name}"] = f"native/{native_mod}.py::{m.group(1)}"
                elif "irr_f(" in src:
                    map_[f"{node.name}.{item.name}"] = "native/cashflow.py::irr"
                elif "mirr_f(" in src:
                    map_[f"{node.name}.{item.name}"] = "native/cashflow.py::mirr"
    return map_


def main() -> None:
    dispatch = parse_dispatch()
    native_rows = parse_native()
    facades = parse_facades()
    golden = parse_golden_ids()
    tests_by_id = parse_test_files_for_ids()
    vms = scan_vms()
    nmap = native_lookup()

    missing_dispatch = [n for n in range(1, 511) if n not in dispatch and n not in RESERVED]
    inline_facades = [r for r in facades if r[2] == "inline"]
    dcall_n = sum(1 for r in facades if r[2] == "dCall")

    native_no_id = [r for r in native_rows if not r[2]]
    w2 = {
        17: "DSO",
        15: "DIO (days inventory)",
        19: "DPO",
        25: "ROE",
        30: "DuPont ROE",
        62: "NPV",
        63: "IRR",
        64: "MIRR",
        81: "CAPM E(R)",
        87: "cost of equity CAPM",
        88: "WACC",
        97: "CCC",
        98: "inventory period",
        99: "receivable period ≈ DSO",
        100: "payable period ≈ DPO",
        236: "Altman Z public",
        256: "Altman Z'' private",
        257: "Altman Z emerging",
        350: "Altman Z (ratios-ext, levels)",
    }

    lines: list[str] = []
    a = lines.append
    a("# Formula inventory (W0)")
    a("")
    a("Scan-only. Không refactor. SSOT số: `FormulaCatalog` (#1–510).")
    a("")
    a("## Snapshot")
    a("")
    a(f"- Catalog: **1–510** (`FormulaCatalog.MAX`).")
    a(f"- Eval dispatch mapped: **{len(dispatch)}** IDs.")
    a(f"- Reserved (no evaluate): `{sorted(RESERVED)}` — {len(RESERVED)} IDs.")
    a(f"- Gaps (not reserved, no façade return): **{len(missing_dispatch)}**.")
    a("- Eval còn nhúng toán (W1): `#68` cộng incremental CF; `#417` lấy `spots[0]` sau bootstrap.")
    a(f"- Evaluate-ready claim: `EVALUATE_READY = 496` (= 510 − 14 reserved).")
    a(f"- `*Formulas` methods: {len(facades)} — dCall **{dcall_n}**, inline **{len(inline_facades)}**.")
    a(f"- Native public defs: **{len(native_rows)}** (docstring `#ID` trên hàm: {len(native_rows)-len(native_no_id)}; còn lại ID nằm ở module header — W1 gắn per-hàm).")
    a(f"- Test files mention explicit `#ID`: **{len(tests_by_id)}** / 496 ready — lỗ vàng chính W2.")
    a("")
    a("## Layers (as-is)")
    a("")
    a("```")
    a("evaluate(#N) → FormulaEvaluateEngine → Phase1–5._dispatch")
    a("             → *Formulas.method  (Decimal façade)")
    a("             → native/*.py      (float kernel, dCall)")
    a("```")
    a("")
    a("- native = toán. `*Formulas` = facade. eval = map ID → hàm. `FinanceMath` = Decimal rounding.")
    a("- W1: xóa bản sao; giữ 1 kernel. Inline façade còn sót (APV full, v.v.).")
    a("")
    a("## Bands (`FormulaCatalog`)")
    a("")
    a("| Band | Range |")
    a("|------|------:|")
    for lo, hi, name in BANDS:
        a(f"| {name} | {lo}–{hi} |")
    a("")
    a("## W2 kernel map (ưu tiên wave sau)")
    a("")
    a("| #ID | Ý | eval → façade | native | golden test file |")
    a("|----:|---|---------------|--------|------------------|")
    for n, label in w2.items():
        facade = dispatch.get(n, "—")
        native = nmap.get(facade, "—")
        tests = ", ".join(tests_by_id.get(n, [])) or "—"
        a(f"| {n} | {label} | `{facade}` | `{native}` | {tests} |")
    a("")
    a("Trùng ý (W1/W2): DSO **#17** (từ turnover) vs **#99** (AR/sales×365); DPO **#19** vs **#100**;")
    a("CAPM **#81** vs **#87**; Altman **#236 / #256 / #257 / #350** (khác hệ số / input). Không gộp khi công thức khác.")
    a("")
    a("## VM còn tự tính / freeze số (ngoài CBM)")
    a("")
    a("| Màn | Loại |")
    a("|-----|------|")
    for rel, note, _ in sorted(vms):
        a(f"| `{rel}` | {note} |")
    a("")
    a("### W3 hits (kernel trùng catalog)")
    a("")
    a("| Màn | Copy | Catalog nên gọi |")
    a("|-----|------|-----------------|")
    a("| `cfo/001/a` | `WACC_CANONICAL=11.15`; ROE KPI đã `evaluate(#30)` + fallback | #88 WACC; #30 đã nối |")
    a("| `cfo/003/a` | `function npv/irr/mirr/pi/discountedPayback` + WACC 11.1% | #62 #63 #64 #65 #67; r từ #88 |")
    a("| `cfo/004/a` | `simulateWc` ROE/WACC/FCFE; PV thuế; DFL | #25/#30 ROE, #88 WACC, #165+ FCFE, #93 DFL |")
    a("| `cfo/005/a` | SGR freeze từ ROE×b (#146 comment) | #59 sustainableGrowth / #146 |")
    a("| `cfo/006/a` | WACC 11.15 freeze; synergy NPV số BA | #88; #238 synergyNpv |")
    a("| `cfo/007/a` | ROE/Z″/DSO freeze BA | #30; #256 Z″; #17/#99 DSO |")
    a("| `cfo/008/a` | Dupont ROE dự phóng local | #30 |")
    a("| `cfo/009/a` | Gordon `P0=D1/(k-g)` local | #53 |")
    a("| `cfo/101/a` | Hamada unlever/relever local | #89 #90 / #231–232 |")
    a("| `cfo/002/a` | Z″ + Merton/KMV + norm CDF local | #256/#257; PD → native.credit/distributions |")
    a("| `apar/001/a` | DSO series mock, không #17/#99 | #17 hoặc #99 |")
    a("| `apar/002/a` | DPO series mock, không #19/#100 | #19 hoặc #100 |")
    a("| `home/001/a` | ROE 18.5% freeze | #30 |")
    a("| `fov/001/a` | **đã** evaluate #11 #20 #456 #474 | mẫu đúng |")
    a("| `frp/002/a` | **đã** evaluate #10 #181 #182 | mẫu đúng |")
    a("")
    a("CAGR QoQ/YoY trên màn = presentation, không có #ID — không nhét vào catalog.")
    a("")
    a("## Inline façade (W1 candidates)")
    a("")
    if inline_facades:
        for file, method, _ in inline_facades[:40]:
            a(f"- `{file}` `{method}`")
        if len(inline_facades) > 40:
            a(f"- … +{len(inline_facades)-40}")
    else:
        a("- (none)")
    a("")
    a("## Native thiếu docstring #ID")
    a("")
    a(f"{len(native_no_id)} hàm. W1/W2 gắn ID+tên VN+đơn vị+giả định (thuế 20%, % vs thập phân).")
    a("")
    a("## Map #ID → hàm")
    a("")
    a("| # | Band | eval | native | test |")
    a("|--:|------|------|--------|------|")
    for n in range(1, 511):
        if n in RESERVED:
            a(f"| {n} | {band_of(n)} | *reserved* | — | — |")
            continue
        facade = dispatch.get(n, "—")
        native = nmap.get(facade, "—") if facade != "—" else "—"
        tests = ",".join(tests_by_id.get(n, [])) or "—"
        a(f"| {n} | {band_of(n)} | `{facade}` | `{native}` | {tests} |")
    a("")
    a("## Next")
    a("")
    a("- **W1** Dedup native vs inline façade vs eval (không đổi số).")
    a("- **W2** Golden cho W2 kernel map ở trên.")
    a("- **W3** VM CFO/APAR/CF: xóa toán local, `evaluate(#ID)`, giữ số canonical BA.")
    a("- **W4** Phần còn lại theo band.")
    a("")

    out = ROOT / "inventory.md"
    out.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"wrote {out}")
    print(f"dispatch={len(dispatch)} missing={len(missing_dispatch)} reserved={len(RESERVED)}")
    print(f"facades dCall={dcall_n} inline={len(inline_facades)} native={len(native_rows)} native_no_id={len(native_no_id)}")
    print(f"test_ids={len(tests_by_id)} vms={len(vms)}")
    print("missing", missing_dispatch)
    print("APP_ROOT", APP_ROOT)


if __name__ == "__main__":
    main()
