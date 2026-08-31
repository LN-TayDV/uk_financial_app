# 17 — Định vị sản phẩm: Decision Analytics (không phải Kế toán vận hành)

> Tóm tắt nhanh cho mọi stakeholder. Chi tiết pháp lý phạm vi: [10-product-scope-boundary.md](./10-product-scope-boundary.md).

---

## Một câu

**Chúng ta bán khả năng phân tích và ra quyết định tài chính (CFO/BGĐ), không bán phần mềm làm sổ cho nhân viên kế toán.**

---

## Đối chiếu

| | Sản phẩm kế toán vận hành | **Sản phẩm của chúng ta** |
|--|---------------------------|---------------------------|
| User chính | KT, KTT thao tác | **CFO, GD**, KTT phân tích |
| Job hàng ngày | Nhập CT, đối chiếu, khóa sổ | Đọc insight, scenario, quyết định |
| Giá trị | Tuân thủ & sổ đúng | **Quyết định đúng hơn / sớm hơn** |
| Nguồn số | Tự tạo trong app | **Import / tích hợp** ưu tiên |
| Đối thủ tư duy | MISA, Fast, SAP FI | Cubeware/Board/Anaplan-ish + CFO pack + Ross localized |
| ACC/EXP trong suite | Core | Signal hoặc Thin ops tùy chọn |

---

## Màn hình “đáng tiền”

1. HOME decision hub  
2. CFO Dupont / Z / NPV / Command  
3. FORM `#CT` + WACC/params  
4. CF-02 forecast & liquidity gap  
5. APAR aging & DSO/DPO insight  

---

## Không tối ưu công sức vào

- Grid nhật ký kế toán hoàn hảo  
- Bank rec 2 cột như sản phẩm chính  
- OCR hóa đơn quy trình KT dày  
- CoA editor phức tạp  

*(Giữ stub/import đủ để model có số.)*

---

## Prototype & sprint nên đảo ưu tiên

```
P0  SYS đọc số (TT, thuế model, locale) + import BCTC stub
P1  FORM + SET-CFO (WACC) + fixture BCTC
P2  CFO-01 Dupont + CFO-02 Z
P3  CFO-03 NPV
P4  CF-02 forecast (+ CF-01 viewer)
P5  APAR insight (DSO/aging)
P6  HOME hub + covenant alerts
P7  CFO-04 Command
P8  Thin ops EXP (optional)
P9  ACC chỉ nếu chế độ A
```

Playbook P0–P10 kiểu “ops trước” trong README prototype dùng khi demo full suite; **product backlog** theo thứ tự trên.
