# business-analysis — com-demo-001

## Mục đích

Catalog trình diễn component UI cho dev/QA — không phải màn nghiệp vụ sản xuất.

## Rủi ro khi fix

| Risk | Mô tả |
|------|-------|
| R1 | Sửa `vue-ui` ảnh hưởng mọi màn dùng component đó |
| R2 | Format ngày/giờ — display dd/MM, model YYYY/MM/DD |
| R3 | Dev stack (proxy/HMR) — khác production WAR |

## Deliverable thường gặp

- Component hoạt động đúng trên catalog + unit test pass
- Không đổi contract API (không có API)
