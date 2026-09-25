---
name: rules-05-dictionary
description: >-
  05.01 — Vietnamese Business Dictionary. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 05.01 — Vietnamese Business Dictionary

## Mục lục (§1…§1)

1. [Dictionary](#dictionary)

## §1 Dictionary

# Vietnamese Business Dictionary

**SSOT (máy + UI):** [`../thuat-ngu/dictionary.json`](../thuat-ngu/dictionary.json) · [`../thuat-ngu/NGUON.md`](../thuat-ngu/NGUON.md) · [`../thuat-ngu/README.md`](../thuat-ngu/README.md)  
**Gate:** `#27` — `fn-screen/_tools/gate-vn-terms.py` (chạy cùng `build-spa.ps1`)  
**Nơi tra cứu trong SPA:** `UI-EXPLAIN` (FIN046)  
**Authority:** FINAL-CONSTITUTION §6 · `.claude/skills/uk-design/RULES.md`  
**Date:** 2026-07-26  

Bảng dưới đây là **tóm tắt định hướng** (legacy). Mọi nhãn mới/sửa trên màn **phải** có mục trong `thuat-ngu/dictionary.json` (kèm nguồn Việt) trước khi đưa lên UI. Không tự dịch; không tắt máy quét để SEAL.

---

## Core (định hướng — xem SSOT JSON cho đủ)

| Avoid (UI) | Use |
|------------|-----|
| Scenario | Kịch bản thử / Phương án |
| Simulation / Scenario Engine | Mô phỏng / Thử phương án |
| Evidence Reference | Thông tin tham khảo |
| Decision Context | Bối cảnh đánh giá |
| Actual | Thực tế |
| Forecast / Preview | Dự kiến / Kết quả thử |
| Plan | Kế hoạch |
| Cash Position | Tình hình tiền / số dư khả dụng |
| Liquidity | Thanh khoản / khả năng chi trả |
| Accounts Receivable (AR) | Công nợ khách hàng |
| Accounts Payable (AP) | Công nợ phải trả |
| Aging | Phân nhóm theo thời gian chậm thanh toán |
| Headroom | Dư địa |
| Stale | Chưa cập nhật / số cũ |
| Feed | Đồng bộ nguồn / nạp số |
| asOf | Ngày cắt số |
| Mode / RANGE | Phạm vi xem |
| Explain | Giải thích chỉ số |
| Quick / Cash (ratios) | Hệ số thanh toán nhanh / hệ số tiền mặt |
| Stress | Áp lực / kịch bản căng |
| Snapshot | Ảnh chụp số tại ngày |
| Publish | Công bố nháp (không = phê duyệt) |
| Covenant | Cam kết vay / điều khoản cam kết |
| Facility / Limit | Hạn mức |
| Drill | Phân tích chi tiết (nếu hiện ra user) |

---

## Time & numbers

| Avoid | Use |
|-------|-----|
| Q2 / 2026-Q2 (alone) | Quý II/2026 (badge có thể giữ mã kỳ nhỏ) |
| W34 | Tuần thứ 34 |
| 1.5B | 1,5 tỷ đồng |
| MoM / YoY (bare) | so với tháng trước / cùng kỳ năm trước |

---

## Risk phrasing

| Avoid | Use |
|-------|-----|
| Liquidity pressure increased | Áp lực dòng tiền tăng… |
| Breach | Chạm / vượt mức cảnh báo |
| Gap tuần | Tuần chi lớn hơn thu |

---

## Chart / table titles

| Avoid | Use |
|-------|-----|
| Cash Trend | Diễn biến số dư tiền theo kỳ |
| AR Aging | Khoản phải thu theo thời gian chậm thanh toán |
| Plan vs Actual | Kế hoạch so với thực tế |

---

## Governance & support chrome

| Avoid (UI) | Use |
|------------|-----|
| CERT / Chốt CERT | Chốt số kỳ / Đã chốt |
| Bulk CERT | Chốt số hàng loạt |
| DEFER (title suffix) | Bỏ khỏi tiêu đề sản phẩm; dùng “tham chiếu” nếu cần |
| G5 NH / G4 | Sao kê ngân hàng / Báo cáo tài chính |
| Input Hub | Trung tâm nhập số |
| EFN | Nhu cầu vốn ngoài |
| Covenant (title) | Cam kết vay |
| room tín dụng | dư địa tín dụng |
| Publish (user) | Công bố nháp |
| JobId preview | Mã lệnh xem trước |
| Bucket (AR column) | Nhóm |
| % AR | % phải thu |
| MoM / YoY bare | so với tháng trước / cùng kỳ năm trước |
| Q2 alone in meta | Quý II/2026 |

---

## Specialist acronyms (keep + gloss)

| Term | Lead with |
|------|-----------|
| WACC | Chi phí vốn (WACC) |
| CAPM | Định giá vốn / CAPM (tham chiếu) |
| NPV / IRR | Giá trị hiện tại ròng / suất sinh lời nội bộ |
| DSO / DPO / CCC | Thời gian thu tiền TB / thời gian trả TB / chu kỳ chuyển đổi tiền |

Internal hash IDs (`MAIN-CF-01`, `?sim=1`) are navigation — never product copy.
