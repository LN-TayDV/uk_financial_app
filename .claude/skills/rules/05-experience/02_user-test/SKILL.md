---
name: rules-05-user-test
description: >-
  05.02 — Vietnamese User Test. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 05.02 — Vietnamese User Test

## Mục lục (§1…§1)

1. [User test](#user-test)

## §1 User test

# SPA Vietnamese User Test

**Document:** `SPA-VIETNAMESE-USER-TEST.md`  
**Path:** `skills/05-experience/SPA-VIETNAMESE-USER-TEST.md`  
**Date:** 2026-07-25  
**Audience:** Quản lý / CFO / kế toán trưởng Việt Nam (demo ABC)

---

## How to run

Open `spa.html` (không cần `?legacy=1`).  
Với mỗi màn: đếm thời gian; ghi **PASS / FAIL** theo 3 câu hỏi.

| Thời gian | Câu hỏi |
|-----------|---------|
| 5 giây | Tôi hiểu màn hình này nói về vấn đề gì? |
| 30 giây | Tôi biết điều gì cần chú ý? |
| 2 phút | Tôi biết nên xem gì tiếp theo? |

**PASS màn** = cả 3 câu trả lời được bằng ngôn ngữ nghiệp vụ (không cần biết mã màn / engine).

---

## Test matrix

### HOME-00 — Tình hình & rủi ro

| Check | Expected | Result |
|-------|----------|--------|
| 5s | DN đang ở đâu / cần ưu tiên gì | ☐ |
| 30s | Công nợ / thanh khoản / cam kết vay nổi bật | ☐ |
| 2m | Biết chọn miền: tiền · công nợ · thử phương án | ☐ |

### MAIN-CF-01 — Tiền & thanh khoản

| Check | Expected | Result |
|-------|----------|--------|
| 5s | Có đủ tiền chi trả kỳ tới không | ☐ |
| 30s | Số dư ổn; có tuần chi > thu; BIDV chưa cập nhật | ☐ |
| 2m | Sang dự báo 13 tuần hoặc công nợ khách | ☐ |

### MAIN-CF-02 — Dự báo dòng tiền

| Check | Expected | Result |
|-------|----------|--------|
| 5s | Khả năng chi trả các kỳ tới | ☐ |
| 30s | Đáy tuần / kịch bản Cơ sở còn trên mức an toàn | ☐ |
| 2m | Đối chiếu thu (APAR-01) hoặc lịch trả (APAR-02) | ☐ |

### MAIN-APAR-01 — Công nợ khách hàng

| Check | Expected | Result |
|-------|----------|--------|
| 5s | Siết thu ai để nới vốn lưu động | ☐ |
| 30s | ~45% quá hạn; tập trung top khách | ☐ |
| 2m | Xem ảnh hưởng lên dự báo tiền | ☐ |

### MAIN-APAR-02 — Phải trả & lịch đến hạn

| Check | Expected | Result |
|-------|----------|--------|
| 5s | Lịch trả có dồn áp lực tiền không | ☐ |
| 30s | Khoản đến hạn gần / tín hiệu DPO | ☐ |
| 2m | Đối chiếu dự báo dòng tiền | ☐ |

### MAIN-CFO-02 — Cam kết vay

| Check | Expected | Result |
|-------|----------|--------|
| 5s | Cam kết vay / khả năng trả nợ | ☐ |
| 30s | Dư địa hạn mức / sát ngưỡng | ☐ |
| 2m | Không nhảy sang giải thích kỹ thuật không cần thiết | ☐ |

### MAIN-CFO-04 — Thử phương án

| Check | Expected | Result |
|-------|----------|--------|
| 5s | Đây là không gian thử, chưa phải quyết định | ☐ |
| 30s | Đổi giả định → thấy ảnh hưởng | ☐ |
| 2m | Hiểu kết quả thử ≠ số đã chốt | ☐ |

### MAIN-CFO-08 — Tăng trưởng & nhu cầu vốn ngoài

| Check | Expected | Result |
|-------|----------|--------|
| 5s | Hoạch định tăng trưởng / vốn cầu vốn | ☐ |
| 30s | Kế hoạch so với thực tế (nếu có) | ☐ |
| 2m | Biết liên hệ chốt số kỳ / nguồn kế hoạch | ☐ |

---

## Cross-cutting checks

| Check | PASS if |
|-------|---------|
| No technical leakage | Không thấy Explain / stale / Feed / Scenario Engine trên chrome chính |
| Number style | Đọc được tỷ đồng, %, tuần/tháng/quý tiếng Việt |
| Reading flow | Từ trên xuống: tình hình → chú ý → vì sao → tiếp theo |
| Feeling | “Tôi đang được hỗ trợ hiểu tình hình” — không phải “đang nhìn hệ thống” |

---

## Session sign-off

| Gate | Pass? | Notes |
|------|-------|-------|
| Language | ☐ | |
| Business Understanding | ☐ | |
| Reading Flow | ☐ | |
| No Technical Leakage | ☐ | |
| Vietnamese User Experience | ☐ | |

**Tester:** _______________  
**Date:** _______________  

Overall: ☐ READY FOR DOMAIN EXPANSION · ☐ NEEDS COPY FIX
