# {SCREEN_ID} — Workflow (tổng quan → chi tiết)

> Barem: [rules/bareme.md](../../../../framework/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)

| Tài liệu | Vai trò |
|----------|---------|
| **File này** | Tổng quan, API, Domain↔Entity |
| **workflow-coder-map.md** | Coder: lưu đồ, I/O, ý nghĩa code |
| **business-analysis.md** | Rủi ro, case tiềm ẩn |

---

# Phần 1 — Tổng quan màn hình

## 1.1 Mục đích tài liệu

1. **Phần 1** — Tổng quan màn hình
2. **Phần 2** — Chi tiết từng API
3. **workflow-coder-map.md** — Lưu đồ · I/O · code (Coder)
4. **Phần 3** — Test
5. **Phần 4** — Quy trình skill

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `{SCREEN_ID}` |
| Tên (JA) | `{SCREEN_NAME_JA}` |
| Route FE | `{FE_ROUTE}` |
| Vuex module | `{vuexModule}` |

**Nghiệp vụ tóm tắt:** {1–2 câu mô tả màn làm gì}

## 1.3 Bố cục UI

{ASCII hoặc mô tả vùng UI → Vuex state → API}

## 1.4 Luồng nghiệp vụ tổng quan

```
[Load màn] → API-...
[Thao tác user] → API-...
```

## 1.5 Bản đồ API

| ID | Method | Path | Nghiệp vụ | Module |
|----|--------|------|-----------|--------|
| 01 | | | | |
| 02 | | | | |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

| Domain | Entity | Table | API |
|--------|--------|-------|-----|
| | | | |

## 1.7 Thao tác UI → API

| Thao tác | Vuex | API |
|----------|------|-----|
| | | |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | |
| BE | |

## 1.9 Quy tắc trước merge

```bash
cd uks.be/financial-app
./gradlew test{ScreenId}
```

## 1.10 Nguyên tắc Coder

> Chi tiết: [workflow-coder-map.md](./workflow-coder-map.md)

- Hỏng ở đâu sửa ở đó — không rewrite
- 🔒 khối ổn định — không đụng
- Fix bug không regression cả màn

---

# Phần 2 — Chi tiết từng API

> Cấu trúc: **Tổng quan → Domain/Entity → Luồng → Thuộc tính → Test → link coder-map**

---

## API-01: {METHOD} {path}

### 1.1 Tổng quan API

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | |
| Khi nào gọi | |
| URL | |
| FE constant | |
| Vuex | |
| Module | |

### 1.2 Tổng quan Domain ↔ Entity

| Domain | Entity | Table | PK |
|--------|--------|-------|-----|
| | | | |

### 1.3 Luồng xử lý

```
FE → WS → App → Dom → Infra → Entity
```

### 1.4 Chi tiết thuộc tính

| FE | DTO | Domain | Entity column | Ghi chú |
|----|-----|--------|---------------|---------|
| | | | | |

### 1.5 Test bắt buộc

| Test class | Module |
|------------|--------|

**Coder Code Map:** [API-01](./workflow-coder-map.md#api-01--{slug})

---

*(Lặp section API-02 … API-0N)*

---

# Phần 3 — Test tổng hợp

## 3.1 Chạy regression

```bash
./gradlew test{ScreenId}
```

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|

## 3.3 Checklist E2E

- [ ] Load màn
- [ ] Thao tác chính
- [ ] `./gradlew test{ScreenId}` PASS

---

# Phần 4 — Quy trình skill

> [task-intake.md](../../../../framework/process/task-intake.md) | [AGENT.md](./AGENT.md)

```
BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS
```

## 4.1 Tra cứu theo phase

| Phase | Đọc |
|-------|-----|
| BA | workflow Phần 1–2, business-analysis |
| Coder | **workflow-coder-map** § API |
| Review | BA scope, 🔒 |
| Test | Phần 3 |
