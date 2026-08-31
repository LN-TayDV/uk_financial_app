# fn-siif-001 — Test case catalog (agent)

> **Toàn bộ test case nằm ở đây** — FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase (đúng theo luật cứng, và càng
đúng ở đây vì chưa có BE để test).

---

## TM-01-01 — Load màn, hồ sơ mặc định đúng

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock `siif001.a.vm.ts` port từ `index.html` — mặc định `selCountry.value = "ID"` | FE |
| D2 | When — mở màn `fn-siif-001` | FE |
| D3 | Then — Quốc gia=Indonesia, Loại dự án=Sản xuất/Nhà máy, Khung thời gian=Dài hạn | FE |
| D4 | Bug nếu sửa sai: sai giá trị mặc định | Risk: R-SIIF001-05 |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM-01-03 — Bottleneck chart đúng 8 quý Indonesia

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | `index.html` `COUNTRIES.ID.bottleneck = [7.4,7.2,7.1,6.9,6.8,6.9,6.8,6.8]` | FE |
| D2 | When — mở màn, xem chart | FE |
| D3 | Then — 8 điểm/cột đúng dãy trên, hiển thị lịch sử (Time Series First), không chỉ 1 giá trị hiện tại | FE |
| D4 | Bug nếu sửa sai: sai dữ liệu hoặc chỉ hiện giá trị mới nhất | Risk: R-SIIF001-01 (gián tiếp — chuẩn Time Series First) |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM-02-01 — Đổi Quốc gia → Serbia cập nhật toàn bộ

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | `COUNTRIES.RS` có bottleneck/layer/chain khác hẳn `ID` | FE |
| D2 | When — chọn dropdown Quốc gia = Serbia | FE |
| D3 | Then — chart đổi thành [5.6,5.3,5.0,4.6,4.3,4.0,3.8,3.6]; layer card + chain list (`c1,c2,c3,c4slow,c5`) đổi theo Serbia, không reload trang | FE |
| D4 | Bug nếu sửa sai: card/chart giữ nguyên số Indonesia (nút trang trí) | Risk: R-SIIF001-03 |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM-03-01 — Không có ô Điểm tổng cộng dồn

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | SPEC §8 rule 1: "Không cộng 5 layer thành 1 điểm tổng hiển thị" | FE |
| D2 | When — xem 5 card layer bất kỳ hồ sơ | FE |
| D3 | Then — không có phần tử nào ghi "Điểm tổng"/"Tổng điểm rủi ro" | FE |
| D4 | Bug nếu sửa sai: thêm ô tổng — vi phạm nguyên tắc domain SIIF | Risk: R-SIIF001-01 |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM-03-02 — Layer 4 không có ký tự %

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | SPEC §8 rule 2: "Không hiện % cho Layer 4 (Địa kinh tế)" — nguyên tắc Knightian | FE |
| D2 | When — xem card Layer 4 bất kỳ hồ sơ | FE |
| D3 | Then — chỉ hiển thị "Kịch bản: … · Khả năng: …" (định tính), không có `%` | FE |
| D4 | Bug nếu sửa sai: hiện `%` giả cho rủi ro không đo lường bằng xác suất | Risk: R-SIIF001-02 |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM-04-01…03 — 5 card quyết định + nút cấu hình no-op

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | `MAIN-SIIF-01…05`/`SET-SIIF-01` chưa bootstrap — không tồn tại screenId thật | FE |
| D2 | When — bấm từng card quyết định (QĐ1..QĐ5) + nút "Cấu hình danh mục nước" | FE |
| D3 | Then — không throw lỗi runtime; hành vi no-op (toast/disabled, tuỳ Coder chọn) | FE |
| D4 | Bug nếu sửa sai: gọi `navigateToScreenId` thật tới màn không tồn tại → lỗi | Risk: R-SIIF001-06 |
| D5 | Domino: khi 1 trong 6 màn đó bootstrap thật sau này, cần đổi `goTo` tương ứng | — |

**Loại:** manual

---

## TM-05-01 — Nhãn 🔶/🔷 đầy đủ trên chain

**Loại TM:** `predict`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | `CHAIN_META` — 4 chain icon 🔶 (giả thuyết), riêng `c5` icon 🔷 (định nghĩa kế toán) | FE |
| D2 | When — xem/hover từng chain trong danh sách active | FE |
| D3 | Then — mọi chain có icon + tooltip đúng nội dung `CHAIN_META[id].tip` | FE |
| D4 | Bug nếu sửa sai: thiếu icon hoặc vẽ chain như quan hệ đã chứng minh | Risk: R-SIIF001-04 |
| D5 | Domino: không | — |

**Loại:** manual

---

## TM manual / e2e (không unit giả)

| TM-ID | Lý do |
|-------|-------|
| TM-01-*, TM-02-*, TM-03-*, TM-04-*, TM-05-* | Chưa có backend thật cho SIIF → không có gì để unit-test theo nghĩa nghiệp vụ; chỉ verify render/mock đúng SPEC + port đúng `index.html` bằng quan sát thủ công hoặc `runScreenModelLifecycle()`/`createScreenModelLifecycleSpy()` nếu Coder viết lifecycle spy |

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có `*Test.java` cho màn này ở Phase 0/2 vì không có Java code (chỉ Vue/TS mock).

---

Mẫu: [screens/fn-siif-001/test-case-catalog.md](./test-case-catalog.md)
