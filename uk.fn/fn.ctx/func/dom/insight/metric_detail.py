"""
func.dom.insight.metric_detail — contract **"Chi tiết chỉ tiêu"** (pure domain, không I/O).

Vấn đề gốc
----------
Nhóm TSX có **8 màn** cùng nhìn vào một chỉ tiêu (ROE, ROIC, Spread, EVA, Z″ …) nhưng mỗi
màn chỉ thấy một phần: bảng thấy giá trị, biểu đồ thấy đường xu hướng, thẻ Explain thấy
công thức. Người đọc không bao giờ thấy **một** nơi có đủ: giá trị + lịch sử + so sánh +
dòng đầu vào + bước tính + dữ liệu nguồn + provenance.

Vì vậy module này định nghĩa **một** hợp đồng dữ liệu duy nhất cho màn *Chi tiết chỉ tiêu*
(`Metric Detail Workspace`), dùng chung cho cả 8 màn.

Nguyên tắc bất di bất dịch
--------------------------
1. **Thiếu dữ liệu ≠ 0.** Mọi ô đều mang `status` + `reason` (mã ổn định) — UI dịch theo mã.
2. **Không bịa dữ liệu nguồn.** `sourceFacts` có thể **rỗng**; khi đó `provenanceStatus = none`
   và UI phải nói rõ "chỉ còn giá trị đã chuẩn hoá".
3. **Công thức không tính lại ở UI.** `steps` lấy từ `MetricDefinition` (SSOT) và giá trị mỗi
   bước lấy từ calculator (Domain) — UI chỉ hiển thị.
4. **So sánh theo grain.** Kỳ trước / cùng kỳ năm trước chỉ hợp lệ trong **cùng grain**
   (`func.dom.insight.period_compare`).
5. **Kiểm chứng được.** `consistency` tái lập phép tính từ các giá trị trung gian để chứng minh
   con số đang hiển thị không mâu thuẫn với công thức đã công bố.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any, Mapping, Sequence

from func.dom.insight.metric_definitions import (
    METRIC_DEFINITIONS,
    MetricDefinition,
    dependent_codes,
)
from func.dom.insight.metric_result import MetricValue
from func.dom.insight.period_compare import (
    delta_pct,
    period_grain,
    period_sort_key,
    previous_period,
    same_grain,
    yoy_period,
)

# ══════════════════════════════════════════════════════════════════════
# Mã ổn định (UI dịch theo mã, không theo chuỗi)
# ══════════════════════════════════════════════════════════════════════

COMPARISON_PREVIOUS = "PREVIOUS"
COMPARISON_YOY = "YOY"

MATRIX_ROW_KIND_METRIC = "metric"
MATRIX_ROW_KIND_SOURCE = "source"

CONSISTENCY_PASS = "PASS"
CONSISTENCY_FAIL = "FAIL"
CONSISTENCY_SKIPPED = "SKIPPED"

#: Dung sai tương đối cho kiểm chứng phép tính (1e-6 — sai số số thực).
CONSISTENCY_REL_TOL = 1e-6


# ══════════════════════════════════════════════════════════════════════
# Value objects
# ══════════════════════════════════════════════════════════════════════


@dataclass(frozen=True)
class MetricIdentity:
    """**Danh tính** của chỉ tiêu đang xem (mã, nhãn, pack, đơn vị, mô hình)."""

    code: str
    label: str
    pack: str
    field: str
    unit: str
    scale: float
    display_unit: str
    model_id: str
    description: str

    def as_dict(self) -> dict[str, Any]:
        return {
            "code": self.code,
            "label": self.label,
            "pack": self.pack,
            "field": self.field,
            "unit": self.unit,
            "scale": self.scale,
            "displayUnit": self.display_unit,
            "modelId": self.model_id,
            "description": self.description,
        }


@dataclass(frozen=True)
class MetricPoint:
    """Một điểm của chuỗi chỉ tiêu theo kỳ (lịch sử)."""

    period_id: str
    value: float | None
    status: str
    reason: str | None
    unit: str
    scale: float
    data_status: str
    provenance_status: str
    source_id: str | None
    cert_status: str
    grain: str
    warning: str | None = None

    def as_dict(self) -> dict[str, Any]:
        return {
            "periodId": self.period_id,
            "value": self.value,
            "status": self.status,
            "reason": self.reason,
            "unit": self.unit,
            "scale": self.scale,
            "dataStatus": self.data_status,
            "provenanceStatus": self.provenance_status,
            "sourceId": self.source_id,
            "certStatus": self.cert_status,
            "grain": self.grain,
            "warning": self.warning,
        }


@dataclass(frozen=True)
class MetricComparison:
    """So sánh chỉ tiêu với một kỳ tham chiếu (kỳ trước / cùng kỳ năm trước)."""

    kind: str
    period_id: str | None
    label: str
    value: float | None
    status: str
    reason: str | None
    delta: float | None
    delta_pct: float | None
    unit: str
    scale: float
    data_status: str | None

    def as_dict(self) -> dict[str, Any]:
        return {
            "kind": self.kind,
            "periodId": self.period_id,
            "label": self.label,
            "value": self.value,
            "status": self.status,
            "reason": self.reason,
            "delta": self.delta,
            "deltaPct": self.delta_pct,
            "unit": self.unit,
            "scale": self.scale,
            "dataStatus": self.data_status,
        }


@dataclass(frozen=True)
class MetricInputRow:
    """Một dòng số liệu đầu vào của chỉ tiêu tại kỳ đang xem."""

    code: str
    label: str
    role: str
    unit: str
    value: float | None
    status: str
    reason: str | None
    source_tag: str | None = None
    accession: str | None = None
    derived: bool = False
    derived_rule: str | None = None
    source_name: str | None = None
    filing_url: str | None = None

    def as_dict(self) -> dict[str, Any]:
        return {
            "code": self.code,
            "label": self.label,
            "role": self.role,
            "unit": self.unit,
            "value": self.value,
            "status": self.status,
            "reason": self.reason,
            "sourceTag": self.source_tag,
            "accession": self.accession,
            "derived": self.derived,
            "derivedRule": self.derived_rule,
            "sourceName": self.source_name,
            "filingUrl": self.filing_url,
        }


@dataclass(frozen=True)
class MetricStepRow:
    """Một bước phép tính — kèm giá trị **do Domain tính sẵn**."""

    index: int
    expression: str
    result_field: str
    note: str
    value: float | None
    status: str
    unit: str
    scale: float
    reason: str | None = None

    def as_dict(self) -> dict[str, Any]:
        return {
            "index": self.index,
            "expression": self.expression,
            "resultField": self.result_field,
            "note": self.note,
            "value": self.value,
            "status": self.status,
            "unit": self.unit,
            "scale": self.scale,
            "reason": self.reason,
        }


@dataclass(frozen=True)
class MatrixRow:
    """Một dòng của ma trận (chỉ tiêu dẫn xuất hoặc dòng số liệu nguồn)."""

    code: str
    label: str
    kind: str
    unit: str
    scale: float
    field: str

    def as_dict(self) -> dict[str, Any]:
        return {
            "code": self.code,
            "label": self.label,
            "kind": self.kind,
            "unit": self.unit,
            "scale": self.scale,
            "field": self.field,
        }


@dataclass(frozen=True)
class MatrixCell:
    """Một ô ma trận (dòng × kỳ)."""

    row_code: str
    column_id: str
    value: float | None
    status: str
    reason: str | None
    data_status: str
    unit: str
    scale: float
    source_id: str | None
    warning: str | None = None

    def as_dict(self) -> dict[str, Any]:
        return {
            "rowCode": self.row_code,
            "columnId": self.column_id,
            "value": self.value,
            "status": self.status,
            "reason": self.reason,
            "dataStatus": self.data_status,
            "unit": self.unit,
            "scale": self.scale,
            "sourceId": self.source_id,
            "warning": self.warning,
        }


@dataclass(frozen=True)
class MetricMatrix:
    """Ma trận chỉ tiêu × kỳ (tab *Ma trận* của workspace)."""

    columns: tuple[str, ...] = ()
    rows: tuple[MatrixRow, ...] = ()
    cells: tuple[MatrixCell, ...] = ()

    def as_dict(self) -> dict[str, Any]:
        return {
            "columns": list(self.columns),
            "rows": [r.as_dict() for r in self.rows],
            "cells": [c.as_dict() for c in self.cells],
        }


@dataclass(frozen=True)
class ConsistencyCheck:
    """Một phép kiểm chứng: tái lập công thức từ giá trị trung gian."""

    check_id: str
    label: str
    status: str
    expected: float | None
    actual: float | None
    tolerance_pct: float
    note: str

    def as_dict(self) -> dict[str, Any]:
        return {
            "checkId": self.check_id,
            "label": self.label,
            "status": self.status,
            "expected": self.expected,
            "actual": self.actual,
            "tolerancePct": self.tolerance_pct,
            "note": self.note,
        }


@dataclass(frozen=True)
class MetricDependencies:
    """Quan hệ phụ thuộc của chỉ tiêu trong registry."""

    depends_on: tuple[str, ...] = ()
    dependents: tuple[str, ...] = ()

    def as_dict(self) -> dict[str, Any]:
        return {
            "dependsOn": list(self.depends_on),
            "dependents": list(self.dependents),
        }


@dataclass(frozen=True)
class MetricDetail:
    """Hợp đồng đầy đủ của màn *Chi tiết chỉ tiêu*."""

    identity: MetricIdentity
    period_id: str
    value: MetricValue
    data_status: str
    provenance_status: str
    cert_status: str
    source: Mapping[str, Any] = field(default_factory=dict)
    history: tuple[MetricPoint, ...] = ()
    comparisons: tuple[MetricComparison, ...] = ()
    inputs: tuple[MetricInputRow, ...] = ()
    steps: tuple[MetricStepRow, ...] = ()
    source_facts: tuple[Mapping[str, Any], ...] = ()
    matrix: MetricMatrix = MetricMatrix()
    dependencies: MetricDependencies = MetricDependencies()
    consistency: tuple[ConsistencyCheck, ...] = ()
    model: Mapping[str, Any] = field(default_factory=dict)
    warnings: tuple[str, ...] = ()

    def as_dict(self) -> dict[str, Any]:
        return {
            "metric": self.identity.as_dict(),
            "periodId": self.period_id,
            "value": self.value.as_dict(),
            "displayValue": (
                None if self.value.value is None else self.value.value * self.value.scale
            ),
            "dataStatus": self.data_status,
            "provenanceStatus": self.provenance_status,
            "certStatus": self.cert_status,
            "source": dict(self.source),
            "history": [p.as_dict() for p in self.history],
            "comparisons": [c.as_dict() for c in self.comparisons],
            "inputs": [i.as_dict() for i in self.inputs],
            "steps": [s.as_dict() for s in self.steps],
            "sourceFacts": [dict(f) for f in self.source_facts],
            "matrix": self.matrix.as_dict(),
            "dependencies": self.dependencies.as_dict(),
            "consistency": [c.as_dict() for c in self.consistency],
            "model": dict(self.model),
            "warnings": list(self.warnings),
        }


# ══════════════════════════════════════════════════════════════════════
# Builders (pure)
# ══════════════════════════════════════════════════════════════════════


def identity_of(definition: MetricDefinition) -> MetricIdentity:
    return MetricIdentity(
        code=definition.code,
        label=definition.label,
        pack=definition.pack,
        field=definition.field,
        unit=definition.unit,
        scale=definition.scale,
        display_unit=definition.display_unit,
        model_id=definition.model_id,
        description=definition.description,
    )


def build_history(points: Sequence[MetricPoint]) -> tuple[MetricPoint, ...]:
    """Sắp xếp chuỗi kỳ theo **trục thời gian** (không theo so sánh chuỗi thuần)."""
    return tuple(sorted(points, key=lambda p: (period_sort_key(p.period_id), p.period_id)))


def build_comparisons(
    current: MetricPoint,
    points_by_period: Mapping[str, MetricPoint],
) -> tuple[MetricComparison, ...]:
    """Dựng 2 phép so sánh: kỳ trước liền kề + cùng kỳ năm trước.

    - Chỉ so sánh được khi **cùng grain** (BR-TSX-044) — nếu không, trả phép so sánh với
      `reason = NOT_COMPARABLE` thay vì bỏ trống im lặng.
    - `deltaPct` = `None` khi mẫu số bằng 0 hoặc thiếu dữ liệu (BR-TSX-006).
    """
    out: list[MetricComparison] = []
    for kind, target_id, label in (
        (COMPARISON_PREVIOUS, previous_period(current.period_id), "Kỳ trước liền kề"),
        (COMPARISON_YOY, yoy_period(current.period_id), "Cùng kỳ năm trước"),
    ):
        if not target_id or not same_grain(current.period_id, target_id):
            out.append(
                MetricComparison(
                    kind=kind,
                    period_id=target_id,
                    label=label,
                    value=None,
                    status="NOT_COMPARABLE",
                    reason="NOT_COMPARABLE",
                    delta=None,
                    delta_pct=None,
                    unit=current.unit,
                    scale=current.scale,
                    data_status=None,
                )
            )
            continue
        ref = points_by_period.get(target_id)
        if ref is None:
            out.append(
                MetricComparison(
                    kind=kind,
                    period_id=target_id,
                    label=label,
                    value=None,
                    status="MISSING_INPUT",
                    reason="MISSING_INPUT",
                    delta=None,
                    delta_pct=None,
                    unit=current.unit,
                    scale=current.scale,
                    data_status=None,
                )
            )
            continue
        ref_value = ref.value
        cur_value = current.value
        delta = (
            cur_value - ref_value
            if cur_value is not None and ref_value is not None
            else None
        )
        out.append(
            MetricComparison(
                kind=kind,
                period_id=target_id,
                label=label,
                value=ref_value,
                status=ref.status,
                reason=ref.reason,
                delta=delta,
                delta_pct=delta_pct(cur_value, ref_value),
                unit=current.unit,
                scale=current.scale,
                data_status=ref.data_status,
            )
        )
    return tuple(out)


def build_inputs(
    definition: MetricDefinition,
    statements: Mapping[str, float],
    facts_by_code: Mapping[str, Any],
) -> tuple[MetricInputRow, ...]:
    """Dựng bảng dòng đầu vào — giá trị + trạng thái + **dòng nguồn** tương ứng.

    `facts_by_code` là map `internal_code → SourceFact | None` (raw fact của kỳ).
    Dòng không có số liệu → `status = MISSING_INPUT`, **không** điền 0.
    """
    out: list[MetricInputRow] = []
    for spec in definition.inputs:
        value = statements.get(spec.code)
        fact = facts_by_code.get(spec.code)
        has_value = value is not None
        out.append(
            MetricInputRow(
                code=spec.code,
                label=spec.label,
                role=spec.role,
                unit=spec.unit,
                value=value,
                status="OK" if has_value else "MISSING_INPUT",
                reason=None if has_value else "MISSING_INPUT",
                source_tag=getattr(fact, "tag", None),
                accession=getattr(fact, "accession", None),
                derived=bool(getattr(fact, "derived", False)),
                derived_rule=getattr(fact, "derived_rule", None),
                source_name=getattr(fact, "source_name", None),
                filing_url=getattr(fact, "filing_url", None),
            )
        )
    return tuple(out)


def build_steps(
    definition: MetricDefinition,
    pack_values: Mapping[str, MetricValue],
) -> tuple[MetricStepRow, ...]:
    """Dựng các bước phép tính kèm giá trị **đã tính sẵn** từ calculator.

    `pack_values` = map `khoá phẳng của pack → MetricValue` (vd `roe`, `profitMargin`).
    Bước không có giá trị trung gian → `status = MISSING_INPUT` (không hiển thị 0).
    """
    out: list[MetricStepRow] = []
    for index, step in enumerate(definition.steps, start=1):
        mv = pack_values.get(step.result_field)
        if mv is None:
            out.append(
                MetricStepRow(
                    index=index,
                    expression=step.expression,
                    result_field=step.result_field,
                    note=step.note,
                    value=None,
                    status="MISSING_INPUT",
                    unit=definition.unit,
                    scale=definition.scale,
                    reason="MISSING_INPUT",
                )
            )
            continue
        out.append(
            MetricStepRow(
                index=index,
                expression=step.expression,
                result_field=step.result_field,
                note=step.note,
                value=mv.value,
                status=mv.status.value,
                unit=mv.unit.value,
                scale=mv.scale,
                reason=mv.reason,
            )
        )
    return tuple(out)


def build_matrix(
    definition: MetricDefinition,
    columns: Sequence[str],
    cell_lookup: Mapping[tuple[str, str], MatrixCell],
) -> MetricMatrix:
    """Ma trận dẫn xuất: các chỉ tiêu phụ thuộc + các dòng số liệu nguồn.

    - Dòng **dẫn xuất** = chỉ tiêu đang xem + các chỉ tiêu nó tiêu thụ (`depends_on`).
    - Dòng **nguồn** = các internal code trong `MetricDefinition.inputs`.
    - `cell_lookup` khóa `(rowCode, columnId)`; ô thiếu → `status = MISSING_INPUT`.
    """
    rows: list[MatrixRow] = []
    derived_codes = (definition.code,) + tuple(definition.depends_on)
    for code in derived_codes:
        dep = METRIC_DEFINITIONS.get(code)
        if dep is None:
            continue
        rows.append(
            MatrixRow(
                code=dep.code,
                label=dep.label,
                kind=MATRIX_ROW_KIND_METRIC,
                unit=dep.unit,
                scale=dep.scale,
                field=dep.field,
            )
        )
    for spec in definition.inputs:
        rows.append(
            MatrixRow(
                code=spec.code,
                label=spec.label,
                kind=MATRIX_ROW_KIND_SOURCE,
                unit=spec.unit,
                scale=1.0,
                field=spec.code,
            )
        )
    cells: list[MatrixCell] = []
    for column in columns:
        for row in rows:
            cell = cell_lookup.get((row.code, column))
            if cell is None:
                cell = MatrixCell(
                    row_code=row.code,
                    column_id=column,
                    value=None,
                    status="MISSING_INPUT",
                    reason="MISSING_INPUT",
                    data_status="empty",
                    unit=row.unit,
                    scale=row.scale,
                    source_id=None,
                )
            cells.append(cell)
    return MetricMatrix(columns=tuple(columns), rows=tuple(rows), cells=tuple(cells))


def build_dependencies(definition: MetricDefinition) -> MetricDependencies:
    return MetricDependencies(
        depends_on=tuple(definition.depends_on),
        dependents=tuple(dependent_codes(definition.code)),
    )


# ══════════════════════════════════════════════════════════════════════
# Kiểm chứng phép tính (tái lập từ giá trị trung gian)
# ══════════════════════════════════════════════════════════════════════


def _close(expected: float, actual: float, rel_tol: float = CONSISTENCY_REL_TOL) -> bool:
    scale = max(abs(expected), abs(actual), 1.0)
    return abs(expected - actual) <= rel_tol * scale


def _check(
    check_id: str,
    label: str,
    expected: float | None,
    actual: float | None,
    note: str,
    rel_tol: float = CONSISTENCY_REL_TOL,
) -> ConsistencyCheck:
    if expected is None or actual is None:
        return ConsistencyCheck(
            check_id=check_id,
            label=label,
            status=CONSISTENCY_SKIPPED,
            expected=expected,
            actual=actual,
            tolerance_pct=rel_tol * 100.0,
            note=note,
        )
    status = CONSISTENCY_PASS if _close(expected, actual, rel_tol) else CONSISTENCY_FAIL
    return ConsistencyCheck(
        check_id=check_id,
        label=label,
        status=status,
        expected=expected,
        actual=actual,
        tolerance_pct=rel_tol * 100.0,
        note=note,
    )


def build_consistency(
    pack: str,
    pack_values: Mapping[str, MetricValue],
    *,
    altman_constant: float = 3.25,
    altman_coefficients: Sequence[float] = (6.56, 3.26, 6.72, 1.05),
) -> tuple[ConsistencyCheck, ...]:
    """Tái lập phép tính từ các giá trị trung gian để **chứng minh** con số hiển thị nhất quán.

    - DuPont: `profitMargin × assetTurnover × equityMultiplier = roe`.
    - ROIC: `NOPAT / IC × 100 = roicPct`.
    - Spread: `roicPct − waccPct = spreadPct`.
    - EVA: `NOPAT − WACC×IC = eva` (WACC trong pack là **phần trăm**).
    - Altman: `c + Σ kᵢ·xᵢ = z`.

    Thiếu giá trị trung gian → `SKIPPED` (không coi là đạt, không coi là sai).
    """
    def _v(key: str) -> float | None:
        mv = pack_values.get(key)
        return mv.value if mv is not None else None

    out: list[ConsistencyCheck] = []
    if pack == "dupont":
        pm = _v("profitMargin")
        at = _v("assetTurnover")
        em = _v("equityMultiplier")
        roe = _v("roe")
        expected = pm * at * em if None not in (pm, at, em) else None
        out.append(
            _check(
                "dupont-product",
                "Biên LN ròng × Vòng quay × Đòn bẩy = ROE",
                expected,
                roe,
                "Tái lập DuPont 3 bước từ các giá trị trung gian của cùng kỳ.",
            )
        )
    elif pack == "roic":
        nopat = _v("nopat")
        ic = _v("investedCapital")
        roic = _v("roicPct")
        wacc = _v("waccPct")
        spread = _v("spreadPct")
        eva = _v("eva")
        out.append(
            _check(
                "roic-ratio",
                "NOPAT / IC × 100 = ROIC",
                (nopat / ic * 100.0) if nopat is not None and ic else None,
                roic,
                "Tái lập ROIC theo Damodaran (IC = vốn chủ + nợ có trả lãi − tiền).",
            )
        )
        out.append(
            _check(
                "spread-bridge",
                "ROIC − WACC = Spread",
                (roic - wacc) if roic is not None and wacc is not None else None,
                spread,
                "Spread là chênh lệch ROIC so với chi phí vốn.",
            )
        )
        out.append(
            _check(
                "eva-bridge",
                "NOPAT − WACC × IC = EVA",
                (nopat - (wacc / 100.0) * ic)
                if nopat is not None and wacc is not None and ic is not None
                else None,
                eva,
                "EVA là giá trị kinh tế tạo ra sau khi trừ chi phí vốn.",
            )
        )
    elif pack == "zscore":
        xs = [_v(f"x{i}") for i in range(1, 5)]
        z = _v("z")
        expected = None
        if all(x is not None for x in xs):
            expected = altman_constant + sum(
                k * x for k, x in zip(altman_coefficients, xs)
            )
        out.append(
            _check(
                "altman-z",
                "3.25 + 6.56·X1 + 3.26·X2 + 6.72·X3 + 1.05·X4 = Z″",
                expected,
                z,
                "Tái lập Altman Z″ (1995) — biến thể dùng vốn chủ sổ sách.",
            )
        )
    return tuple(out)


def make_consistency_check(
    check_id: str,
    label: str,
    expected: float | None,
    actual: float | None,
    note: str,
    rel_tol: float = CONSISTENCY_REL_TOL,
) -> ConsistencyCheck:
    """Dựng 1 phép kiểm chứng (dùng cho kiểm tra tái tính từ raw fact)."""
    return _check(check_id, label, expected, actual, note, rel_tol)


__all__ = [
    "COMPARISON_PREVIOUS",
    "COMPARISON_YOY",
    "MATRIX_ROW_KIND_METRIC",
    "MATRIX_ROW_KIND_SOURCE",
    "CONSISTENCY_PASS",
    "CONSISTENCY_FAIL",
    "CONSISTENCY_SKIPPED",
    "CONSISTENCY_REL_TOL",
    "MetricIdentity",
    "MetricPoint",
    "MetricComparison",
    "MetricInputRow",
    "MetricStepRow",
    "MatrixRow",
    "MatrixCell",
    "MetricMatrix",
    "ConsistencyCheck",
    "MetricDependencies",
    "MetricDetail",
    "identity_of",
    "build_history",
    "build_comparisons",
    "build_inputs",
    "build_steps",
    "build_matrix",
    "build_dependencies",
    "build_consistency",
    "make_consistency_check",
    "period_grain",
]
