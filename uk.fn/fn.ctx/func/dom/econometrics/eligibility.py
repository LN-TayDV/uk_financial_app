"""Eligibility gate — Section 3/4 of the approved Architecture Spec.

Multi-dimensional check (Architecture Contract point 4): a model is only runnable once ALL
7 dimensions pass. registry_status is read from the Model Registry, never hard-coded by a caller.
Every rejection carries the specific dimension name and a Vietnamese reason — never a generic
"not eligible".
"""
from __future__ import annotations

from dataclasses import dataclass, field
from enum import Enum

from func.dom.econometrics.model_registry import ModelSpec, RegistryStatus


class Severity(str, Enum):
    PASS = "PASS"
    SOFT_WARN = "SOFT_WARN"
    HARD_BLOCK = "HARD_BLOCK"


@dataclass(frozen=True, slots=True)
class SeriesMeta:
    """Describes one candidate time-series data source, supplied by the caller (func/002/a)."""

    name: str
    n: int
    frequency: str = "quarterly"  # "quarterly" | "monthly" | "weekly" | "daily" | "annual" | "unknown"
    is_return_series: bool = False
    has_gaps: bool = False
    quality_flag: str = "uncertified"  # "certified" | "uncertified" | "stale"


@dataclass(frozen=True, slots=True)
class DimensionResult:
    dimension: str
    severity: Severity
    reason_vi: str


@dataclass(frozen=True, slots=True)
class EligibilityResult:
    eligible: bool
    registry_status: RegistryStatus
    dimensions: tuple[DimensionResult, ...] = field(default_factory=tuple)

    @property
    def hard_blocked(self) -> bool:
        return any(d.severity is Severity.HARD_BLOCK for d in self.dimensions)

    @property
    def has_warnings(self) -> bool:
        return any(d.severity is Severity.SOFT_WARN for d in self.dimensions)


_HIGH_FREQ = {"daily", "weekly"}
_LOW_FREQ_ORDER = {"annual": 0, "quarterly": 1, "monthly": 2, "weekly": 3, "daily": 4, "unknown": -1}


def _dimFrequency(model: ModelSpec, series: list[SeriesMeta]) -> DimensionResult:
    req = model.required_data.frequency
    if "required" in req and ("daily" in req or "weekly" in req):
        if not all(s.frequency in _HIGH_FREQ for s in series):
            return DimensionResult(
                "frequency",
                Severity.HARD_BLOCK,
                f'Mô hình yêu cầu tần suất ngày/tuần ("{req}") nhưng chuỗi được chọn có tần suất '
                f"{', '.join(sorted({s.frequency for s in series}))} — đây là sai lệch tần suất, "
                "không phải vấn đề số lượng quan sát.",
            )
    return DimensionResult("frequency", Severity.PASS, "Tần suất phù hợp yêu cầu.")


def _dimSampleSize(model: ModelSpec, series: list[SeriesMeta]) -> DimensionResult:
    n = min((s.n for s in series), default=0)
    floor = model.minimum_observations.hard_floor
    recommended = model.minimum_observations.recommended
    if n < floor:
        return DimensionResult(
            "sample_size",
            Severity.HARD_BLOCK,
            f"Số quan sát ({n}) thấp hơn ngưỡng tối thiểu bắt buộc ({floor}).",
        )
    if n < recommended:
        return DimensionResult(
            "sample_size",
            Severity.SOFT_WARN,
            f"Số quan sát ({n}) thấp hơn mức khuyến nghị ({recommended}) — kết quả có độ tin cậy thấp, "
            "sẽ hiển thị banner cảnh báo cố định.",
        )
    return DimensionResult("sample_size", Severity.PASS, f"Số quan sát ({n}) đạt mức khuyến nghị.")


def _dimVariableShape(model: ModelSpec, series: list[SeriesMeta]) -> DimensionResult:
    shape = model.required_data.variable_shape
    if shape == "return" and not all(s.is_return_series for s in series):
        return DimensionResult(
            "variable_shape",
            Severity.HARD_BLOCK,
            'Mô hình yêu cầu chuỗi lợi suất (return series) nhưng ít nhất một chuỗi được chọn '
            "không được đánh dấu là chuỗi lợi suất.",
        )
    return DimensionResult("variable_shape", Severity.PASS, "Loại chuỗi phù hợp.")


def _dimMissingness(model: ModelSpec, series: list[SeriesMeta]) -> DimensionResult:
    gapped = [s.name for s in series if s.has_gaps]
    if gapped:
        strict = model.model_family.value in ("TIME_SERIES", "VOLATILITY", "MULTIVARIATE")
        sev = Severity.HARD_BLOCK if strict else Severity.SOFT_WARN
        return DimensionResult(
            "missingness",
            sev,
            f"Chuỗi có khoảng trống dữ liệu: {', '.join(gapped)}."
            + (" Nhóm mô hình này không chấp nhận khoảng trống ẩn." if strict else ""),
        )
    return DimensionResult("missingness", Severity.PASS, "Không phát hiện khoảng trống.")


def _dimStationarity(model: ModelSpec) -> DimensionResult:
    if "ADF" in " ".join(model.pre_tests) or "KPSS" in " ".join(model.pre_tests):
        return DimensionResult(
            "stationarity_precondition",
            Severity.SOFT_WARN,
            "Yêu cầu tính dừng chỉ xác nhận được sau khi chạy Universal Data Profiling trên chuỗi đã chọn "
            "— tạm thời đánh dấu là điều kiện chờ xác nhận (provisional), không chặn ở bước lựa chọn model.",
        )
    return DimensionResult("stationarity_precondition", Severity.PASS, "Không yêu cầu tiền kiểm tính dừng.")


def _dimDataQuality(series: list[SeriesMeta]) -> DimensionResult:
    stale = [s.name for s in series if s.quality_flag == "stale"]
    uncertified = [s.name for s in series if s.quality_flag == "uncertified"]
    if stale:
        return DimensionResult(
            "data_quality",
            Severity.SOFT_WARN,
            f"Chuỗi có dữ liệu cũ (stale) theo cờ quản trị dữ liệu hiện có: {', '.join(stale)}.",
        )
    if uncertified:
        return DimensionResult(
            "data_quality",
            Severity.SOFT_WARN,
            f"Chuỗi chưa được chứng thực (uncertified — nhập tay ở Phase A): {', '.join(uncertified)}.",
        )
    return DimensionResult("data_quality", Severity.PASS, "Dữ liệu đã chứng thực.")


def _dimTransformation(series: list[SeriesMeta], log_requested: bool, raw_values: list[list[float]]) -> DimensionResult:
    if log_requested:
        for name, values in zip((s.name for s in series), raw_values):
            if any(v <= 0 for v in values):
                return DimensionResult(
                    "transformation_validity",
                    Severity.HARD_BLOCK,
                    f'Chuỗi "{name}" chứa giá trị <= 0 — không thể áp dụng biến đổi log.',
                )
    return DimensionResult("transformation_validity", Severity.PASS, "Không yêu cầu biến đổi hoặc biến đổi hợp lệ.")


def checkEligibility(
    model: ModelSpec,
    series: list[SeriesMeta],
    *,
    log_requested: bool = False,
    raw_values: list[list[float]] | None = None,
) -> EligibilityResult:
    if model.registry_status is RegistryStatus.REGISTRY_ONLY:
        return EligibilityResult(
            eligible=False,
            registry_status=model.registry_status,
            dimensions=(
                DimensionResult(
                    "registry_status",
                    Severity.HARD_BLOCK,
                    model.ineligibility_reason_vi or "Model đang ở trạng thái REGISTRY_ONLY.",
                ),
            ),
        )

    dims = [
        _dimFrequency(model, series),
        _dimSampleSize(model, series),
        _dimVariableShape(model, series),
        _dimMissingness(model, series),
        _dimStationarity(model),
        _dimDataQuality(series),
        _dimTransformation(series, log_requested, raw_values or []),
    ]
    hard_blocked = any(d.severity is Severity.HARD_BLOCK for d in dims)
    return EligibilityResult(eligible=not hard_blocked, registry_status=model.registry_status, dimensions=tuple(dims))
