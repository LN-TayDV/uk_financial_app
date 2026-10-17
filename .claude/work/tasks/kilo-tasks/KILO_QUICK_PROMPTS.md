# KILO PROMPTS — Finora · 10 Task × 80 Views

> Mỗi task = áp dụng cho TOÀN BỘ 80 màn hình.
> Mỗi task = 1 file .md thực thi trong `kilo-tasks/Txx-*.md`
> Copy từng prompt vào Kilo, đợi xong, paste output.

---

## CÁCH HOẠT ĐỘNG

```
10 task, mỗi task áp dụng cho tất cả 80 views
│
├─ T01 → T03: Màn rủi ro CAO (sửa bug, debug, i18n)
│
├─ T04 → T05: Màn rủi ro TRUNG BÌNH (test, layout)
│
└─ T06 → T10: Màn rủi ro THẤP (domain + UI/UX đẹp hơn)
              ↑
              Màn đã OK từ T01-T05 → vẫn được polish/nghiên cứu
              KHÔNG BỎ QUA
```

## CÁCH BẮT ĐẦU

Mở Kilo → copy prompt **T01** từ file `T01-fix-type-errors.md` → dán vào → đợi xong.

---

## 10 TASK TỔNG QUAN

| # | Title | Scope | Risk | Domain | Time |
|---|-------|-------|------|--------|------|
| **T01** | Fix TypeScript errors | 80 views | CAO | Tech debt | 30-45 min |
| **T02** | Remove debug code | 80 views | CAO | Tech debt | 20-30 min |
| **T03** | i18n hardcoded | 80 views | CAO-TB | i18n | 60-90 min |
| **T04** | Write test coverage | 80 views | TB | Quality | 60-90 min |
| **T05** | Apply layout chuẩn | 80 views | TB | UX | 90-120 min |
| **T06** | FKB domain integration | 22 nghiệp vụ | THẤP | **DOMAIN** | 60-90 min |
| **T07** | UI consistency tokens | 80 views | THẤP | **UI/UX** | 60-90 min |
| **T08** | Accessibility polish | 80 views | THẤP | **UI/UX** | 45-60 min |
| **T09** | Advanced FKB formulas | 11 nghiệp vụ | THẤP | **DOMAIN** | 60-90 min |
| **T10** | Final polish & verify | 80 views | THẤP | **UI/UX + DOMAIN** | 45-60 min |

**Tổng: ~9-12 giờ** (chạy tuần tự)

---

## DEPENDENCY

```
T01 (types) ─┐
             ├─→ T06 (FKB) ─┐
T02 (debug) ─┤               │
             ├─→ T04 (test) ─┼─→ T09 (advanced FKB) ─┐
T03 (i18n) ──┤               │                        │
             ├─→ T05 (layout)┤                        ├─→ T10 (final)
T07 (CSS) ───┤               │                        │
T08 (a11y) ──┴───────────────┴────────────────────────┘
```

---

## MỖI TASK BẮT ĐẦU BẰNG

1. **Đọc file task** (`Txx-*.md`) trong `kilo-tasks/`
2. **Đọc logs\** folder để có baseline
3. **Audit** toàn bộ 80 views theo scope task
4. **Sửa** theo quy tắc task
5. **Verify** 3 lệnh: `vue-tsc`, `vitest`, `vite build`
6. **Ghi** kết quả vào `logs\Txx.txt`

---

## QUY TẮC BẤT DI BẤT DỊCH

1. Mỗi task = **1 file `Txx-*.md` riêng** (đã có T01-T10)
2. Mỗi task ghi kết quả vào `kilo-tasks/logs/Txx.txt`
3. **KHÔNG** tự sửa code ngoài task
4. **KHÔNG** tự quyết định task tiếp theo
5. **ĐÚNG** 3 lệnh verify: vue-tsc, vitest, vite build
6. Nếu FAIL → dừng, ghi traceback đầy đủ
7. **Màn đã OK** vẫn được research/polish ở task sau
8. **KHÔNG BỎ QUA** view nào
