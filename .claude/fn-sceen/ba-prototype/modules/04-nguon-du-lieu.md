# Module prototype — DATA Nguồn dữ liệu (nền tảng)

| | |
|--|--|
| **Đặc tả đầy đủ** | [`../../financial-screens/04-nguon-du-lieu.md`](../../financial-screens/04-nguon-du-lieu.md) |
| **Schemas** | [`../mock/IMPORT-SCHEMAS.md`](../mock/IMPORT-SCHEMAS.md) |
| **Samples** | [`../mock/samples/`](../mock/samples/) |
| **Sprint** | **P0 bắt buộc** — trước CFO thật |

---

## Vì sao làm trước

Không có ma trận sẵn sàng + 4 nguồn (BCTC/NH/AR/AP) → mọi chart CFO là số giả không governance.

---

## Màn prototype tối thiểu

| Ưu tiên | Màn |
|:-------:|-----|
| 1 | MAIN-DATA-01 ma trận Pack × Nguồn |
| 2 | MAIN-DATA-02 import BCTC sample |
| 3 | MAIN-DATA-03 bank sample |
| 4 | MAIN-DATA-04 AR/AP sample |
| 5 | SET-DATA-03 stale |
| 6 | MAIN-DATA-05 (vay/định kỳ) — có thể sprint kế |

---

## Checklist

- [ ] Matrix §2 đổi màu Thiếu/Đủ/Stale  
- [ ] Import 4 JSON sample thành công  
- [ ] Publish nháp ↔ Chốt GOV phân biệt  
- [ ] Chặn Chốt khi Dupont thiếu field  
- [ ] Deep-link từ CFO khi thiếu dữ liệu  
- [ ] Không UI nhật ký / bank-rec  

## Script demo 3 phút

1. DATA-01 — chỉ pack Thiếu  
2. Import BCTC → Dupont Đủ  
3. Import NH + AR/AP → CF-02 Đủ  
4. Thử Chốt khi còn stale NH → confirm  
5. Mở Explain trên HOME sau CERT  

## BA Notes

```
Samples path:
Owner KTT:
Gaps:
```
