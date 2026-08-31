"""func.dom.formula.FormulaErrors — domain error factory (Java port)."""
from __future__ import annotations

from decimal import Decimal
from typing import Optional


class FormulaErrors:
    """Vietnamese user-facing errors for the corporate finance formula domain."""

    @staticmethod
    def arg(message: str) -> ValueError:
        return ValueError(message)

    @staticmethod
    def state(message: str) -> RuntimeError:
        return RuntimeError(message)

    @staticmethod
    def missingParam(key: str) -> ValueError:
        return FormulaErrors.arg(
            f'Thiếu tham số bắt buộc "{key}". Quý vị vui lòng kiểm tra lại dữ liệu đầu vào.'
        )

    @staticmethod
    def cashFlowsRequired() -> ValueError:
        return FormulaErrors.arg(
            "Dòng tiền (cashFlows) là bắt buộc. Quý vị vui lòng cung cấp ít nhất một giá trị."
        )

    @staticmethod
    def cashFlows3Required() -> ValueError:
        return FormulaErrors.arg(
            "Dòng tiền bổ sung (cashFlows3) là bắt buộc. Quý vị vui lòng cung cấp ít nhất một giá trị."
        )

    @staticmethod
    def formulaOutOfPhaseRange(formulaNumber: int) -> ValueError:
        return FormulaErrors.arg(
            f"Số công thức #{formulaNumber} nằm ngoài phạm vi các phase hỗ trợ. Quý vị vui lòng kiểm tra lại."
        )

    @staticmethod
    def invalidPhaseId(phaseId: int) -> ValueError:
        return FormulaErrors.arg(
            f"Phase không hợp lệ: {phaseId}. Quý vị vui lòng chọn phase từ 1 đến 5."
        )

    @staticmethod
    def unsupportedInPhase(phaseId: int, formulaNumber: int) -> ValueError:
        return FormulaErrors.arg(
            f"Công thức #{formulaNumber} chưa được triển khai trong phase {phaseId}."
        )

    @staticmethod
    def noSpec(formulaNumber: int) -> ValueError:
        return FormulaErrors.arg(
            f"Chưa có thông số đầu vào cho công thức #{formulaNumber}."
            " Quý vị vui lòng liên hệ quản trị viên hệ thống."
        )

    @staticmethod
    def invalidFormulaNumber(formulaNumber: int, min_n: int, max_n: int) -> ValueError:
        return FormulaErrors.arg(
            f"Số công thức phải nằm trong khoảng {min_n}–{max_n}; giá trị hiện tại: {formulaNumber}."
        )

    @staticmethod
    def require(name: str, value: Optional[Decimal]) -> Decimal:
        if value is None:
            raise FormulaErrors.arg(f'Giá trị "{name}" không được để trống.')
        return value

    @staticmethod
    def requireNonZero(value: Optional[Decimal], name: str) -> None:
        if value is None or value == 0:
            raise FormulaErrors.arg(
                f'"{name}" không được bằng 0. Quý vị vui lòng nhập giá trị khác 0.'
            )

    @staticmethod
    def requireRateGreaterThanGrowth(
        rate: Decimal,
        growth: Decimal,
        rateLabel: str,
        growthLabel: str,
    ) -> None:
        if rate <= growth:
            raise FormulaErrors.arg(
                f"{rateLabel} phải lớn hơn {growthLabel}"
                f" (hiện tại: {rateLabel} = {rate}, {growthLabel} = {growth})."
            )

    @staticmethod
    def powRequiresPositiveBase(base: Decimal) -> ValueError:
        return FormulaErrors.arg(f"Lũy thừa yêu cầu cơ số dương; giá trị hiện tại: {base}.")

    @staticmethod
    def invalidPower(base: Decimal, exponent: Decimal) -> ValueError:
        return FormulaErrors.arg(f"Không thể tính lũy thừa với cơ số {base} và số mũ {exponent}.")

    @staticmethod
    def sqrtOfNegative() -> ValueError:
        return FormulaErrors.arg("Không thể lấy căn bậc hai của số âm.")

    @staticmethod
    def lnRequiresPositive() -> ValueError:
        return FormulaErrors.arg("Logarit tự nhiên chỉ áp dụng cho số dương.")

    @staticmethod
    def valuesMustNotBeEmpty() -> ValueError:
        return FormulaErrors.arg("Danh sách giá trị không được rỗng.")

    @staticmethod
    def geometricMeanRequiresPositive() -> ValueError:
        return FormulaErrors.arg("Trung bình nhân yêu cầu tất cả giá trị phải dương.")

    @staticmethod
    def sampleVarianceRequiresTwoValues() -> ValueError:
        return FormulaErrors.arg("Phương sai mẫu yêu cầu ít nhất hai giá trị.")

    @staticmethod
    def matrixMustBeSquare() -> ValueError:
        return FormulaErrors.arg("Ma trận phải là ma trận vuông.")

    @staticmethod
    def covarianceSingular() -> ValueError:
        return FormulaErrors.arg(
            "Ma trận hiệp phương sai không khả nghịch hoặc gần suy biến; không thể nghịch đảo."
        )

    @staticmethod
    def vectorLengthMismatch() -> ValueError:
        return FormulaErrors.arg("Độ dài vector không khớp với kích thước ma trận.")

    @staticmethod
    def arrayLengthMismatch() -> ValueError:
        return FormulaErrors.arg("Các mảng dữ liệu phải có cùng độ dài.")

    @staticmethod
    def arraysSameLengthAtLeast(minLength: int) -> ValueError:
        return FormulaErrors.arg(
            f"Các mảng dữ liệu phải có cùng độ dài và ít nhất {minLength} phần tử."
        )

    @staticmethod
    def arraysSameNonZeroLength() -> ValueError:
        return FormulaErrors.arg("Các mảng dữ liệu phải có cùng độ dài và không được rỗng.")

    @staticmethod
    def factorArraysLengthMismatch() -> ValueError:
        return FormulaErrors.arg("Các mảng hệ số nhân tố phải có cùng độ dài.")

    @staticmethod
    def weightsLengthMismatch() -> ValueError:
        return FormulaErrors.arg("Vector trọng số không khớp với số tài sản.")

    @staticmethod
    def sensitivitiesShocksLengthMismatch() -> ValueError:
        return FormulaErrors.arg("Độ dài mảng độ nhạy và mảng cú sốc phải trùng nhau.")

    @staticmethod
    def stepsAtLeast(min_steps: int) -> ValueError:
        return FormulaErrors.arg(f"Số bước phải lớn hơn hoặc bằng {min_steps}.")

    @staticmethod
    def irrRequiresTwoCashFlows() -> ValueError:
        return FormulaErrors.arg("IRR yêu cầu ít nhất hai dòng tiền.")

    @staticmethod
    def debtInFirmValueRange() -> ValueError:
        return FormulaErrors.arg("Nợ phải nằm trong khoảng từ 0 đến giá trị doanh nghiệp.")

    @staticmethod
    def firmValueMustBePositive() -> ValueError:
        return FormulaErrors.arg("Giá trị doanh nghiệp phải lớn hơn 0.")

    @staticmethod
    def sharesOutstandingMustBePositive() -> ValueError:
        return FormulaErrors.arg("Số cổ phiếu lưu hành phải lớn hơn 0.")

    @staticmethod
    def leasePaymentsMustNotBeEmpty() -> ValueError:
        return FormulaErrors.arg("Danh sách thanh toán thuê không được rỗng.")

    @staticmethod
    def atLeastTwoAssets() -> ValueError:
        return FormulaErrors.arg("Danh mục phải có ít nhất hai tài sản.")

    @staticmethod
    def portfolioValueMustBePositive() -> ValueError:
        return FormulaErrors.arg("Giá trị danh mục phải lớn hơn 0.")

    @staticmethod
    def unleveredFreeCashFlowsRequired() -> ValueError:
        return FormulaErrors.arg("Dòng tiền tự do không đòn bẩy (unleveredFreeCashFlows) là bắt buộc.")

    @staticmethod
    def degenerateEfficientFrontier() -> ValueError:
        return FormulaErrors.arg(
            "Biên hiệu quả suy biến (A·C − B² = 0); không thể xác định danh mục tối ưu."
        )

    @staticmethod
    def tangencyWeightsSumToZero() -> ValueError:
        return FormulaErrors.arg(
            "Tổng trọng số tiếp tuyến bằng 0; không thể chuẩn hóa danh mục."
        )

    @staticmethod
    def returnsCovarianceDimensionMismatch() -> ValueError:
        return FormulaErrors.arg(
            "Số lượng lợi suất kỳ vọng không khớp với kích thước ma trận hiệp phương sai."
        )

    @staticmethod
    def efficientFrontierRequiresTwoAssets() -> ValueError:
        return FormulaErrors.arg("Biên hiệu quả yêu cầu ít nhất hai tài sản.")

    @staticmethod
    def invalidTrinomialProbabilities() -> ValueError:
        return FormulaErrors.arg("Xác suất cây tam thức không hợp lệ với bộ tham số đã cho.")

    @staticmethod
    def trinomialTreeRequiresSteps(min_steps: int) -> ValueError:
        return FormulaErrors.arg(f"Cây tam thức yêu cầu ít nhất {min_steps} bước.")

    @staticmethod
    def catalogRoutingFailed(formulaNumber: int) -> RuntimeError:
        return FormulaErrors.state(f"Định tuyến catalog không đúng cho công thức #{formulaNumber}.")

    @staticmethod
    def benchmarkFailed(detail: str) -> RuntimeError:
        return FormulaErrors.state(f"Kiểm thử benchmark thất bại: {detail}")

    @staticmethod
    def benchmarkMismatch(name: str, expected: float, actual: float) -> RuntimeError:
        return FormulaErrors.state(
            f'Benchmark "{name}" không khớp: kỳ vọng {expected}, thực tế {actual}.'
        )
