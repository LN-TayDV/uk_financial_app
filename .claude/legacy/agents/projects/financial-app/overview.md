# financial-app — Tổng quan (agent)

> Monorepo UK: Spring Boot platform + uk.vue FE hub + product WARs.  
> Chi tiết: [docs/ARCHITECTURE.md](../../../docs/ARCHITECTURE.md)

---

## Mục đích

**financial-app** — nền tảng phát triển UI/component và màn hình Vue tích hợp Spring (fn, com, at).  
Dev chính: `runBe` + `runFe` (gateway :8085, Spring :8082, Vite HMR).

---

## Cấu trúc repo

```
financial-app/
├── uk.core/              # Spring Boot + nts.arc platform
├── uk.vue/               # FE hub: vue-ui, screen-runtime, build
├── uk.com/ uk.fn/ uk.at/ # Product WAR + ctx (dom/app/infra/ws)
├── gradle/               # Convention wiring (SSOT build)
├── docs/ARCHITECTURE.md
├── .claude/              # Screen Agent framework + skills
└── AGENTS.md
```

---

## Screen key (agent)

`{webapp}-{module}-{num}` — vd. `com-demo-001` →  
`uk.com/com.web/.../view/demo/001/a/index.vue`

Registry: [registry.md](./registry.md)

---

## Tech stack

| | |
|---|---|
| Backend | Java, Spring Boot, `nts.arc`, `nts.uk.ctx.*` layers |
| Frontend | Vue 3, TypeScript, Vite, uk CLI |
| Build | Gradle (Kotlin DSL), npm trong `uk.vue/src/main/webapp` |
| i18n | `locale/vi.ts` (VN) + patterns UK |

---

## Quy tắc sửa code (tóm tắt)

- **Surgical diff** — không refactor màn/component ổn
- **Layer Gradle** — dom/app/infra/ws; không phá dependency
- **vue-ui** thay đổi → ghi regression trong risk-matrix
- Comment: theo ngôn ngữ file hiện có (VN/JA/EN)

---

## Agent entry

| Việc | Path |
|------|------|
| Gate | `.claude/skills/agents/framework/README.md` |
| Discovery | `.claude/legacy/screen-discovery/SKILL.md` |
| Manifest scan | [manifest.yaml](./manifest.yaml) |
