# Code Discovery — quét codebase trước Phase 0

> **Portable:** `.cursor/agents/` đặt ở repo root → agent đọc `projects/{id}/manifest.yaml` → quét nhánh dóng → báo cáo → Phase 0.

---

## Khi nào chạy

| Tình huống | Hành động |
|------------|-----------|
| User yêu cầu màn `{ScreenId}` chưa `ready` | **Discovery trước** bootstrap |
| User: "quét màn", "lên kế hoạch màn", "bootstrap" | Discovery → scan report → Phase 0 |
| Màn đã `ready` | Bỏ qua — vào BA trực tiếp |

Skill: `.cursor/skills/screen-discovery/SKILL.md`

---

## Luồng tổng quan

```
[Screen ID từ user]
        │
        ▼
┌───────────────────┐
│ Load manifest.yaml │  projects/{projectId}/
└─────────┬─────────┘
          ▼
┌───────────────────┐
│ Parse ID → paths   │  {ScreenId} → qmf/003, {screenId}
└─────────┬─────────┘
          ▼
┌───────────────────────────────────────────┐
│ Nhánh dóng (song song, không đoán)         │
│  FE: pages · templates · store · api       │
│  FE: endpoint.ts block                     │
│  BE: @Path · WebService · Finder · Entity  │
└─────────┬─────────────────────────────────┘
          ▼
┌───────────────────┐
│ scan-report.md     │  templates/scan-report.template.md
└─────────┬─────────┘
          ▼
┌───────────────────┐
│ User OK plan?      │  (optional gate trước viết doc)
└─────────┬─────────┘
          ▼
   Phase 0 bootstrap
```

---

## Tài liệu

| File | Nội dung |
|------|----------|
| [codebase-scan-method.md](./codebase-scan-method.md) | Thuật toán nhánh dóng chi tiết |
| [../templates/scan-report.template.md](../templates/scan-report.template.md) | Output discovery |
| [../stack/uk-monorepo/discovery-patterns.md](../stack/uk-monorepo/discovery-patterns.md) | Pattern financial-app |
| [scripts/scan-screen.sh](./scripts/scan-screen.sh) | Script discovery (bash) |
| [scripts/scan-screen.sh](./scripts/scan-screen.sh) | Script Unix |

---

## Portable sang repo khác

1. Copy `framework/discovery/` + skill `screen-discovery`
2. Tạo `projects/{newId}/manifest.yaml` — chỉnh `feRoot`, `beRoot`, patterns
3. Thêm `stack/{stackId}/discovery-patterns.md` nếu stack khác Java/Vue

**Quy ước:** `.cursor/agents/` luôn nằm tại `{repoRoot}/.cursor/agents/`. Repo root = thư mục cha của `.cursor/`.
