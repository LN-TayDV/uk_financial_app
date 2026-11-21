#!/usr/bin/env python3
"""
Automated SPEC.md Structure Validator
Validates 14 canonical sections, §36A reference, §36B checklist, §9 states, §13 i18n keys, §4 wireframe zones, §7 DTOs.
Usage: python validate_spec_structure.py <SPEC.md>
Returns: PASS/FAIL with specific line numbers. No LLM context needed.
"""

import re
import sys
import json
import argparse
from pathlib import Path
from typing import List, Tuple, Dict, Any, Optional

# ---------------------------------------------------------------------------
# Screen layout resolution (screen id / variant / i18n prefix)
#
# Canonical SPEC directory layout (as used by .claude/screens/**):
#     <ROOT>/<MODULE>/<NNN>/<variant>/SPEC.md   (variant screen)
#     <ROOT>/<MODULE>/<NNN>/SPEC.md              (screen without variant)
#
# Canonical i18n prefix rule (see .claude/skills/step-3/validate-specs.cjs
# section G, "PREFIX rule", and CAS002_19 governance note):
#     singleton group (only ONE variant directory exists for MODULE/NNN)
#         -> prefix = MODULE + NNN                e.g. HOM/001/a  -> HOM001_
#     sibling group (MORE THAN ONE variant directory exists for MODULE/NNN)
#         -> prefix = MODULE + NNN + VARIANT      e.g. PFL/002/e  -> PFL002E_
# The variant letter is only required when it is needed to avoid a
# cross-screen key collision.
# ---------------------------------------------------------------------------

MODULE_RE = re.compile(r'^[A-Z]{2,4}$')
NUMBER_RE = re.compile(r'^\d{3}$')
VARIANT_RE = re.compile(r'^[a-z]$')


class ScreenLayout:
    """Resolved on-disk layout of a SPEC.md file."""

    def __init__(
        self,
        module: str = '',
        number: str = '',
        variant: Optional[str] = None,
        root: Optional[Path] = None,
        sibling_variants: Optional[List[str]] = None,
        error: Optional[str] = None,
    ):
        self.module = module
        self.number = number
        self.variant = variant
        self.root = root
        self.sibling_variants = sibling_variants or []
        self.error = error

    @property
    def group_key(self) -> str:
        return f'{self.module}{self.number}'

    @property
    def screen_id(self) -> str:
        if self.variant:
            return f'{self.module}-{self.number}{self.variant.upper()}'
        return f'{self.module}-{self.number}'

    @property
    def has_siblings(self) -> bool:
        return len(self.sibling_variants) > 1

    @property
    def expected_prefix(self) -> str:
        """Expected i18n key prefix (without trailing underscore)."""
        if self.variant and self.has_siblings:
            return f'{self.group_key}{self.variant.upper()}'
        return self.group_key

    @property
    def expected_prefix_with_sep(self) -> str:
        return f'{self.expected_prefix}_'


def resolve_screen_layout(spec_path: Path) -> ScreenLayout:
    """Resolve MODULE / NNN / variant from the SPEC.md path.

    Never guesses: when the directory structure does not carry enough
    evidence the returned layout carries an ``error`` instead of a
    silently inferred prefix.
    """
    spec_path = Path(spec_path)
    parts = list(spec_path.parts)

    if not parts or parts[-1].upper() != 'SPEC.MD':
        return ScreenLayout(error=f'path does not end with SPEC.md: {spec_path}')

    spec_dir = spec_path.parent           # .../<NNN>/<variant>  or  .../<NNN>
    last_dir = spec_dir.name

    variant: Optional[str] = None
    if VARIANT_RE.match(last_dir):
        variant = last_dir
        group_dir = spec_dir.parent       # .../<NNN>
    else:
        group_dir = spec_dir

    if not group_dir.name or not NUMBER_RE.match(group_dir.name):
        return ScreenLayout(
            error=('cannot resolve screen id: expected '
                   '<ROOT>/<MODULE>/<NNN>/[<variant>]/SPEC.md, got '
                   f'{spec_path}'))

    module_dir = group_dir.parent         # .../<MODULE>
    if not module_dir.name or not MODULE_RE.match(module_dir.name):
        return ScreenLayout(
            error=f'invalid screen module directory "{module_dir.name}" in {spec_path}')

    number = group_dir.name
    module = module_dir.name
    root = module_dir.parent

    # Collect sibling variants from <ROOT>/<MODULE>/<NNN>/
    siblings: List[str] = []
    if group_dir.is_dir():
        for child in sorted(group_dir.iterdir()):
            if child.is_dir() and VARIANT_RE.match(child.name):
                siblings.append(child.name)
    else:
        return ScreenLayout(error=f'screen directory not found: {group_dir}')

    return ScreenLayout(
        module=module,
        number=number,
        variant=variant,
        root=root,
        sibling_variants=siblings,
    )


class SpecValidator:
    def __init__(self, spec_path: Path, strict_review: bool = False):
        self.spec_path = spec_path
        self.content = spec_path.read_text(encoding='utf-8')
        self.lines = self.content.split('\n')
        self.errors: List[str] = []
        self.warnings: List[str] = []
        self.section_lines: Dict[str, int] = {}
        # WP3: when True, a missing §4.8 (IA Review) or §4.9 (Financial UX Fit)
        # fails the overall verdict instead of only warning.
        self.strict_review = strict_review
        
    def find_section(self, pattern: str) -> int:
        """Find line number of section header (1-indexed). Returns -1 if not found."""
        for i, line in enumerate(self.lines):
            if re.match(pattern, line.strip()):
                return i + 1
        return -1
    
    def validate_sections(self) -> bool:
        """Check all 14 canonical sections exist."""
        required_sections = [
            (r'^##\s*§1[\.\s]+Mục\s+đích', '§1 Mục đích'),
            (r'^##\s*§2[\.\s]+User\s+story', '§2 User story'),
            (r'^##\s*§3[\.\s]+Điều\s+kiện\s+vào', '§3 Điều kiện vào / Deep-link'),
            (r'^##\s*§4[\.\s]+(Layout|Bố\s+cục)', '§4 Layout (wireframe)'),
            (r'^##\s*§5[\.\s]+Trường', '§5 Trường & control'),
            (r'^##\s*§6[\.\s]+Hành\s+động', '§6 Hành động'),
            (r'^##\s*§7[\.\s]+(API|DTO)', '§7 API / Dữ liệu (DTO)'),
            (r'^##\s*§8[\.\s]+(Empty|Error|Loading)', '§8 Empty / Error states'),
            (r'^##\s*§9[\.\s]+State\s+Machine', '§9 State Machine'),
            (r'^##\s*§10[\.\s]+§36A', '§10 §36A Domain Traceability'),
            (r'^##\s*§11[\.\s]+§36B', '§11 §36B Canonical Checklist'),
            (r'^##\s*§12[\.\s]+(§36D|Damodaran)', '§12 Damodaran BC Mapping'),
            (r'^##\s*§13[\.\s]+I18N', '§13 I18N keys'),
            (r'^##\s*§14[\.\s]+Liên\s+kết', '§14 Liên kết'),
        ]
        
        all_pass = True
        for pattern, name in required_sections:
            line = self.find_section(pattern)
            if line == -1:
                self.errors.append(f"MISSING SECTION: {name} (pattern: {pattern})")
                all_pass = False
            else:
                self.section_lines[name] = line
        return all_pass
    
    def validate_section_order(self) -> bool:
        """Check sections are in correct order 1-14."""
        section_order = [
            '§1 Mục đích', '§2 User story', '§3 Điều kiện vào / Deep-link',
            '§4 Layout (wireframe)', '§5 Trường & control', '§6 Hành động',
            '§7 API / Dữ liệu (DTO)', '§8 Empty / Error states', '§9 State Machine',
            '§10 §36A Domain Traceability', '§11 §36B Canonical Checklist',
            '§12 Damodaran BC Mapping', '§13 I18N keys', '§14 Liên kết'
        ]
        
        lines_in_order = []
        for s in section_order:
            if s in self.section_lines:
                lines_in_order.append((s, self.section_lines[s]))
        
        all_pass = True
        for i in range(1, len(lines_in_order)):
            if lines_in_order[i][1] < lines_in_order[i-1][1]:
                self.errors.append(f"SECTION ORDER: {lines_in_order[i][0]} (line {lines_in_order[i][1]}) before {lines_in_order[i-1][0]} (line {lines_in_order[i-1][1]})")
                all_pass = False
        return all_pass
    
    def _find_section_key(self, prefix: str) -> str:
        """Find section key by prefix (case-insensitive)."""
        for k in self.section_lines:
            if k.lower().startswith(prefix.lower()):
                return k
        return None
    
    def validate_section_36a(self) -> bool:
        """§10 §36A must reference domain/design.md §6.1, not create own table."""
        if '§10 §36A Domain Traceability' not in self.section_lines:
            return False
        
        start = self.section_lines['§10 §36A Domain Traceability']
        end = len(self.lines)
        for s in ['§11 §36B Canonical Checklist', '§12 Damodaran BC Mapping', '§13 I18N keys', '§14 Liên kết']:
            if s in self.section_lines and self.section_lines[s] > start:
                end = min(end, self.section_lines[s])
        
        section_content = '\n'.join(self.lines[start-1:end-1])
        
        # Must contain reference to domain/design.md §6.1
        if 'domain/design.md' not in section_content and 'design.md §6.1' not in section_content:
            self.errors.append(f"§36A (line {start}): Missing reference to domain/design.md §6.1")
            return False
        
        # Must NOT contain a raw traceability table (| Screen Item | Type | Domain Source |)
        if '| Screen Item | Type | Domain Source |' in section_content:
            self.errors.append(f"§36A (line {start}): Contains self-created traceability table — must reference domain/design.md §6.1 only")
            return False
        
        return True
    
    def validate_section_36b(self) -> bool:
        """§11 §36B must have 13 checklist rows with PASS/FAIL."""
        if '§11 §36B Canonical Checklist' not in self.section_lines:
            return False
        
        start = self.section_lines['§11 §36B Canonical Checklist']
        end = len(self.lines)
        for s in ['§12 Damodaran BC Mapping', '§13 I18N keys', '§14 Liên kết']:
            if s in self.section_lines and self.section_lines[s] > start:
                end = min(end, self.section_lines[s])
        
        section_content = '\n'.join(self.lines[start-1:end-1])
        
        # Count checklist items (lines with [ ] or [x] or [✓] or PASS/FAIL)
        checklist_pattern = r'^\s*[-*]\s*\[[ x✓]\]|^\s*\d+\.\s*\[[ x✓]\]|PASS|FAIL'
        matches = re.findall(checklist_pattern, section_content, re.MULTILINE | re.IGNORECASE)
        
        if len(matches) < 13:
            self.errors.append(f"§36B (line {start}): Only {len(matches)} checklist rows, need ≥13")
            return False
        
        return True
    
    def validate_section_9_state_machine(self) -> bool:
        """§9 State Machine must have ≥3 states including INITIAL/LOADING/LOADED/ERROR."""
        if '§9 State Machine' not in self.section_lines:
            return False
        
        start = self.section_lines['§9 State Machine']
        end = len(self.lines)
        for s in ['§10 §36A Domain Traceability', '§11 §36B Canonical Checklist', '§12 Damodaran BC Mapping', '§13 I18N keys', '§14 Liên kết']:
            if s in self.section_lines and self.section_lines[s] > start:
                end = min(end, self.section_lines[s])
        
        section_content = '\n'.join(self.lines[start-1:end-1])
        
        required_states = ['INITIAL', 'LOADING', 'LOADED', 'ERROR']
        found_states = [s for s in required_states if s in section_content]
        
        if len(found_states) < 3:
            self.errors.append(f"§9 (line {start}): Only {len(found_states)}/4 required states found ({', '.join(found_states)}). Need >=3 of INITIAL/LOADING/LOADED/ERROR")
            return False
        
        # Check for transitions documentation
        if 'transition' not in section_content.lower() and '→' not in section_content:
            self.warnings.append(f"§9 (line {start}): No transition documentation found (→ or 'transition')")
        
        return True
    
    def validate_section_13_i18n(self) -> bool:
        """§13 I18N keys must use the canonical screen prefix.

        Canonical prefix rule (mirrors .claude/skills/step-3/validate-specs.cjs
        section G / CAS002_19):
          * singleton group  -> MODULE+NNN          (HOM/001/a   -> HOM001_)
          * sibling group    -> MODULE+NNN+VARIANT  (PFL/002/e   -> PFL002E_)
        The screen layout is read from the directory structure. When the
        structure does not carry enough evidence the check FAILS (never a
        silent pass and never a guessed prefix).
        """
        # Find the actual section key (case-insensitive for Keys/keys)
        section_key = None
        for k in self.section_lines:
            if k.lower().startswith('§13 i18n'):
                section_key = k
                break
        if not section_key:
            return False

        start = self.section_lines[section_key]
        end = len(self.lines)
        for s in ['§14 Liên kết']:
            if s in self.section_lines and self.section_lines[s] > start:
                end = min(end, self.section_lines[s])

        section_content = '\n'.join(self.lines[start-1:end-1])

        layout = resolve_screen_layout(self.spec_path)
        if layout.error:
            self.errors.append(f"§13 (line {start}): {layout.error}")
            return False

        expected_prefix = layout.expected_prefix_with_sep

        if layout.variant and layout.has_siblings:
            self.warnings.append(
                f"§13: sibling group {layout.group_key} has variants "
                f"{','.join(layout.sibling_variants)} -> expected prefix '{expected_prefix}'")
        elif layout.variant:
            self.warnings.append(
                f"§13: singleton group {layout.group_key} -> expected prefix '{expected_prefix}'")

        # Find i18n keys (lines with key: value pattern)
        key_pattern = r'^\s*["\']?([A-Z]{2,4}\d{3}[A-Z]?_\w+)["\']?\s*:'
        keys = re.findall(key_pattern, section_content, re.MULTILINE)

        if not keys:
            self.errors.append(f"§13 (line {start}): No i18n keys found with screen prefix pattern")
            return False

        non_prefixed = [k for k in keys if not k.startswith(expected_prefix)]
        if non_prefixed:
            self.errors.append(f"§13 (line {start}): {len(non_prefixed)} keys missing prefix '{expected_prefix}': {non_prefixed[:5]}")
            return False

        return True
    
    def validate_section_4_wireframe(self) -> bool:
        """§4 Layout must have wireframe with zones (Z-CMD/Z-SUB/Z-WORK/Z-AUX or Z-DLG-BODY/Z-DLG-CMD)."""
        if '§4 Layout (wireframe)' not in self.section_lines:
            return False
        
        start = self.section_lines['§4 Layout (wireframe)']
        end = len(self.lines)
        for s in ['§5 Trường & control', '§6 Hành động', '§7 API / Dữ liệu (DTO)', '§8 Empty / Error states', '§9 State Machine', '§10 §36A Domain Traceability', '§11 §36B Canonical Checklist', '§12 Damodaran BC Mapping', '§13 I18N keys', '§14 Liên kết']:
            if s in self.section_lines and self.section_lines[s] > start:
                end = min(end, self.section_lines[s])
        
        section_content = '\n'.join(self.lines[start-1:end-1])
        
        # Check for zone markers
        full_screen_zones = ['Z-CMD', 'Z-WORK']
        dialog_zones = ['Z-DLG-BODY', 'Z-DLG-CMD']
        
        has_full = all(z in section_content for z in full_screen_zones)
        has_dialog = all(z in section_content for z in dialog_zones)
        
        if not (has_full or has_dialog):
            self.errors.append(f"§4 (line {start}): Wireframe missing required zones (Z-CMD/Z-WORK for full-screen OR Z-DLG-BODY/Z-DLG-CMD for dialog)")
            return False
        
        # Check for slot sheet and binding sheet
        if 'Slot Sheet' not in section_content and 'slot sheet' not in section_content.lower():
            self.warnings.append(f"§4 (line {start}): No slot sheet found")
        if 'Binding Sheet' not in section_content and 'binding sheet' not in section_content.lower():
            self.warnings.append(f"§4 (line {start}): No binding sheet found")

        return True

    # ------------------------------------------------------------------
    # WP3 (2026-11-05) — IA Review (§4.8) + Financial UX Fit (§4.9)
    #
    # These are the two §4 subsections that make §4 evaluative rather than
    # merely descriptive. They are checked here so the criterion is
    # machine-verifiable, not only a matter of reviewer diligence.
    #
    # Rollout: a missing §4.8/§4.9 is a WARNING, not an error, until the
    # screen is touched by the reconstruction chain (SCREEN-MASTER P9+) or
    # proposed for promotion. New/rewritten SPECs must carry both.
    # ------------------------------------------------------------------

    _IA_REVIEW_MARKERS = [
        '§4.8', 'IA Review',
    ]
    _FINUX_MARKERS = [
        '§4.9', 'Financial UX Fit',
    ]

    def _section_4_subcontent(self) -> str:
        """Content of §4 only (same bounds as validate_section_4_wireframe)."""
        if '§4 Layout (wireframe)' not in self.section_lines:
            return ''
        start = self.section_lines['§4 Layout (wireframe)']
        end = len(self.lines)
        for s in ['§5 Trường & control', '§6 Hành động', '§7 API / Dữ liệu (DTO)',
                  '§8 Empty / Error states', '§9 State Machine',
                  '§10 §36A Domain Traceability', '§11 §36B Canonical Checklist',
                  '§12 Damodaran BC Mapping', '§13 I18N keys', '§14 Liên kết']:
            if s in self.section_lines and self.section_lines[s] > start:
                end = min(end, self.section_lines[s])
        return '\n'.join(self.lines[start - 1:end - 1])

    def validate_section_4_ia_review(self) -> bool:
        """§4.8 IA Review must exist and must record the alternative considered.

        §4.8 is the anti-anchoring row: a layout is not accepted because it
        was already specified. The alternative considered and the reason the
        current layout won must both be present.
        """
        content = self._section_4_subcontent()
        if not content:
            return False

        if not any(m in content for m in self._IA_REVIEW_MARKERS):
            self.warnings.append(
                "§4.8: Missing IA Review subsection — layout is described but never judged "
                "(required for screens touched by SCREEN-MASTER P9+ or proposed for promotion)")
            return False

        # The alternative-considered row must not be empty.
        has_alt_marker = any(
            re.search(r'phương\s*án|thay\s*thế|alternative', line, re.IGNORECASE)
            for line in content.split('\n')
        )
        if not has_alt_marker:
            self.warnings.append(
                "§4.8: IA Review present but no 'alternative considered' row — a layout must "
                "not be accepted merely because it was already specified")
            return False

        return True

    def validate_section_4_financial_ux(self) -> bool:
        """§4.9 Financial UX Fit must exist and name the screen's archetype."""
        content = self._section_4_subcontent()
        if not content:
            return False

        if not any(m in content for m in self._FINUX_MARKERS):
            self.warnings.append(
                "§4.9: Missing Financial UX Fit subsection — a financial screen must state "
                "its archetype and judge the presentation form against it")
            return False

        # The archetype must be named explicitly.
        archetypes = [
            'financial statement', 'cash flow', 'portfolio allocation',
            'performance attribution', 'scenario analysis', 'sensitivity analysis',
            'correlation matrix', 'period comparison', 'reconciliation', 'ledger',
            'transaction history', 'risk analysis', 'reference lookup',
        ]
        if not any(a in content.lower() for a in archetypes):
            self.warnings.append(
                "§4.9: Financial UX Fit present but no financial archetype named "
                "(expected one of: financial statement / cash flow / portfolio allocation / "
                "performance attribution / scenario analysis / sensitivity analysis / "
                "correlation matrix / period comparison / reconciliation / ledger / "
                "transaction history / risk analysis)")
            return False

        return True
    
    def validate_section_7_dto(self) -> bool:
        """§7 API/DTO must have TypeScript interfaces with type annotations."""
        if '§7 API / Dữ liệu (DTO)' not in self.section_lines:
            return False
        
        start = self.section_lines['§7 API / Dữ liệu (DTO)']
        end = len(self.lines)
        for s in ['§8 Empty / Error states', '§9 State Machine', '§10 §36A Domain Traceability', '§11 §36B Canonical Checklist', '§12 Damodaran BC Mapping', '§13 I18N keys', '§14 Liên kết']:
            if s in self.section_lines and self.section_lines[s] > start:
                end = min(end, self.section_lines[s])
        
        section_content = '\n'.join(self.lines[start-1:end-1])
        
        # Check for TypeScript interface definitions
        if 'interface' not in section_content and 'type ' not in section_content:
            self.errors.append(f"§7 (line {start}): No TypeScript interface/type definitions found")
            return False
        
        # Check for type annotations (field: type)
        if not re.search(r'\w+\s*:\s*(string|number|boolean|Date|\[\]|Record<|Partial<|Pick<)', section_content):
            self.warnings.append(f"§7 (line {start}): DTO fields may lack type annotations")
        
        return True
    
    def run(self) -> Dict[str, Any]:
        """Run all validations."""
        results = {
            'file': str(self.spec_path),
            'sections_exist': self.validate_sections(),
            'sections_order': self.validate_section_order(),
            'section_36a': self.validate_section_36a(),
            'section_36b': self.validate_section_36b(),
            'section_9': self.validate_section_9_state_machine(),
            'section_13': self.validate_section_13_i18n(),
            'section_4': self.validate_section_4_wireframe(),
            'section_7': self.validate_section_7_dto(),
            'errors': self.errors,
            'warnings': self.warnings,
        }
        # WP3: IA Review (§4.8) + Financial UX Fit (§4.9).
        # These are WARNINGs by default (rollout: they bind on screens touched
        # by SCREEN-MASTER P9+ or proposed for promotion, not retro-blocking on
        # the 87 untouched SPECs). With --strict-review they become errors.
        results['section_4_ia_review'] = self.validate_section_4_ia_review()
        results['section_4_financial_ux'] = self.validate_section_4_financial_ux()

        results['overall'] = all([
            results['sections_exist'],
            results['sections_order'],
            results['section_36a'],
            results['section_36b'],
            results['section_9'],
            results['section_13'],
            results['section_4'],
            results['section_7'],
        ])
        if self.strict_review:
            results['overall'] = results['overall'] and all([
                results['section_4_ia_review'],
                results['section_4_financial_ux'],
            ])
        return results

def _ascii_safe(text: str) -> str:
    return (text.replace('\u2192', '->').replace('\u2713', 'v').replace('\u2717', 'x')
                .encode('ascii', 'replace').decode('ascii'))


def print_single(spec_path: Path, strict_review: bool = False) -> bool:
    """Validate one SPEC.md and print the report. Returns True when PASS."""
    validator = SpecValidator(spec_path, strict_review=strict_review)
    results = validator.run()

    print(f"\n{'='*60}")
    print(f"SPEC VALIDATION: {spec_path.name}")
    print(f"{'='*60}")

    checks = [
        ('14 Sections Exist', results['sections_exist']),
        ('Sections Order', results['sections_order']),
        ('§36A Reference', results['section_36a']),
        ('§36B Checklist (13+)', results['section_36b']),
        ('§9 State Machine (>=3 states)', results['section_9']),
        ('§13 I18N Prefixed Keys', results['section_13']),
        ('§4 Wireframe Zones', results['section_4']),
        ('§7 DTO TypeScript', results['section_7']),
        ('§4.8 IA Review', results['section_4_ia_review']),
        ('§4.9 Financial UX Fit', results['section_4_financial_ux']),
    ]

    for name, passed in checks:
        status = "PASS" if passed else "FAIL"
        print(f"  {status}  {name}")

    if results['warnings']:
        print(f"\nWARNINGS:")
        for w in results['warnings']:
            print(f"  [WARN] {_ascii_safe(w)}")

    if results['errors']:
        print(f"\nERRORS:")
        for e in results['errors']:
            print(f"  [ERROR] {_ascii_safe(e)}")

    print(f"\n{'='*60}")
    print(f"OVERALL: {'PASS' if results['overall'] else 'FAIL'}")
    print(f"{'='*60}\n")

    return results['overall']


def collect_specs(screens_root: Path) -> List[Path]:
    """All SPEC.md files below the screens root, sorted."""
    return sorted(p for p in screens_root.rglob('SPEC.md') if p.is_file())


def run_all(screens_root: Path, as_json: bool = False, strict_review: bool = False) -> int:
    specs = collect_specs(screens_root)
    rows = []
    for spec in specs:
        validator = SpecValidator(spec, strict_review=strict_review)
        results = validator.run()
        layout = resolve_screen_layout(spec)
        rows.append({
            'screen': layout.screen_id if not layout.error else '?',
            'file': spec.relative_to(screens_root).as_posix(),
            'pass': results['overall'],
            'expected_prefix': layout.expected_prefix_with_sep if not layout.error else None,
            'ia_review': results['section_4_ia_review'],
            'financial_ux_fit': results['section_4_financial_ux'],
            'errors': results['errors'],
            'warnings': results['warnings'],
        })

    passed = [r for r in rows if r['pass']]
    failed = [r for r in rows if not r['pass']]
    with_ia = [r for r in rows if r['ia_review']]
    with_finux = [r for r in rows if r['financial_ux_fit']]

    if as_json:
        print(json.dumps({
            'total': len(rows),
            'passed': len(passed),
            'failed': len(failed),
            'with_ia_review': len(with_ia),
            'with_financial_ux_fit': len(with_finux),
            'results': rows,
        }, indent=1, ensure_ascii=False))
        return 1 if failed else 0

    print(f"SPEC VALIDATION (all) — {len(rows)} SPEC files | PASS {len(passed)} | FAIL {len(failed)}")
    print(f"WP3 review coverage: §4.8 IA Review {len(with_ia)}/{len(rows)} | "
          f"§4.9 Financial UX Fit {len(with_finux)}/{len(rows)}"
          f"{' [STRICT]' if strict_review else ' [advisory]'}")
    for r in rows:
        print(f"[{'PASS' if r['pass'] else 'FAIL'}] {r['file']}")
        for e in r['errors']:
            print(f"       X {_ascii_safe(e)}")
    if failed:
        print('\nFAILED (' + str(len(failed)) + '): ' + ', '.join(r['file'] for r in failed))
    return 1 if failed else 0


def main():
    parser = argparse.ArgumentParser(
        description='Validate SPEC.md canonical structure.')
    parser.add_argument('spec', nargs='?', help='path to a SPEC.md file')
    parser.add_argument('--all', action='store_true',
                        help='validate every SPEC.md below --screens-root')
    parser.add_argument('--screens-root', default=None,
                        help='root of the screen tree (default: auto-detect)')
    parser.add_argument('--json', action='store_true', help='machine readable output')
    parser.add_argument('--strict-review', action='store_true',
                        help='WP3: make §4.8 IA Review and §4.9 Financial UX Fit binding '
                             '(FAIL) instead of advisory warnings. Use for screens touched by '
                             'SCREEN-MASTER P9+ or proposed for promotion.')
    args = parser.parse_args()

    if args.all:
        if args.screens_root:
            root = Path(args.screens_root)
        else:
            here = Path(__file__).resolve()
            # .../<repo>/.claude/skills/s7-screen-design/scripts/validate_spec_structure.py
            root = here.parents[3] / 'screens'
        if not root.is_dir():
            print(f'ERROR: screens root not found: {root}')
            sys.exit(1)
        sys.exit(run_all(root, as_json=args.json, strict_review=args.strict_review))

    if not args.spec:
        parser.print_usage()
        print('Usage: python validate_spec_structure.py <SPEC.md> | --all [--screens-root DIR]')
        sys.exit(1)

    spec_path = Path(args.spec)
    if not spec_path.exists():
        print(f'ERROR: File not found: {spec_path}')
        sys.exit(1)

    sys.exit(0 if print_single(spec_path, strict_review=args.strict_review) else 1)

if __name__ == '__main__':
    main()