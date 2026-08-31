# Tools — SPA build & stubs

## Đang dùng (pipeline)

| Script | Việc |
|--------|------|
| `build-spa.ps1` | Ghép `_src/` → `../spa.html` (Phase 2: mọi `BUILD:SCREEN`) |
| `sync-spa-to-bundle.ps1` | Build rồi copy → `_bundle/` |
| `phase2-split-screens.ps1` | (Hiếm) tách lại `rest/*.bak` → `screens/{ID}/` |
| `extract-spa-to-src.ps1` | (Hiếm) tái seed `_src` từ monolith spa |
| `restub-screens.ps1` | Ghi lại stub `{MÃ}/index.html` → `spa.html#MÃ` |

```powershell
powershell -NoProfile -File .\build-spa.ps1
powershell -NoProfile -File .\sync-spa-to-bundle.ps1
```

## `migrations/`

Script / report **one-off** (wave-a, echarts migrate, normalize 46, …).  
Không chạy trong quy trình sửa UI hàng ngày. Giữ để audit lịch sử.

Xem bản đồ repo: [`../../../STRUCTURE.md`](../../../STRUCTURE.md).
