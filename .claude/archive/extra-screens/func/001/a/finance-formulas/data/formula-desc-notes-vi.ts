/** Ghi chú catalog (phần sau `;`, `@param`, `@deprecated`) — hiển thị UI tiếng Việt */
export const FORMULA_DESC_NOTE_VI: Readonly<Record<number, string>> = {
    3: 'Phương pháp cũ (cơ số tiền mặt). Ưu tiên công thức Ross #4.',
    40: 'Yêu cầu r > g (RWJ/BMA).',
    41: 'Yêu cầu r > g.',
    45: 'couponPerPeriod: dòng tiền coupon mỗi kỳ · faceValue: giá trị thu hồi đáo hạn · ytm: lợi suất đáo hạn',
    50: 'cashFlows: dòng tiền theo từng kỳ, gồm mệnh giá ở kỳ cuối',
    64: 'financeRate: chi phí vốn cho dòng âm · reinvestRate: lãi suất tái đầu tư cho dòng dương',
    79: 'weights: trọng số tài sản · covMatrix: ma trận hiệp phương sai đối xứng [i][j]',
    111: 'upFactor u (>1), downFactor d (<1), riskNeutralProb q',
    112: 'Xem overload có cổ tức (dividend yield).',
    146: 'Ross: D/E không đổi, không phát hành vốn mới.',
    180: 'Điểm hoàn trả = h/3 (Ross).',
    442: 'Hàm bậc thang theo coverage lãi vay (BMA). Coverage < 1,0 → distress cao; > 2,5 → thấp.',
};
