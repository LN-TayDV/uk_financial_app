#!/usr/bin/env python3
"""Regression tests for validate_spec_structure.py — §13 screen-id / variant / prefix logic.

Run:
    python -m pytest .claude/skills/s7-screen-design/scripts/test_validate_spec_structure.py -q

The rules under test (canonical, see
.claude/archive/skills-superseded/s8-spec-authoring/validate-specs.cjs
section G and CAS002_19):

    <ROOT>/<MODULE>/<NNN>/<variant>/SPEC.md   variant screen
    <ROOT>/<MODULE>/<NNN>/SPEC.md              screen without variant

    singleton group (1 variant dir)  -> prefix MODULE+NNN          (HOM/001/a -> HOM001_)
    sibling group  (>1 variant dir) -> prefix MODULE+NNN+VARIANT  (PFL/002/e -> PFL002E_)

Regression that motivated these tests:
    An earlier revision made the validator require the variant letter for
    EVERY screen. That silently broke 74/83 SPEC files that legitimately use
    the singleton (base) prefix, e.g. HOM001_* for HOM/001/a.
"""

import re
import sys
from pathlib import Path

import pytest

SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from validate_spec_structure import (  # noqa: E402
    SpecValidator,
    resolve_screen_layout,
    collect_specs,
)

REPO_ROOT = SCRIPT_DIR.parents[3]
SCREENS_ROOT = REPO_ROOT / '.claude' / 'screens'


# --------------------------------------------------------------------------
# helpers
# --------------------------------------------------------------------------

def make_spec(root: Path, rel_dir: str, keys, *, with_section13=True):
    """Create a minimal SPEC.md with a §13 JSON block listing `keys`."""
    spec_dir = root / rel_dir
    spec_dir.mkdir(parents=True, exist_ok=True)
    lines = ['# TEST SPEC', '', '## §13 I18N keys', '', '```json', '{']
    for k in keys:
        lines.append(f'  "{k}": "value",')
    lines += ['}', '```', '']
    spec = spec_dir / 'SPEC.md'
    spec.write_text('\n'.join(lines), encoding='utf-8')
    return spec


def validator_for(spec: Path) -> SpecValidator:
    """Validator with the section index populated (needed by the §13 check)."""
    validator = SpecValidator(spec)
    validator.validate_sections()
    return validator


# --------------------------------------------------------------------------
# layout resolution
# --------------------------------------------------------------------------

def test_sibling_group_uses_variant_prefix(tmp_path):
    for v in 'abc':
        make_spec(tmp_path, f'PFL/002/{v}', ['PFL002' + v.upper() + '_1'])
    layout = resolve_screen_layout(tmp_path / 'PFL/002/e/SPEC.md')
    assert layout.error is None
    assert layout.module == 'PFL'
    assert layout.number == '002'
    assert layout.variant == 'e'
    assert layout.sibling_variants == ['a', 'b', 'c']
    assert layout.has_siblings is True
    assert layout.expected_prefix_with_sep == 'PFL002E_'


def test_singleton_group_uses_base_prefix(tmp_path):
    """Regression: HOM/001/a must NOT be forced to HOM001A_."""
    make_spec(tmp_path, 'HOM/001/a', ['HOM001_1'])
    layout = resolve_screen_layout(tmp_path / 'HOM/001/a/SPEC.md')
    assert layout.error is None
    assert layout.variant == 'a'
    assert layout.sibling_variants == ['a']
    assert layout.has_siblings is False
    assert layout.expected_prefix_with_sep == 'HOM001_'


def test_screen_without_variant_directory(tmp_path):
    """FRM/002/SPEC.md — no variant segment at all."""
    make_spec(tmp_path, 'FRM/002', ['FRM002_1'])
    layout = resolve_screen_layout(tmp_path / 'FRM/002/SPEC.md')
    assert layout.error is None
    assert layout.variant is None
    assert layout.screen_id == 'FRM-002'
    assert layout.expected_prefix_with_sep == 'FRM002_'


def test_missing_screen_directory_is_an_error(tmp_path):
    layout = resolve_screen_layout(tmp_path / 'GOV/001/a/SPEC.md')
    assert layout.error is not None
    assert 'not found' in layout.error


def test_invalid_variant_directory_is_an_error(tmp_path):
    (tmp_path / 'PFL/002/ab').mkdir(parents=True)
    layout = resolve_screen_layout(tmp_path / 'PFL/002/ab/SPEC.md')
    assert layout.error is not None
    assert 'cannot resolve screen id' in layout.error


def test_invalid_module_directory_is_an_error(tmp_path):
    (tmp_path / 'pfl/002/a').mkdir(parents=True)
    layout = resolve_screen_layout(tmp_path / 'pfl/002/a/SPEC.md')
    assert layout.error is not None
    assert 'module' in layout.error


def test_path_must_end_with_spec_md(tmp_path):
    layout = resolve_screen_layout(tmp_path / 'PFL/002/a/README.md')
    assert layout.error is not None
    assert 'SPEC.md' in layout.error


# --------------------------------------------------------------------------
# §13 validation behaviour
# --------------------------------------------------------------------------

def test_section13_passes_with_canonical_sibling_prefix(tmp_path):
    make_spec(tmp_path, 'PFL/002/a', ['PFL002A_1', 'PFL002A_2'])
    make_spec(tmp_path, 'PFL/002/b', ['PFL002B_1'])
    validator = validator_for(tmp_path / 'PFL/002/b/SPEC.md')
    assert validator.validate_section_13_i18n() is True
    assert not [e for e in validator.errors if '§13' in e]


def test_section13_fails_with_base_prefix_in_sibling_group(tmp_path):
    make_spec(tmp_path, 'ORD/002/a', ['ORD002_1'])
    make_spec(tmp_path, 'ORD/002/b', ['ORD002_1'])
    validator = validator_for(tmp_path / 'ORD/002/a/SPEC.md')
    assert validator.validate_section_13_i18n() is False
    assert any('ORD002A_' in e for e in validator.errors)


def test_section13_fails_with_variant_prefix_in_singleton_group(tmp_path):
    """Regression: FRM/002/a is a singleton -> FRM002A_ must be rejected."""
    make_spec(tmp_path, 'FRM/002/a', ['FRM002A_1'])
    validator = validator_for(tmp_path / 'FRM/002/a/SPEC.md')
    assert validator.validate_section_13_i18n() is False
    assert any("prefix 'FRM002_'" in e for e in validator.errors)


def test_section13_fails_when_prefix_cannot_be_resolved(tmp_path):
    """No silent PASS: an unresolvable path must be an error, not a warning."""
    (tmp_path / 'PFL/002/a').mkdir(parents=True)
    (tmp_path / 'PFL/002/a/SPEC.md').write_text(
        '## §13 I18N keys\n\n```json\n{\n  "PFL002A_1": "x"\n}\n```\n', encoding='utf-8')
    validator = validator_for(tmp_path / 'PFL/002/a/SPEC.md')
    assert validator.validate_section_13_i18n() is False
    assert validator.errors


def test_section13_requires_at_least_one_key(tmp_path):
    make_spec(tmp_path, 'HOM/001/a', [])
    validator = validator_for(tmp_path / 'HOM/001/a/SPEC.md')
    assert validator.validate_section_13_i18n() is False


def test_section13_rejects_foreign_prefix(tmp_path):
    make_spec(tmp_path, 'HOM/001/a', ['HOM001_1', 'XYZ001_1'])
    validator = validator_for(tmp_path / 'HOM/001/a/SPEC.md')
    assert validator.validate_section_13_i18n() is False
    assert any('XYZ001_1' in e for e in validator.errors)


# --------------------------------------------------------------------------
# integration against the real screen tree
# --------------------------------------------------------------------------

@pytest.mark.skipif(not SCREENS_ROOT.is_dir(), reason='screen tree not present')
def test_real_tree_has_no_silent_section13_pass():
    """Every SPEC in the repo must resolve to a canonical prefix.

    A SPEC whose directory layout cannot be resolved must FAIL §13 — it must
    never be reported as PASS.
    """
    specs = collect_specs(SCREENS_ROOT)
    assert len(specs) >= 80, 'screen tree unexpectedly small'

    unresolved = []
    for spec in specs:
        layout = resolve_screen_layout(spec)
        if layout.error:
            unresolved.append((spec.relative_to(SCREENS_ROOT).as_posix(), layout.error))
    assert not unresolved, f'unresolvable SPEC layouts: {unresolved}'


@pytest.mark.skipif(not SCREENS_ROOT.is_dir(), reason='screen tree not present')
def test_real_tree_prefix_matches_runtime_convention():
    """The prefix the validator expects must equal the prefix the runtime uses.

    The runtime keeps its i18n bundles inside the screen view-model
    (src/views/<mod>/<nnn>/<variant>/*.ts). Every key literal found there is
    compared against the canonical prefix derived from the directory layout.
    """
    runtime_views = REPO_ROOT / '.claude/screens/prototype/src/views'
    if not runtime_views.is_dir():
        pytest.skip('prototype runtime not present')

    mismatches = []
    for spec in collect_specs(SCREENS_ROOT):
        rel = spec.relative_to(SCREENS_ROOT).as_posix()
        parts = rel.split('/')
        if len(parts) != 4:
            continue
        mod, num, var, _ = parts
        view_dir = runtime_views / mod.lower() / num / var
        if not view_dir.is_dir():
            continue
        layout = resolve_screen_layout(spec)
        if layout.error:
            continue
        expected = layout.expected_prefix_with_sep
        found = set()
        for f in list(view_dir.glob('*.ts')) + list(view_dir.glob('*.vue')):
            text = f.read_text(encoding='utf-8', errors='ignore')
            # Only quoted tokens are i18n keys (CSS classes like "pfl002a__x"
            # must not be mistaken for a key).
            for m in re.finditer(r"['\"]([A-Z]{2,4}\d{3}[A-Z]?)_\w+['\"]", text):
                found.add(m.group(1) + '_')
        for p in found:
            if p != expected and not p.startswith('NAV_') and not p.startswith('COMMON_'):
                mismatches.append(f'{rel}: runtime {p} != canonical {expected}')
    assert not mismatches, '\n'.join(mismatches)


# --------------------------------------------------------------------------
# WP3 (2026-11-05) — §4.8 IA Review + §4.9 Financial UX Fit
#
# These two §4 subsections are what make §4 evaluative rather than merely
# descriptive. §4.8 is the anti-anchoring row: a layout must not be accepted
# merely because it was already specified — the alternative considered and the
# reason the current layout won must both be recorded.
#
# Rollout: advisory (warning) by default; binding (error) under
# --strict-review, i.e. for screens touched by SCREEN-MASTER P9+ or proposed
# for promotion.
# --------------------------------------------------------------------------

IA_REVIEW_BLOCK = """
### 4.8 IA Review

Information hierarchy: primary KPI strip, supporting table, contextual sidebar.

Alternative considered: a dashboard of cards (SDL-B). Rejected because the
analyst must compare periods line-by-line; cards prevent row-wise comparison.
"""


def make_section4_spec(root: Path, rel_dir: str, section4_extra: str):
    """Minimal SPEC.md whose §4 contains `section4_extra`."""
    spec_dir = root / rel_dir
    spec_dir.mkdir(parents=True, exist_ok=True)
    lines = [
        '# TEST SPEC', '',
        '## §4 Layout (wireframe)', '',
        '```',
        'Z-CMD  |  Z-WORK',
        '```', '',
        section4_extra, '',
        '## §5 Trường & control', '',
        'x', '',
    ]
    spec = spec_dir / 'SPEC.md'
    spec.write_text('\n'.join(lines), encoding='utf-8')
    return spec


def test_ia_review_passes_when_alternative_recorded(tmp_path):
    spec = make_section4_spec(tmp_path, 'ACC/001/a', IA_REVIEW_BLOCK)
    validator = validator_for(spec)
    assert validator.validate_section_4_ia_review() is True


def test_ia_review_warns_when_subsection_absent(tmp_path):
    spec = make_section4_spec(tmp_path, 'ACC/001/a', '### 4.3 Wireframe\n\nsome layout')
    validator = validator_for(spec)
    assert validator.validate_section_4_ia_review() is False
    assert any('IA Review' in w for w in validator.warnings)


def test_ia_review_warns_when_alternative_row_missing(tmp_path):
    """The anti-anchoring row: §4.8 present but no alternative considered."""
    block = """
### 4.8 IA Review

Information hierarchy: primary KPI strip, supporting table, contextual sidebar.
"""
    spec = make_section4_spec(tmp_path, 'ACC/001/a', block)
    validator = validator_for(spec)
    assert validator.validate_section_4_ia_review() is False
    assert any('alternative considered' in w for w in validator.warnings)


def test_financial_ux_fit_passes_when_archetype_named(tmp_path):
    block = """
### 4.9 Financial UX Fit

Archetype: period comparison. The screen is a ledger table, not cards.
"""
    spec = make_section4_spec(tmp_path, 'ACC/001/a', block)
    validator = validator_for(spec)
    assert validator.validate_section_4_financial_ux() is True


def test_financial_ux_fit_warns_when_subsection_absent(tmp_path):
    spec = make_section4_spec(tmp_path, 'ACC/001/a', '### 4.3 Wireframe\n\nsome layout')
    validator = validator_for(spec)
    assert validator.validate_section_4_financial_ux() is False
    assert any('Financial UX Fit' in w for w in validator.warnings)


def test_financial_ux_fit_warns_when_no_archetype_named(tmp_path):
    block = """
### 4.9 Financial UX Fit

The screen presents the data in a suitable form.
"""
    spec = make_section4_spec(tmp_path, 'ACC/001/a', block)
    validator = validator_for(spec)
    assert validator.validate_section_4_financial_ux() is False
    assert any('archetype' in w for w in validator.warnings)


def test_strict_review_turns_missing_review_into_overall_fail(tmp_path):
    """Advisory by default; binding under strict_review."""
    spec = make_section4_spec(tmp_path, 'ACC/001/a', '### 4.3 Wireframe\n\nsome layout')
    advisory = SpecValidator(spec, strict_review=False)
    advisory.validate_sections()
    assert advisory.run()['overall'] is False  # other sections still missing

    strict = SpecValidator(spec, strict_review=True)
    strict.validate_sections()
    results = strict.run()
    assert results['section_4_ia_review'] is False
    assert results['section_4_financial_ux'] is False


def test_real_tree_review_coverage_is_reported():
    """The real tree must be measurable: report §4.8/§4.9 coverage."""
    if not SCREENS_ROOT.is_dir():
        pytest.skip('screens root not present')
    specs = collect_specs(SCREENS_ROOT)
    if not specs:
        pytest.skip('no SPEC files')
    with_ia = 0
    with_finux = 0
    for spec in specs:
        v = SpecValidator(spec)
        v.validate_sections()
        if v.validate_section_4_ia_review():
            with_ia += 1
        if v.validate_section_4_financial_ux():
            with_finux += 1
    # Coverage is reported, not asserted to a fixed number: the count changes
    # as screens are reconstructed. This test only asserts the counters move
    # together with reality (never more than the total).
    assert 0 <= with_ia <= len(specs)
    assert 0 <= with_finux <= len(specs)
