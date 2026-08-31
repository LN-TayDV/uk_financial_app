#!/usr/bin/env python3
"""FILL_WIDTH_FE — bump page max-width + ensure nts-grid-list width=100%."""
from __future__ import annotations

import re
from pathlib import Path

VIEW = Path(__file__).resolve().parents[4] / "uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view"
# .../financial-app/.cursor/fn-sceen/vue-ui-components/_tools → up 4 = financial-app
VIEW = Path(
    r"c:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.pr\financial-app\financial-app"
    r"\uk.fn\fn.web\nts.uk.fn.web\src\main\webapp\view"
)

# Form-only / narrow SYS — do NOT bump to 2400
KEEP_NARROW = {
    "sys/101",
    "sys/102",
    "sys/103",
    "sys/104",
    "sys/105",
    "sys/106",
    "data/103",
}

REPORT: list[tuple[str, str, str, str]] = []


def screen_key(vue: Path) -> str:
    # view/data/005/a/index.vue → data/005
    parts = vue.parts
    i = parts.index("view")
    return f"{parts[i + 1]}/{parts[i + 2]}"


def has_main_grid(text: str) -> bool:
    return bool(
        re.search(r"<nts-grid-list\b|<nts-grid\b|<nts-t-grid\b", text)
        or re.search(r"<table\b", text)
    )


def bump_max_width(text: str, key: str) -> tuple[str, str, str]:
    m = re.search(r':max-width="(\d+)"', text)
    before = m.group(1) if m else "(default/none)"
    if key in KEEP_NARROW:
        return text, before, before
    if not has_main_grid(text):
        return text, before, before
    if not m:
        # insert on first app-page-layout if missing
        if "app-page-layout" in text and ":max-width=" not in text:
            text2 = re.sub(
                r"<app-page-layout\b",
                '<app-page-layout align="start" :max-width="2400"',
                text,
                count=1,
            )
            return text2, before, "2400"
        return text, before, before
    cur = int(m.group(1))
    if cur >= 1800:
        return text, before, before
    text2 = re.sub(r':max-width="\d+"', ':max-width="2400"', text, count=1)
    if 'align="start"' not in text2 and "align='start'" not in text2:
        text2 = re.sub(
            r"<app-page-layout\b",
            '<app-page-layout align="start"',
            text2,
            count=1,
        )
        # may duplicate align if already had other align — clean double
        text2 = re.sub(
            r'<app-page-layout align="start"([^>]*)\salign="[^"]+"',
            r'<app-page-layout align="start"\1',
            text2,
            count=1,
        )
    return text2, before, "2400"


def ensure_grid_width(text: str) -> tuple[str, int]:
    """Add width=\"100%\" to nts-grid-list opening tags that lack width prop."""
    added = 0

    def repl(m: re.Match[str]) -> str:
        nonlocal added
        tag = m.group(0)
        if re.search(r"\bwidth\s*=", tag):
            return tag
        # self-closing or multiline opening — insert after tag name
        added += 1
        return tag.replace("<nts-grid-list", '<nts-grid-list\n                width="100%"', 1)

    # Match opening tag until first > (non-greedy, may span lines)
    text2 = re.sub(r"<nts-grid-list\b[^>]*>", repl, text, flags=re.DOTALL)
    return text2, added


def ensure_table_css(css_path: Path, table_class_hint: str) -> bool:
    if not css_path.exists():
        return False
    css = css_path.read_text(encoding="utf-8")
    changed = False
    # generic: any *-a-table or *-a-panel
    patches = [
        (
            re.compile(rf"(\.{re.escape(table_class_hint)}\s*\{{)([^}}]*)\}}", re.DOTALL),
            "width: 100%",
        ),
    ]
    # Prefer adding to panel / table-fill classes
    for cls in (
        f".{table_class_hint}",
        ".data005-a-panel",
    ):
        pass
    # Ensure common fill helpers present once
    needs = []
    base = css_path.stem.replace(".a.style", "").replace(".style", "")
    # e.g. data005.a.style.css → data005-a
    m = re.match(r"([a-z0-9]+)\.a\.style", css_path.name, re.I)
    prefix = None
    if m:
        prefix = m.group(1) + "-a"
    if prefix:
        panel = f".{prefix}-panel"
        page = f".{prefix}-page"
        table = f".{prefix}-table"
        if panel in css and "min-width: 0" not in css.split(panel)[1][:200] if panel in css else True:
            if panel in css:
                # inject into existing panel block if missing width
                def inj(block_name: str, props: str) -> None:
                    nonlocal css, changed
                    pat = re.compile(rf"({re.escape(block_name)}\s*\{{)([^}}]*)(\}})", re.DOTALL)

                    def add(mm: re.Match[str]) -> str:
                        body = mm.group(2)
                        add_props = []
                        for line in props.split(";"):
                            line = line.strip()
                            if not line:
                                continue
                            key = line.split(":")[0].strip()
                            if key and key not in body:
                                add_props.append(f"    {line};")
                        if not add_props:
                            return mm.group(0)
                        nonlocal_changed = True
                        return mm.group(1) + body.rstrip() + "\n" + "\n".join(add_props) + "\n" + mm.group(3)

                    new_css, n = pat.subn(add, css, count=1)
                    if n:
                        # detect change
                        if new_css != css:
                            css = new_css
                            changed = True

                if panel in css:
                    inj(panel, "width: 100%; min-width: 0; overflow: auto")
                else:
                    css += f"\n{panel} {{\n    width: 100%;\n    min-width: 0;\n    overflow: auto;\n}}\n"
                    changed = True
                if page in css:
                    inj(page, "width: 100%; min-width: 0")
                if table in css:
                    inj(table, "width: 100%")
                elif re.search(rf"\.{prefix}-table\b", css) is None and "table" in css_path.read_text(
                    encoding="utf-8"
                ):
                    pass
        else:
            if panel not in css:
                css += f"\n{panel} {{\n    width: 100%;\n    min-width: 0;\n    overflow: auto;\n    flex: 1 1 auto;\n    min-height: 280px;\n}}\n"
                changed = True
            if page in css:
                inj = re.compile(rf"({re.escape(page)}\s*\{{)([^}}]*)(\}})", re.DOTALL)

                def add_page(mm: re.Match[str]) -> str:
                    body = mm.group(2)
                    extra = ""
                    if "width: 100%" not in body:
                        extra += "\n    width: 100%;"
                    if "min-width: 0" not in body:
                        extra += "\n    min-width: 0;"
                    if not extra:
                        return mm.group(0)
                    return mm.group(1) + body.rstrip() + extra + "\n" + mm.group(3)

                new_css = inj.sub(add_page, css, count=1)
                if new_css != css:
                    css = new_css
                    changed = True
            if table not in css:
                # only add if vue has table class
                pass
            else:
                inj_t = re.compile(rf"({re.escape(table)}\s*\{{)([^}}]*)(\}})", re.DOTALL)

                def add_t(mm: re.Match[str]) -> str:
                    body = mm.group(2)
                    if "width: 100%" in body:
                        return mm.group(0)
                    return mm.group(1) + body.rstrip() + "\n    width: 100%;\n" + mm.group(3)

                new_css = inj_t.sub(add_t, css, count=1)
                if new_css != css:
                    css = new_css
                    changed = True

    if changed:
        css_path.write_text(css, encoding="utf-8")
    return changed


def patch_css_simple(css_path: Path, vue_text: str) -> str:
    """Simpler CSS patch — append fill rules if missing."""
    if not css_path.exists():
        return "no-css"
    m = re.match(r"([a-z0-9]+)\.a\.style", css_path.name, re.I)
    if not m:
        return "skip"
    prefix = m.group(1) + "-a"
    css = css_path.read_text(encoding="utf-8")
    notes = []
    blocks: list[tuple[str, str]] = []
    page = f".{prefix}-page"
    panel = f".{prefix}-panel"
    table = f".{prefix}-table"
    fill = f".{prefix}-table-fill"

    def ensure_props(selector: str, props: dict[str, str]) -> None:
        nonlocal css
        if selector not in css and selector.replace(".", "") not in vue_text and selector != page:
            # only create panel if vue references it
            cls = selector.lstrip(".")
            if cls not in vue_text and not (selector == table and "<table" in vue_text):
                return
            if selector not in css:
                body = "\n".join(f"    {k}: {v};" for k, v in props.items())
                css += f"\n{selector} {{\n{body}\n}}\n"
                notes.append(f"+{selector}")
                return
        pat = re.compile(rf"({re.escape(selector)}\s*\{{)([^}}]*)(\}})", re.DOTALL)
        mm = pat.search(css)
        if not mm:
            body = "\n".join(f"    {k}: {v};" for k, v in props.items())
            css += f"\n{selector} {{\n{body}\n}}\n"
            notes.append(f"+{selector}")
            return
        body = mm.group(2)
        extra = []
        for k, v in props.items():
            if f"{k}:" not in body:
                extra.append(f"    {k}: {v};")
        if not extra:
            return
        css = css[: mm.start()] + mm.group(1) + body.rstrip() + "\n" + "\n".join(extra) + "\n" + mm.group(3) + css[mm.end() :]
        notes.append(f"~{selector}")

    ensure_props(page, {"width": "100%", "min-width": "0"})
    if f"{prefix}-panel" in vue_text or panel in css:
        ensure_props(panel, {"width": "100%", "min-width": "0", "overflow": "auto", "flex": "1 1 auto", "min-height": "280px"})
    if f"{prefix}-table-fill" in vue_text or fill in css:
        ensure_props(fill, {"width": "100%", "min-width": "0", "overflow": "auto"})
    if "<table" in vue_text:
        ensure_props(table, {"width": "100%"})

    if notes:
        css_path.write_text(css, encoding="utf-8")
        return ",".join(notes)
    return "ok"


def main() -> None:
    rows = []
    for vue in sorted(VIEW.rglob("index.vue")):
        key = screen_key(vue)
        text = vue.read_text(encoding="utf-8")
        text2, before, after = bump_max_width(text, key)
        text3, n_width = ensure_grid_width(text2)
        css_note = ""
        # style next to vue
        for cand in vue.parent.glob("*.style.css"):
            css_note = patch_css_simple(cand, text3)
        # DATA-005: drop rigid height="260" on main grids
        if key == "data/005":
            text3 = re.sub(
                r'(<nts-grid-list\b[^>]*?)\s+height="260"',
                r"\1",
                text3,
                flags=re.DOTALL,
            )
            # move banner errors toward alert if easy — leave notification as-is for this pass
        if text3 != text:
            vue.write_text(text3, encoding="utf-8")
        grid_w = f"+{n_width}" if n_width else ("has" if re.search(r'nts-grid-list[^>]*width\s*=', text3, re.DOTALL) else "n/a")
        if before != after or n_width or (css_note not in ("ok", "no-css", "skip", "")):
            rows.append((key, before, after, f"gridWidth:{grid_w};css:{css_note}"))

    out = Path(__file__).resolve().parent / "FILL_WIDTH_FE-report.md"
    lines = [
        "# FILL_WIDTH_FE report",
        "",
        "| Screen | max-width before | after | notes |",
        "|--------|------------------|-------|-------|",
    ]
    for r in rows:
        lines.append(f"| {r[0]} | {r[1]} | {r[2]} | {r[3]} |")
    lines.append("")
    lines.append(f"Total patched rows: {len(rows)}")
    out.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Wrote {out} ({len(rows)} screens)")


if __name__ == "__main__":
    main()
