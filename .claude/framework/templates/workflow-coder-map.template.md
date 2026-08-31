# {SCREEN_ID} — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [rules/bareme.md](../../../../framework/bareme.md)  
> Bổ sung [workflow.md](./workflow.md) — quét nhanh → surgical fix, không phá cả màn.

---

## Cách dùng

```
1. BA user OK + file scope
2. Mở § API tương ứng
3. Lưu đồ → I/O → bảng khối code (✅/⚠️/🔒)
4. Chỉ sửa ✅/⚠️ trong scope BA
5. ./gradlew test{ScreenId} PASS
```

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — sửa nhầm fail cả màn |

---

# API-01 — {slug}

## Lưu đồ

```mermaid
flowchart TD
  FE[Vuex action] --> WS[WebService]
  WS --> APP[Finder/Handler]
  APP --> DOM[DomainService]
  DOM --> REPO[Repository]
  REPO --> DB[(Table)]
  APP --> DTO[Dto]
  DTO --> FE
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE | | |
| WS | | |
| App | | |
| Dom | | |
| Infra | | |

## Ý nghĩa khối code

| # | Vị trí (class / method / dòng) | Input → Output | Nghiệp vụ | Sửa bug |
|---|-------------------------------|----------------|-----------|---------|
| 1 | | | | 🔒 / ⚠️ / ✅ |
| 2 | | | | |

### 🔒 Không đụng (API-01)

- {liệt kê khối ổn định}

---

*(Lặp section cho API-02 … API-0N)*

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| | API-0X |

---

# Checklist Coder

- [ ] Đã quét § API trong file này
- [ ] Không đụng 🔒
- [ ] Không rewrite method/class
- [ ] `./gradlew test{ScreenId}` PASS
