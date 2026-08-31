# Dev stack — T1 BE + T2 FE (không chờ 5 phút)

## Phân biệt chậm

| | A — `npm run dev` Ready | B — browser F5 / đổi màn |
|---|---|---|
| Triệu chứng | Terminal xoay tới `Ready in …` | Trang trắng / spinner vô hạn |
| Nguyên nhân đã gặp | Rebuild 50 màn; `kill-dev-ports` giết `:8082`; smoke chờ Vite cold; DNS `localhost`→`::1` | Gateway bind IPv6; `fetch` không timeout; overlay không tự clear |
| Fix | Skip rebuild mặc định; chỉ kill FE; smoke fail-mềm ≤12s; probe IPv4 | Bind `127.0.0.1`; ajax 15s; `withScreenLoading` watchdog 15s |

## Chạy đúng

```
T1  cd uk.core
    .\.venv\Scripts\python manage.py runserver 127.0.0.1:8082

T2  cd uk.vue/src/main/webapp
    npm run uk -- run --no-open
```

**Cấm** `npm run dev` nếu đang giữ BE — script cũ từng kill `:8082`. Dùng `uk -- run` (không giết BE, không rebuild 50 màn).

Rebuild layers chỉ khi đổi `vue-ui` / runtime:

```
npm run uk -- build --bundle
```

`--force` = rebuild toàn bộ màn (chậm).

## URL test (IPv4 — đừng dùng localhost)

- http://127.0.0.1:8082/healthz
- http://127.0.0.1:8085/nts.uk.fn.web/view/home/001/a/
- POST http://127.0.0.1:8085/nts.uk.fn.web/webapi/navigation/tree

`localhost` trên Windows resolve `::1` trước (~2s DNS). Server listen IPv4 → browser/CLI hang tới timeout (phút).
