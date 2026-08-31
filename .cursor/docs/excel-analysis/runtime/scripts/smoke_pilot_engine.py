#!/usr/bin/env python3
"""Smoke Wave 12: STAFF Exec FTE DAG → P&L; keep COSM/DEV/OPEX + valuation."""
from __future__ import annotations

import json
import re
from pathlib import Path

BUNDLE = Path(__file__).resolve().parents[1] / "pilot.bundle.json"

REF_RE = re.compile(
    r"(?:(?:'([^']+)'|([A-Za-z0-9_& %.\-]+))!)?\$?([A-Z]{1,3})\$?(\d+)",
    re.I,
)


def col_index(letter: str) -> int:
    n = 0
    for ch in letter.upper():
        n = n * 26 + (ord(ch) - 64)
    return n


def col_letter(n: int) -> str:
    s, x = "", n
    while x > 0:
        r = (x - 1) % 26
        s = chr(65 + r) + s
        x = (x - 1) // 26
    return s


def excel_round(value: float, digits: int) -> float:
    d = max(0, min(10, int(digits)))
    f = 10**d
    x = value * f
    rounded = int(x + 0.5) if x >= 0 else int(x - 0.5)
    return rounded / f


RANGE_RE = re.compile(
    r"(?:(?:'([^']+)'|([A-Za-z0-9_& %.\-]+))!)?\$?([A-Z]{1,3})\$?(\d+)\s*:\s*\$?([A-Z]{1,3})\$?(\d+)",
    re.I,
)


def list_deps(formula: str, default_sheet: str) -> list[str]:
    body = formula[1:] if formula.startswith("=") else formula
    seen: set[str] = set()
    out: list[str] = []
    for m in RANGE_RE.finditer(body):
        sheet = m.group(1) or m.group(2) or default_sheet
        c1, r1 = col_index(m.group(3)), int(m.group(4))
        c2, r2 = col_index(m.group(5)), int(m.group(6))
        for c in range(min(c1, c2), max(c1, c2) + 1):
            for r in range(min(r1, r2), max(r1, r2) + 1):
                key = f"{sheet}!{col_letter(c)}{r}"
                if key not in seen:
                    seen.add(key)
                    out.append(key)
    for m in REF_RE.finditer(body):
        sheet = m.group(1) or m.group(2) or default_sheet
        key = f"{sheet}!{m.group(3).upper()}{m.group(4)}"
        if key not in seen:
            seen.add(key)
            out.append(key)
    return out


def parse_range(args: str, default_sheet: str) -> tuple[str, int, int, int, int]:
    m = re.match(
        r"^(?:(?:'([^']+)'|([A-Za-z0-9_& %.\-]+))!)?([A-Z]+)(\d+):([A-Z]+)(\d+)$",
        args.strip(),
        re.I,
    )
    if not m:
        raise ValueError(f"range {args}")
    sheet = m.group(1) or m.group(2) or default_sheet
    return (
        sheet,
        col_index(m.group(3)),
        int(m.group(4)),
        col_index(m.group(5)),
        int(m.group(6)),
    )


def expand_sum(args: str, default_sheet: str, cells: dict[str, float]) -> float:
    sheet, c1, r1, c2, r2 = parse_range(args, default_sheet)
    total = 0.0
    for c in range(min(c1, c2), max(c1, c2) + 1):
        for r in range(min(r1, r2), max(r1, r2) + 1):
            v = cells.get(f"{sheet}!{col_letter(c)}{r}")
            if isinstance(v, (int, float)):
                total += float(v)
    return total


def expand_npv(rate: float, args: str, default_sheet: str, cells: dict[str, float]) -> float:
    sheet, c1, r1, c2, r2 = parse_range(args, default_sheet)
    vals: list[float] = []
    if r1 == r2:
        for c in range(min(c1, c2), max(c1, c2) + 1):
            v = cells.get(f"{sheet}!{col_letter(c)}{r1}")
            vals.append(float(v) if isinstance(v, (int, float)) else 0.0)
    elif c1 == c2:
        for r in range(min(r1, r2), max(r1, r2) + 1):
            v = cells.get(f"{sheet}!{col_letter(c1)}{r}")
            vals.append(float(v) if isinstance(v, (int, float)) else 0.0)
    else:
        for r in range(min(r1, r2), max(r1, r2) + 1):
            for c in range(min(c1, c2), max(c1, c2) + 1):
                v = cells.get(f"{sheet}!{col_letter(c)}{r}")
                vals.append(float(v) if isinstance(v, (int, float)) else 0.0)
    return sum(vals[i] / (1 + rate) ** (i + 1) for i in range(len(vals)))


def eval_expr(expr: str, default_sheet: str, cells: dict[str, float]) -> float:
    body = expr.strip()
    cmp_m = re.match(
        r"^((?:'[^']+'|[A-Za-z0-9_& %.\-]+!)?\$?[A-Z]{1,3}\$?\d+)\s*(>=|<=|<>|<|>|=)\s*(-?\d+(?:\.\d+)?|(?:'[^']+'|[A-Za-z0-9_& %.\-]+!)?\$?[A-Z]{1,3}\$?\d+)$",
        body,
        re.I,
    )
    if cmp_m:
        left = eval_expr(cmp_m.group(1), default_sheet, cells)
        right = eval_expr(cmp_m.group(3), default_sheet, cells)
        op = cmp_m.group(2)
        return 1.0 if {
            ">": left > right,
            "<": left < right,
            ">=": left >= right,
            "<=": left <= right,
            "=": left == right,
            "<>": left != right,
        }[op] else 0.0

    def repl(m: re.Match[str]) -> str:
        sheet = m.group(1) or m.group(2) or default_sheet
        key = f"{sheet}!{m.group(3).upper()}{m.group(4)}"
        if key not in cells:
            raise KeyError(key)
        return str(cells[key])

    body = REF_RE.sub(repl, body)
    if not re.fullmatch(r"[-+*/().\d\s]+", body):
        raise ValueError(f"bad expr {expr!r} → {body!r}")
    return float(eval(body, {"__builtins__": {}}, {}))


def eval_formula(formula: str, default_sheet: str, cells: dict[str, float]) -> float:
    if not formula.startswith("="):
        raise ValueError(formula)
    body = formula[1:].strip()
    for _ in range(8):
        def if_repl(m: re.Match[str]) -> str:
            cond = eval_expr(m.group(1), default_sheet, cells)
            if cond:
                return str(eval_expr(m.group(2), default_sheet, cells))
            return str(eval_expr(m.group(3), default_sheet, cells))

        nxt = re.sub(r"IF\(([^,]+),([^,]+),([^)]+)\)", if_repl, body, flags=re.I)
        if nxt == body:
            break
        body = nxt
    for _ in range(8):
        def round_repl(m: re.Match[str]) -> str:
            return str(
                excel_round(
                    eval_expr(m.group(1), default_sheet, cells),
                    int(eval_expr(m.group(2), default_sheet, cells)),
                )
            )

        nxt = re.sub(r"ROUND\(([^,]+),([^)]+)\)", round_repl, body, flags=re.I)
        if nxt == body:
            break
        body = nxt
    body = re.sub(
        r"NPV\(([^,]+),([^)]+)\)",
        lambda m: str(
            expand_npv(eval_expr(m.group(1), default_sheet, cells), m.group(2), default_sheet, cells)
        ),
        body,
        flags=re.I,
    )
    body = re.sub(
        r"SUM\(([^)]+)\)",
        lambda m: str(expand_sum(m.group(1), default_sheet, cells)),
        body,
        flags=re.I,
    )
    return eval_expr(body, default_sheet, cells)


def sheet_of(key: str) -> str:
    return key.rsplit("!", 1)[0]


def topo_order(formulas: dict[str, str]) -> list[str]:
    keys = list(formulas)
    deps = {
        k: [d for d in list_deps(formulas[k], sheet_of(k)) if d in formulas]
        for k in keys
    }
    indeg = {k: len(deps[k]) for k in keys}
    dependents: dict[str, list[str]] = {k: [] for k in keys}
    for k, ds in deps.items():
        for d in ds:
            dependents.setdefault(d, []).append(k)
    q = [k for k in keys if indeg[k] == 0]
    order: list[str] = []
    while q:
        n = q.pop(0)
        order.append(n)
        for m in dependents.get(n, []):
            indeg[m] -= 1
            if indeg[m] == 0:
                q.append(m)
    for k in keys:
        if k not in order:
            order.append(k)
    return order


def recompute(cells: dict[str, float], formulas: dict[str, str]) -> tuple[int, int, list[str]]:
    updated = skipped = 0
    skips: list[str] = []
    for key in topo_order(formulas):
        try:
            cells[key] = eval_formula(formulas[key], sheet_of(key), cells)
            updated += 1
        except (KeyError, ValueError, ZeroDivisionError) as e:
            skipped += 1
            if len(skips) < 20:
                skips.append(f"{key}:{type(e).__name__}:{e}")
    return updated, skipped, skips


def main() -> int:
    b = json.loads(BUNDLE.read_text(encoding="utf-8"))
    assert b["schemaVersion"] in ("cbm-pilot-bundle-10", "cbm-pilot-bundle-11"), b["schemaVersion"]
    assert len(b["editableInputs"]) == 18, len(b["editableInputs"])
    false_live = {
        "inp_opex_rent_m12",
        "inp_ap_delta_m12",
        "inp_ar_delta_m12",
        "inp_inv_delta_m12",
        "inp_capex_m1",
        "inp_staff_tech_m12",
    }
    assert not false_live.intersection({i["id"] for i in b["editableInputs"]})
    cells = {k: float(v) for k, v in b["cells"].items()}
    formulas = dict(b["formulas"])
    for inp in b["editableInputs"]:
        key = f"{inp['sheet']}!{inp['a1']}"
        cells[key] = float(inp["value"])
        formulas.pop(key, None)

    u0, s0, sk0 = recompute(cells, formulas)
    base = {
        "D28": cells["FIN-CASHFLOW_CWS!D28"],
        "capRate": cells["FIN-VALUE_DB!C41"],
        "npv": cells["FIN-VALUE_CWS!D34"],
        "P150": cells["FIN-P&L_CWS!P150"],
        "P169": cells["FIN-P&L_CWS!P169"],
        "P205": cells["FIN-P&L_CWS!P205"],
        "P207": cells["FIN-P&L_CWS!P207"],
        "N133": cells["FIN-P&L_CWS!N133"],
        "E147": cells["FIN-P&L_CWS!E147"],
        "E197": cells["FIN-P&L_CWS!E197"],
        "L136": cells["FIN-P&L_CWS!L136"],
        "D23": cells["COSM-TRIPCALC_CWS!D23"],
        "S10": cells["STAFF_CWS!S10"],
        "C10": cells["STAFF_CWS!C10"],
        "S165": cells["STAFF_CWS!S165"],
        "S167": cells["STAFF_CWS!S167"],
        "S212": cells["STAFF_CWS!S212"],
        "C30": cells["STAFFPLAN_CWS!C30"],
        "B10": cells["STAFF_CWS!B10"],
    }
    assert "STAFF_CWS!$B$10" in formulas.get("STAFF_CWS!C10", "") or "B10" in formulas.get(
        "STAFF_CWS!C10", ""
    ), formulas.get("STAFF_CWS!C10")
    assert abs(base["P150"] - base["S212"]) < 1e-3, base
    assert abs(base["S165"] - base["S10"] * base["C10"]) < 1e-2, base
    assert abs(base["S167"] - base["S165"] * base["C30"]) < 1e-2, base
    assert abs(base["L136"] - 1550) < 1e-4, base
    assert s0 == 0, (s0, sk0)

    # CEO adj +0.1 → adjusted comp ↑ → Exec payroll / expense ↑
    # S167 new = S165 * 0.7 ; delta = S165 * 0.1 (bonus path unchanged on S211 for CEO share)
    cells["STAFFPLAN_CWS!C30"] = cells["STAFFPLAN_CWS!C30"] + 0.1
    u1, s1, sk1 = recompute(cells, formulas)
    delta_ceo = base["S165"] * 0.1
    assert abs(cells["STAFF_CWS!S167"] - (base["S167"] + delta_ceo)) < 1e-2
    assert abs(cells["FIN-P&L_CWS!P150"] - (base["P150"] + delta_ceo)) < 1e-2
    assert abs(cells["FIN-P&L_CWS!P205"] - (base["P205"] + delta_ceo)) < 1e-2
    assert cells["FIN-CASHFLOW_CWS!D28"] < base["D28"]
    assert s1 == 0, (s1, sk1)

    # CEO FTE M12 +1 → base +C10 → adj +(C10*C30)
    p150_mid = cells["FIN-P&L_CWS!P150"]
    d28_mid = cells["FIN-CASHFLOW_CWS!D28"]
    c10 = cells["STAFF_CWS!C10"]
    c30 = cells["STAFFPLAN_CWS!C30"]
    cells["STAFF_CWS!S10"] = cells["STAFF_CWS!S10"] + 1
    u2, s2, sk2 = recompute(cells, formulas)
    delta_fte = c10 * c30
    assert abs(cells["FIN-P&L_CWS!P150"] - (p150_mid + delta_fte)) < 1e-2
    assert cells["FIN-CASHFLOW_CWS!D28"] < d28_mid
    assert s2 == 0, (s2, sk2)

    # Annual salary +12k → monthly +1k → adj +1k*C30
    p150_2 = cells["FIN-P&L_CWS!P150"]
    cells["STAFF_CWS!B10"] = cells["STAFF_CWS!B10"] + 12000
    u3, s3, sk3 = recompute(cells, formulas)
    # FTE now = base S10+1; monthly rate +1000; adj delta = 1000 * FTE * C30
    fte = cells["STAFF_CWS!S10"]
    delta_sal = 1000.0 * fte * c30
    assert abs(cells["FIN-P&L_CWS!P150"] - (p150_2 + delta_sal)) < 1e-1
    assert s3 == 0, (s3, sk3)

    # COSM / DEV / OPEX still cascade
    n133 = cells["FIN-P&L_CWS!N133"]
    cells["COSM_CWS!M14"] = cells["COSM_CWS!M14"] + 1000
    u4, s4, sk4 = recompute(cells, formulas)
    assert abs(cells["FIN-P&L_CWS!N133"] - (n133 + 1000)) < 1e-4
    assert s4 == 0, (s4, sk4)

    p147 = cells["FIN-P&L_CWS!P147"]
    cells["DEV_CWS!P20"] = cells["DEV_CWS!P20"] + 1000
    u5, s5, sk5 = recompute(cells, formulas)
    assert abs(cells["FIN-P&L_CWS!P147"] - (p147 + 1000)) < 1e-4
    assert s5 == 0, (s5, sk5)

    e197 = cells["FIN-P&L_CWS!E197"]
    cells["OPEX-M_CWS!F31"] = cells["OPEX-M_CWS!F31"] + 1000
    u6, s6, sk6 = recompute(cells, formulas)
    assert abs(cells["FIN-P&L_CWS!E197"] - (e197 + 1000)) < 1e-4
    assert s6 == 0, (s6, sk6)

    l136_mid = cells["FIN-P&L_CWS!L136"]
    cells["COSM-TRIPPLAN_CWS!L110"] = cells["COSM-TRIPPLAN_CWS!L110"] + 1
    u7, s7, sk7 = recompute(cells, formulas)
    assert abs(cells["FIN-P&L_CWS!L136"] - (l136_mid + base["D23"])) < 1e-4
    assert s7 == 0, (s7, sk7)

    npv_before = cells["FIN-VALUE_CWS!D34"]
    cells["FIN-VALUE_DB!C12"] = cells["FIN-VALUE_DB!C12"] + 0.01
    u8, s8, sk8 = recompute(cells, formulas)
    assert abs(cells["FIN-VALUE_DB!C41"] - (base["capRate"] + 0.01)) < 1e-9
    assert cells["FIN-VALUE_CWS!D34"] < npv_before
    assert s8 == 0, (s8, sk8)

    report = {
        "ok": True,
        "schema": b["schemaVersion"],
        "base": {k: base[k] for k in ("P150", "S212", "S167", "C30", "B10", "D28")},
        "afterCeoAdj": {"P150": cells["FIN-P&L_CWS!P150"]},
        "recompute": {
            "updated": u0,
            "skips": s0 + s1 + s2 + s3 + s4 + s5 + s6 + s7 + s8,
        },
        "formulas": len(formulas),
        "liveInputs": len(b["editableInputs"]),
    }
    print(json.dumps(report, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
