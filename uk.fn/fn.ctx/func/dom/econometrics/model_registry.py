"""Model Registry — Section 3 of FINANCIAL_ECONOMETRICS_ARCHITECTURE_SPEC.md.

SSOT for the 23 econometric models (FE-M-001..023). This is metadata/specification only —
"Model = Registry (spec) + Engine (shared numeric procedure)" per the Architecture Contract
point 1. `estimation_engine_id` names which Engine a model resolves to; Engines live in
func.dom.econometrics.engines and are shared across multiple registry entries.

registry_status is the literal, queryable state machine required by the Architecture Contract
point 3 — the UI must read this field (via the /registry endpoint), never hard-code availability.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from enum import Enum


class RegistryStatus(str, Enum):
    ENABLED = "ENABLED"
    CONDITIONALLY_ENABLED = "CONDITIONALLY_ENABLED"
    REGISTRY_ONLY = "REGISTRY_ONLY"


class ModelFamily(str, Enum):
    REGRESSION = "REGRESSION"
    TIME_SERIES = "TIME_SERIES"
    VOLATILITY = "VOLATILITY"
    MULTIVARIATE = "MULTIVARIATE"


@dataclass(frozen=True, slots=True)
class RequiredData:
    frequency: str  # human-readable requirement, e.g. "any" | "daily/weekly preferred" | "daily/weekly required"
    variable_shape: str  # "level" | "return" | "level_or_return"
    needs_multiple_series: bool
    min_series_count: int


@dataclass(frozen=True, slots=True)
class MinimumObservations:
    hard_floor: int
    recommended: int


@dataclass(frozen=True, slots=True)
class ModelSpec:
    model_id: str
    model_name_vi: str
    model_name_en: str
    model_family: ModelFamily
    purpose_vi: str
    required_data: RequiredData
    dependent_variable: str
    independent_variables: str
    minimum_observations: MinimumObservations
    assumptions_vi: str
    pre_tests: tuple[str, ...]
    estimation_method: str
    estimation_engine_id: str
    diagnostics: tuple[str, ...]
    outputs: tuple[str, ...]
    failure_conditions_vi: str
    confidence_metrics: tuple[str, ...]
    reference_chapter: str
    registry_status: RegistryStatus
    ineligibility_reason_vi: str = ""
    formula_dependencies: tuple[str, ...] = field(default_factory=tuple)


def _rd(frequency: str, shape: str, multi: bool = False, min_series: int = 1) -> RequiredData:
    return RequiredData(frequency, shape, multi, min_series)


def _mo(hard_floor: int, recommended: int) -> MinimumObservations:
    return MinimumObservations(hard_floor, recommended)


MODEL_REGISTRY: dict[str, ModelSpec] = {
    "FE-M-001": ModelSpec(
        model_id="FE-M-001",
        model_name_vi="Hồi quy tuyến tính (OLS)",
        model_name_en="Linear (OLS) Regression",
        model_family=ModelFamily.REGRESSION,
        purpose_vi="Ước lượng quan hệ tuyến tính giữa một biến phụ thuộc và một hoặc nhiều biến độc lập từ mẫu dữ liệu.",
        required_data=_rd("any (đã có: quý)", "level_or_return", multi=True, min_series=2),
        dependent_variable="do người dùng chọn",
        independent_variables="do người dùng chọn (1-2 chuỗi, giới hạn bởi cashFlows2/cashFlows3)",
        minimum_observations=_mo(hard_floor=6, recommended=20),
        assumptions_vi="Tuyến tính theo tham số; không đa cộng tuyến hoàn hảo; E[u|X]=0; sai số không tương quan với X.",
        pre_tests=("ADF (spurious-regression warn-only)",),
        estimation_method="OLS closed-form (X'X)^-1 X'Y",
        estimation_engine_id="ols_multivariate_v1",
        diagnostics=("t-test", "F-test", "R2", "adjR2", "durbin_watson", "jarque_bera", "aic", "bic"),
        outputs=("coefficients", "standard_errors", "t_stats", "p_values", "r_squared", "adj_r_squared",
                 "fitted_vs_actual"),
        failure_conditions_vi="n dưới hard_floor -> BLOCK; ma trận thiết kế suy biến -> BLOCK; cả 2 chuỗi I(1) và không đồng liên kết -> WARN (spurious regression).",
        confidence_metrics=("adj_r_squared", "f_stat_pvalue", "aic", "bic"),
        reference_chapter="Chapter 2",
        registry_status=RegistryStatus.ENABLED,
        formula_dependencies=("511", "512", "513", "514", "515", "516", "517", "518", "519"),
    ),
    "FE-M-002": ModelSpec(
        model_id="FE-M-002",
        model_name_vi="Bình phương tối thiểu phi tuyến (NLS)",
        model_name_en="Nonlinear Least Squares (NLS)",
        model_family=ModelFamily.REGRESSION,
        purpose_vi="Ước lượng dạng hàm phi tuyến cố định (power / exponential / logarithmic) giữa 2 chuỗi dữ liệu.",
        required_data=_rd("any (đã có: quý)", "level_or_return", multi=True, min_series=2),
        dependent_variable="do người dùng chọn",
        independent_variables="do người dùng chọn (1 chuỗi; dạng hàm cố định, không nhận biểu thức tự do vì lý do an toàn)",
        minimum_observations=_mo(hard_floor=6, recommended=15),
        assumptions_vi="Dạng hàm phi tuyến được chọn (power/exponential/log) phản ánh đúng quan hệ thực; sai số hội tụ khi tối ưu.",
        pre_tests=(),
        estimation_method="Nonlinear least squares (scipy.optimize.curve_fit) trên 1 trong 3 dạng hàm cố định",
        estimation_engine_id="nls_fixed_form_v1",
        diagnostics=("r_squared", "durbin_watson"),
        outputs=("fitted_parameters", "r_squared", "fitted_vs_actual"),
        failure_conditions_vi="n dưới hard_floor -> BLOCK; tối ưu không hội tụ -> BLOCK (numerical non-convergence).",
        confidence_metrics=("r_squared",),
        reference_chapter="Chapter 2",
        registry_status=RegistryStatus.ENABLED,
        formula_dependencies=("511", "515"),
    ),
    "FE-M-003": ModelSpec(
        model_id="FE-M-003", model_name_vi="Mô hình 3 nhân tố Fama-French", model_name_en="Fama-French 3-Factor Model",
        model_family=ModelFamily.REGRESSION,
        purpose_vi="Giải thích lợi suất vượt trội cổ phiếu qua 3 nhân tố thị trường/quy mô/giá trị.",
        required_data=_rd("daily/monthly (yêu cầu chuỗi nhân tố MKT/SMB/HML)", "return", multi=True, min_series=4),
        dependent_variable="lợi suất vượt trội cổ phiếu", independent_variables="MKT, SMB, HML",
        minimum_observations=_mo(hard_floor=30, recommended=60),
        assumptions_vi="Giống OLS; nhân tố SMB/HML phải sẵn có.",
        pre_tests=(), estimation_method="OLS", estimation_engine_id="ols_multivariate_v1",
        diagnostics=("t-test", "F-test", "R2", "adjR2"), outputs=("alpha", "beta_mkt", "beta_smb", "beta_hml"),
        failure_conditions_vi="Không có nguồn dữ liệu nhân tố SMB/HML trong hệ thống hiện tại.",
        confidence_metrics=("adj_r_squared",), reference_chapter="Chapter 2",
        registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Chưa có nguồn dữ liệu chuỗi nhân tố thị trường/quy mô/giá trị (SMB/HML) trong hệ thống — cần tích hợp nguồn dữ liệu mới trước khi bật.",
    ),
    "FE-M-004": ModelSpec(
        model_id="FE-M-004", model_name_vi="Tự hồi quy bậc p — AR(p)", model_name_en="AR(p)",
        model_family=ModelFamily.TIME_SERIES,
        purpose_vi="Mô hình hoá phụ thuộc trễ của chính chuỗi dữ liệu.",
        required_data=_rd("any (đã có: quý)", "level_or_return"), dependent_variable="chuỗi do người dùng chọn",
        independent_variables="các trễ của chính nó",
        minimum_observations=_mo(hard_floor=10, recommended=30),
        assumptions_vi="Tính dừng (sau sai phân nếu cần); sai số nhiễu trắng.",
        pre_tests=("ADF/KPSS",), estimation_method="OLS / MLE có điều kiện", estimation_engine_id="ar_ols_v1",
        diagnostics=("acf_pacf_residuals", "aic", "bic"), outputs=("ar_coefficients", "forecast"),
        failure_conditions_vi="n dưới hard_floor -> BLOCK.",
        confidence_metrics=("aic", "bic"), reference_chapter="Chapter 3",
        registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Engine AR/MA/ARMA chưa được triển khai ở Phase A (đăng ký nhưng chưa gắn Engine thật — xem roadmap Phase D).",
    ),
    "FE-M-005": ModelSpec(
        model_id="FE-M-005", model_name_vi="Trung bình trượt bậc q — MA(q)", model_name_en="MA(q)",
        model_family=ModelFamily.TIME_SERIES, purpose_vi="Mô hình hoá phụ thuộc bộ nhớ cú sốc.",
        required_data=_rd("any", "level_or_return"), dependent_variable="chuỗi do người dùng chọn",
        independent_variables="các cú sốc trễ", minimum_observations=_mo(hard_floor=15, recommended=40),
        assumptions_vi="Tính dừng; khả nghịch (invertibility).", pre_tests=("ADF/KPSS",),
        estimation_method="MLE có điều kiện/chính xác", estimation_engine_id="arma_mle_v1",
        diagnostics=("acf_pacf_residuals", "aic", "bic"), outputs=("ma_coefficients", "forecast"),
        failure_conditions_vi="n dưới hard_floor -> BLOCK.", confidence_metrics=("aic", "bic"),
        reference_chapter="Chapter 3", registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Engine MLE cho MA/ARMA chưa triển khai ở Phase A.",
    ),
    "FE-M-006": ModelSpec(
        model_id="FE-M-006", model_name_vi="ARMA(p,q)", model_name_en="ARMA(p,q)",
        model_family=ModelFamily.TIME_SERIES, purpose_vi="Kết hợp động lực AR+MA, dự báo.",
        required_data=_rd("any", "level_or_return"), dependent_variable="chuỗi do người dùng chọn",
        independent_variables="trễ + cú sốc trễ", minimum_observations=_mo(hard_floor=20, recommended=50),
        assumptions_vi="Tính dừng; nghiệm ổn định.", pre_tests=("ADF/KPSS",),
        estimation_method="MLE có điều kiện/chính xác", estimation_engine_id="arma_mle_v1",
        diagnostics=("acf_pacf_residuals", "aic", "bic"), outputs=("arma_coefficients", "forecast"),
        failure_conditions_vi="n dưới hard_floor -> BLOCK.", confidence_metrics=("aic", "bic"),
        reference_chapter="Chapter 3", registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Engine MLE cho ARMA chưa triển khai ở Phase A; đồng thời panel quý hiện tại (8-24 quan sát) dưới ngưỡng khuyến nghị.",
    ),
    "FE-M-007": ModelSpec(
        model_id="FE-M-007", model_name_vi="Kiểm định nghiệm đơn vị ADF", model_name_en="ADF unit-root test",
        model_family=ModelFamily.TIME_SERIES, purpose_vi="Kiểm định I(1) so với I(0).",
        required_data=_rd("any", "level_or_return"), dependent_variable="n/a (kiểm định)", independent_variables="n/a",
        minimum_observations=_mo(hard_floor=8, recommended=40),
        assumptions_vi="Giá trị tới hạn tiệm cận (MacKinnon) — kém tin cậy với mẫu nhỏ.",
        pre_tests=(), estimation_method="Hồi quy phụ trợ (OLS)", estimation_engine_id="adf_test_v1",
        diagnostics=(), outputs=("adf_statistic",),
        failure_conditions_vi="n dưới hard_floor -> BLOCK; n dưới recommended -> WARN (mẫu nhỏ, diễn giải thận trọng).",
        confidence_metrics=(), reference_chapter="Chapter 4", registry_status=RegistryStatus.CONDITIONALLY_ENABLED,
        formula_dependencies=("519",),
    ),
    "FE-M-008": ModelSpec(
        model_id="FE-M-008", model_name_vi="Kiểm định Phillips-Perron", model_name_en="Phillips-Perron unit-root test",
        model_family=ModelFamily.TIME_SERIES,
        purpose_vi="Kiểm định nghiệm đơn vị vững với PSSS thay đổi/tự tương quan.",
        required_data=_rd("any", "level_or_return"), dependent_variable="n/a", independent_variables="n/a",
        minimum_observations=_mo(hard_floor=30, recommended=50),
        assumptions_vi="Hiệu chỉnh phi tham số cho phương sai dài hạn.", pre_tests=(),
        estimation_method="OLS + hiệu chỉnh phi tham số", estimation_engine_id="pp_test_v1",
        diagnostics=(), outputs=("pp_statistic",),
        failure_conditions_vi="Engine chưa triển khai ở Phase A.", confidence_metrics=(),
        reference_chapter="Chapter 4", registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Engine Phillips-Perron chưa triển khai ở Phase A (xem roadmap Phase D).",
    ),
    "FE-M-009": ModelSpec(
        model_id="FE-M-009", model_name_vi="Kiểm định KPSS", model_name_en="KPSS stationarity test",
        model_family=ModelFamily.TIME_SERIES, purpose_vi="Kiểm định trực tiếp I(0) (giả thuyết gốc ngược ADF).",
        required_data=_rd("any", "level_or_return"), dependent_variable="n/a", independent_variables="n/a",
        minimum_observations=_mo(hard_floor=30, recommended=50),
        assumptions_vi="Thống kê LM/score so với giá trị tới hạn mô phỏng.", pre_tests=(),
        estimation_method="LM/score statistic", estimation_engine_id="kpss_test_v1",
        diagnostics=(), outputs=("kpss_statistic",),
        failure_conditions_vi="Engine chưa triển khai ở Phase A.", confidence_metrics=(),
        reference_chapter="Chapter 4", registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Engine KPSS chưa triển khai ở Phase A (xem roadmap Phase D).",
    ),
    "FE-M-010": ModelSpec(
        model_id="FE-M-010", model_name_vi="ARCH(p)", model_name_en="ARCH(p)",
        model_family=ModelFamily.VOLATILITY,
        purpose_vi="Mô hình hoá phương sai biến đổi theo thời gian từ cú sốc quá khứ.",
        required_data=_rd("daily/weekly required", "return", multi=False),
        dependent_variable="phương sai có điều kiện", independent_variables="cú sốc trễ bình phương",
        minimum_observations=_mo(hard_floor=100, recommended=200),
        assumptions_vi="Chuỗi lợi suất, sai số điều kiện chuẩn/Student-t/GED.", pre_tests=("ARCH-LM",),
        estimation_method="MLE có điều kiện", estimation_engine_id="garch_mle_v1",
        diagnostics=("arch_lm_residual",), outputs=("variance_path", "forecast"),
        failure_conditions_vi="Không có nguồn dữ liệu giá tần suất cao (ngày/tuần) trong hệ thống hiện tại.",
        confidence_metrics=("log_likelihood", "aic", "bic"), reference_chapter="Chapter 5",
        registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Yêu cầu tần suất ngày/tuần (n>=100) — hệ thống hiện chỉ có chuỗi theo quý; cần tích hợp nguồn dữ liệu giá thị trường tần suất cao.",
    ),
    "FE-M-011": ModelSpec(
        model_id="FE-M-011", model_name_vi="GARCH(p,q)", model_name_en="GARCH(p,q)",
        model_family=ModelFamily.VOLATILITY, purpose_vi="Phương sai có điều kiện bền vững, tiết kiệm tham số.",
        required_data=_rd("daily/weekly required", "return", multi=False),
        dependent_variable="phương sai có điều kiện", independent_variables="cú sốc trễ + phương sai trễ",
        minimum_observations=_mo(hard_floor=100, recommended=250),
        assumptions_vi="Covariance-stationary (alpha1+beta1<1).", pre_tests=("ARCH-LM",),
        estimation_method="MLE có điều kiện (BHHH/BFGS)", estimation_engine_id="garch_mle_v1",
        diagnostics=("arch_lm_residual", "squared_residual_correlogram"), outputs=("variance_path", "forecast"),
        failure_conditions_vi="Không có nguồn dữ liệu giá tần suất cao trong hệ thống hiện tại; ARCH-LM tiền kiểm không có dữ liệu để chạy.",
        confidence_metrics=("log_likelihood", "aic", "bic"), reference_chapter="Chapter 5",
        registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Yêu cầu tần suất ngày/tuần (n>=100, khuyến nghị 250) — hệ thống hiện chỉ có chuỗi theo quý (8-24 quan sát). Đây là hạn chế dữ liệu, không phải hạn chế kiến trúc.",
    ),
    "FE-M-012": ModelSpec(
        model_id="FE-M-012", model_name_vi="EGARCH", model_name_en="EGARCH",
        model_family=ModelFamily.VOLATILITY,
        purpose_vi="Nắm bắt hiệu ứng đòn bẩy (tin xấu tăng biến động nhiều hơn tin tốt).",
        required_data=_rd("daily/weekly required", "return"), dependent_variable="log phương sai có điều kiện",
        independent_variables="cú sốc + số hạng bất đối xứng",
        minimum_observations=_mo(hard_floor=100, recommended=250),
        assumptions_vi="Giống GARCH.", pre_tests=("ARCH-LM",), estimation_method="MLE có điều kiện",
        estimation_engine_id="garch_mle_v1", diagnostics=("arch_lm_residual",), outputs=("variance_path", "forecast"),
        failure_conditions_vi="Cùng lý do FE-M-011.", confidence_metrics=("log_likelihood", "aic", "bic"),
        reference_chapter="Chapter 5", registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Cùng hạn chế dữ liệu như FE-M-011 (GARCH).",
    ),
    "FE-M-013": ModelSpec(
        model_id="FE-M-013", model_name_vi="TGARCH (= GJR-GARCH)", model_name_en="TGARCH / GJR-GARCH",
        model_family=ModelFamily.VOLATILITY, purpose_vi="Hiệu ứng đòn bẩy dạng ngưỡng.",
        required_data=_rd("daily/weekly required", "return"), dependent_variable="phương sai có điều kiện",
        independent_variables="cú sốc + chỉ báo dấu", minimum_observations=_mo(hard_floor=100, recommended=250),
        assumptions_vi="Giống GARCH.", pre_tests=("ARCH-LM",), estimation_method="MLE có điều kiện",
        estimation_engine_id="garch_mle_v1", diagnostics=("arch_lm_residual",), outputs=("variance_path", "forecast"),
        failure_conditions_vi="Cùng lý do FE-M-011. Lưu ý: GJR-GARCH là cùng một đặc tả với TGARCH trong đa số tài liệu — không phải model riêng, cùng dùng estimation_engine_id.",
        confidence_metrics=("log_likelihood", "aic", "bic"), reference_chapter="Chapter 5",
        registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Cùng hạn chế dữ liệu như FE-M-011 (GARCH).",
    ),
    "FE-M-014": ModelSpec(
        model_id="FE-M-014", model_name_vi="PGARCH", model_name_en="PGARCH",
        model_family=ModelFamily.VOLATILITY, purpose_vi="Tổng quát hoá GARCH/TGARCH qua phép biến đổi lũy thừa.",
        required_data=_rd("daily/weekly required", "return"), dependent_variable="phương sai có điều kiện (lũy thừa)",
        independent_variables="cú sốc + phương sai trễ (dạng lũy thừa)",
        minimum_observations=_mo(hard_floor=100, recommended=250),
        assumptions_vi="Giống GARCH.", pre_tests=("ARCH-LM",), estimation_method="MLE có điều kiện",
        estimation_engine_id="garch_mle_v1", diagnostics=("arch_lm_residual",), outputs=("variance_path", "forecast"),
        failure_conditions_vi="Cùng lý do FE-M-011.", confidence_metrics=("log_likelihood", "aic", "bic"),
        reference_chapter="Chapter 5", registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Cùng hạn chế dữ liệu như FE-M-011 (GARCH).",
    ),
    "FE-M-015": ModelSpec(
        model_id="FE-M-015", model_name_vi="GARCH hai thành phần", model_name_en="Two-Component GARCH",
        model_family=ModelFamily.VOLATILITY, purpose_vi="Tách biến động dài hạn và tạm thời.",
        required_data=_rd("daily/weekly required", "return"),
        dependent_variable="phương sai có điều kiện (2 thành phần)",
        independent_variables="cú sốc + phương sai trễ", minimum_observations=_mo(hard_floor=150, recommended=300),
        assumptions_vi="Giống GARCH, cần mẫu dài hơn để tách 2 thành phần.", pre_tests=("ARCH-LM",),
        estimation_method="MLE có điều kiện", estimation_engine_id="garch_mle_v1",
        diagnostics=("arch_lm_residual",), outputs=("variance_path_long_run", "variance_path_transitory"),
        failure_conditions_vi="Cùng lý do FE-M-011, ngưỡng dữ liệu cao hơn.",
        confidence_metrics=("log_likelihood", "aic", "bic"),
        reference_chapter="Chapter 5", registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Cùng hạn chế dữ liệu như FE-M-011, yêu cầu mẫu còn lớn hơn.",
    ),
    "FE-M-016": ModelSpec(
        model_id="FE-M-016", model_name_vi="GARCH-in-Mean", model_name_en="GARCH-M",
        model_family=ModelFamily.VOLATILITY, purpose_vi="Phần bù rủi ro đi vào phương trình trung bình.",
        required_data=_rd("daily/weekly required", "return"), dependent_variable="lợi suất trung bình có điều kiện",
        independent_variables="phương sai có điều kiện", minimum_observations=_mo(hard_floor=100, recommended=250),
        assumptions_vi="Giống GARCH.", pre_tests=("ARCH-LM",), estimation_method="MLE có điều kiện đồng thời",
        estimation_engine_id="garch_mle_v1", diagnostics=("arch_lm_residual",),
        outputs=("mean_coefficients", "variance_path"),
        failure_conditions_vi="Cùng lý do FE-M-011.", confidence_metrics=("log_likelihood", "aic", "bic"),
        reference_chapter="Chapter 5", registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Cùng hạn chế dữ liệu như FE-M-011 (GARCH).",
    ),
    "FE-M-017": ModelSpec(
        model_id="FE-M-017", model_name_vi="Tự hồi quy vector — VAR(p)", model_name_en="Vector Autoregression (VAR)",
        model_family=ModelFamily.MULTIVARIATE, purpose_vi="Động lực/dự báo đồng thời nhiều chuỗi.",
        required_data=_rd("any (đã có: quý)", "level_or_return", multi=True, min_series=2),
        dependent_variable="2 chuỗi do người dùng chọn", independent_variables="trễ của cả 2 chuỗi",
        minimum_observations=_mo(hard_floor=15, recommended=40),
        assumptions_vi="Chỉ hỗ trợ cấu hình nhỏ nhất (2 biến, 1 trễ) do dữ liệu quý còn mỏng.",
        pre_tests=("ADF/KPSS mỗi chuỗi",), estimation_method="OLS từng phương trình",
        estimation_engine_id="var_ols_v1", diagnostics=("t-test mỗi phương trình",),
        outputs=("var_coefficients", "forecast"),
        failure_conditions_vi="n dưới hard_floor -> BLOCK; chỉ chấp nhận cấu hình 2-biến/1-trễ, từ chối cấu hình lớn hơn ở Phase A.",
        confidence_metrics=("aic", "bic"), reference_chapter="Chapter 6",
        registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Engine VAR chưa triển khai ở Phase A (đăng ký, chưa gắn Engine — xem roadmap Phase F).",
    ),
    "FE-M-018": ModelSpec(
        model_id="FE-M-018", model_name_vi="Kiểm định nhân quả Granger", model_name_en="Granger Causality test",
        model_family=ModelFamily.MULTIVARIATE, purpose_vi="Kiểm định khả năng dự báo giữa 2 chuỗi.",
        required_data=_rd("any", "level_or_return", multi=True, min_series=2), dependent_variable="n/a (kiểm định)",
        independent_variables="n/a", minimum_observations=_mo(hard_floor=15, recommended=40),
        assumptions_vi="Dựa trên VAR đã ước lượng.", pre_tests=("VAR đã fit",),
        estimation_method="Wald test trên ràng buộc hệ số VAR", estimation_engine_id="var_ols_v1",
        diagnostics=(), outputs=("granger_wald_statistic",),
        failure_conditions_vi="Phụ thuộc FE-M-017 (VAR) — chưa gắn Engine ở Phase A.",
        confidence_metrics=(), reference_chapter="Chapter 6", registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Phụ thuộc VAR engine — chưa triển khai ở Phase A.",
    ),
    "FE-M-019": ModelSpec(
        model_id="FE-M-019", model_name_vi="Hàm phản ứng xung / phân rã phương sai", model_name_en="IRF / FEVD",
        model_family=ModelFamily.MULTIVARIATE, purpose_vi="Truy vết lan truyền cú sốc qua hệ thống.",
        required_data=_rd("any", "level_or_return", multi=True, min_series=2), dependent_variable="n/a",
        independent_variables="n/a", minimum_observations=_mo(hard_floor=30, recommended=60),
        assumptions_vi="Dải tin cậy bootstrap cần mẫu lớn hơn ước lượng điểm VAR.", pre_tests=("VAR đã fit",),
        estimation_method="Suy ra từ VAR đã ước lượng", estimation_engine_id="var_ols_v1",
        diagnostics=(), outputs=("irf_path", "fevd"),
        failure_conditions_vi="Phụ thuộc FE-M-017 (VAR) — chưa gắn Engine; dải tin cậy không đáng tin với mẫu hiện tại.",
        confidence_metrics=(), reference_chapter="Chapter 6", registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Phụ thuộc VAR engine (chưa triển khai) và cần mẫu lớn hơn để dải tin cậy đáng tin.",
    ),
    "FE-M-020": ModelSpec(
        model_id="FE-M-020", model_name_vi="Đồng liên kết Engle-Granger", model_name_en="Cointegration (Engle-Granger)",
        model_family=ModelFamily.MULTIVARIATE,
        purpose_vi="Kiểm định/ước lượng cân bằng dài hạn giữa 2 biến không dừng.",
        required_data=_rd("any", "level", multi=True, min_series=2), dependent_variable="n/a",
        independent_variables="n/a", minimum_observations=_mo(hard_floor=30, recommended=50),
        assumptions_vi="Bước 1 hồi quy tĩnh + ADF trên phần dư — cộng dồn độ bất định mẫu nhỏ của ADF.",
        pre_tests=("Cả 2 chuỗi phải I(1)",), estimation_method="OLS 2 bước + ADF trên phần dư",
        estimation_engine_id="engle_granger_v1", diagnostics=(), outputs=("cointegrating_vector", "adf_on_residuals"),
        failure_conditions_vi="Panel quý hiện tại (tối đa 24 quan sát) dưới ngưỡng khuyến nghị cho bước ADF phần dư.",
        confidence_metrics=(), reference_chapter="Chapter 6", registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Độ dài panel hiện tại (<=24 quý) dưới ngưỡng khuyến nghị cho kiểm định đồng liên kết đáng tin cậy.",
    ),
    "FE-M-021": ModelSpec(
        model_id="FE-M-021", model_name_vi="Mô hình hiệu chỉnh sai số (VECM)",
        model_name_en="Vector Error Correction Model",
        model_family=ModelFamily.MULTIVARIATE, purpose_vi="Mô hình hoá động lực ngắn hạn + cân bằng dài hạn đồng thời.",
        required_data=_rd("any", "level", multi=True, min_series=2), dependent_variable="n/a",
        independent_variables="n/a", minimum_observations=_mo(hard_floor=40, recommended=60),
        assumptions_vi="Yêu cầu đã xác nhận đồng liên kết trước.", pre_tests=("Đồng liên kết đã xác nhận",),
        estimation_method="OLS (biết beta) / Johansen MLE", estimation_engine_id="vecm_v1",
        diagnostics=(), outputs=("error_correction_coefficients", "short_run_dynamics"),
        failure_conditions_vi="Phụ thuộc FE-M-020/022 (chưa đủ dữ liệu); chưa gắn Engine ở Phase A.",
        confidence_metrics=(), reference_chapter="Chapter 6", registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Phụ thuộc kiểm định đồng liên kết (chưa đủ dữ liệu) và Engine VECM chưa triển khai.",
    ),
    "FE-M-022": ModelSpec(
        model_id="FE-M-022", model_name_vi="Đồng liên kết Johansen", model_name_en="Cointegration (Johansen)",
        model_family=ModelFamily.MULTIVARIATE, purpose_vi="Kiểm định/ước lượng hạng + nhiều vector đồng liên kết.",
        required_data=_rd("any", "level", multi=True, min_series=2), dependent_variable="n/a",
        independent_variables="n/a", minimum_observations=_mo(hard_floor=50, recommended=80),
        assumptions_vi="MLE hạng rút gọn — yêu cầu dữ liệu nhiều nhất trong toàn bộ registry.",
        pre_tests=("Tất cả chuỗi I(1)",), estimation_method="Reduced-rank MLE (phân rã trị riêng)",
        estimation_engine_id="johansen_v1", diagnostics=(), outputs=("trace_statistic", "max_eigenvalue_statistic"),
        failure_conditions_vi="Panel quý hiện tại (<=24 quan sát) thấp hơn nhiều so với hard_floor.",
        confidence_metrics=(), reference_chapter="Chapter 6", registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Yêu cầu dữ liệu lớn nhất trong toàn bộ registry (hard_floor=50); panel hiện tại (<=24 quý) không đáp ứng.",
    ),
    "FE-M-023": ModelSpec(
        model_id="FE-M-023", model_name_vi="Kiểm định tỷ lệ phương sai", model_name_en="Variance Ratio Test",
        model_family=ModelFamily.TIME_SERIES, purpose_vi="Kiểm định giả thuyết bước đi ngẫu nhiên.",
        required_data=_rd("any (cần chuỗi lợi suất thực)", "return"), dependent_variable="n/a",
        independent_variables="n/a", minimum_observations=_mo(hard_floor=50, recommended=100),
        assumptions_vi="Thống kê Z so với N(0,1), cần mẫu đủ lớn.", pre_tests=(),
        estimation_method="Mô-men mẫu", estimation_engine_id="variance_ratio_v1",
        diagnostics=(), outputs=("vr_statistic",),
        failure_conditions_vi="Chưa có chuỗi lợi suất hệ thống hoá trong hệ thống hiện tại.",
        confidence_metrics=(), reference_chapter="Chapter 3", registry_status=RegistryStatus.REGISTRY_ONLY,
        ineligibility_reason_vi="Chưa có nguồn dữ liệu chuỗi lợi suất (return series) hệ thống hoá; đồng thời Engine chưa triển khai ở Phase A.",
    ),
}


def listRegistry() -> list[ModelSpec]:
    return list(MODEL_REGISTRY.values())


def getModel(model_id: str) -> ModelSpec | None:
    return MODEL_REGISTRY.get(model_id)


def enabledCount() -> int:
    return sum(
        1
        for m in MODEL_REGISTRY.values()
        if m.registry_status in (RegistryStatus.ENABLED, RegistryStatus.CONDITIONALLY_ENABLED)
    )
