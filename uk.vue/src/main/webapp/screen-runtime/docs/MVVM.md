# Screen MVVM — convention (financial-app)

> `@Bean` = **screen registration** (path, shell, constraints). **ViewModel** = `ScreenModel` class + `getModel()`.

## Golden pattern

### Main screen

```
view/{module}/{screen}/{id}/
  index.vue          ← View (template only)
  {base}.vm.ts       ← ViewModel (@Bean + ScreenModel)
  {base}.style.css
```

**`*.vm.ts`**

```typescript
@Bean({ path: 'ffr/001/a', layout: { screenTitle: 'FFR 001' } })
export class Ffr001A extends ScreenModel {
    readonly keyword = ref('');
    init() { /* state + constraints */ }
    mount() { /* API, grid */ }
    destroy() { /* cleanup */ }
}
```

**`index.vue`**

```vue
<script setup lang="ts">
const vm = getModel('FFR001_A');
vm.setupView();
</script>
<template>
  <nts-text-editor v-model="vm.keyword" />
  <button @click="vm.search()">Search</button>
</template>
```

Codegen auto-injects `import { getModel }` and `vm.setupView()` when missing.

### Modal (`registerOnly: true`)

```typescript
@Bean({ path: 'ffr/001/b', registerOnly: true, layout: { screenTitle: '…' } })
export class Ffr001B extends ScreenModal<Params, Result> {
    readonly amount = ref<number | null>(null);
    closeDialog() { this.closeWith({ amount: this.amount.value }); }
}
```

Runtime tạo **instance VM mới mỗi lần mở modal**; `destroy` giải phóng registry.

## Binding API — khi nào dùng gì

| API | Layer | Dùng khi | Tránh |
|-----|-------|----------|-------|
| `vm.field` | View template | Bind trực tiếp, `@click="vm.fn()"` | Logic nghiệp vụ trong index.vue |
| `v-model="vm.field"` | View template | Input/control two-way | Tạo `ref` form chính trong View |
| `vmModel(vm, 'field')` | View script | Child cần prop v-model từ VM field | Dùng khi `vm.field` trực tiếp đủ |
| `vmReadonly(() => vm.computed)` | View script | Prop `:x` / `v-if` cần unwrap computed | Wrapper khi computed đã expose trên class |
| `getVmRaw(vm)` | View script | Template ref gán vào VM (`workspaceRef`) | Truy cập `.value` thường xuyên trong template |
| `vm.setupView()` | View script | provide/inject, modal inject context | Bỏ qua trên modal — codegen inject |
| `vm.cst.X` | View template | BE constraint `:constraint="vm.cst.RetirementAge"` | Hard-code FQCN trong template |

**Nguyên tắc:** ưu tiên `vm.*` trong template; chỉ thêm `vmModel` / `vmReadonly` / `getVmRaw` khi component con hoặc template ref bắt buộc.

## Lifecycle

| Phase | Main | Modal |
|-------|------|-------|
| init | Trước createApp | Trước mount dialog content |
| mount | Sau DOM | Sau DOM |
| destroy | Sau unmount | Sau đóng dialog — release VM (registerOnly) |

## Sync & types

```powershell
npm run uk -- sync
```

→ `screen-bean-ids.d.ts` typed `getModel('FFR001_A')`.

## Routing (ProgramsManager + @Bean)

| Nguồn | Định nghĩa | Khi nào |
|-------|------------|---------|
| `ProgramsManager.java` | `programId`, `pPath`, `webAppId` | Màn trên menu — mega-nav, `navigateToProgramId` |
| `@Bean` trong `*.vm.ts` | `path`, `screenId`, `registerOnly`, layout | Mọi màn + modal; **không** khai báo `programId` |
| `npm run uk -- sync` | `routing-graph.generated.ts` | Merge 2 nguồn — runtime tra graph O(1) |

**`webAppId`** suy ra từ WAR chứa file VM (`uk.fn` → fn, `uk.com` → com, `uk.at` → at). Sync validate: `@Bean path` khớp `ProgramsManager.pPath`, `webAppId` khớp program.

```
User (menu / URL / ntsModal)
    → ROUTING_GRAPH
    → cùng webApp: navigateToViewPath → soft nav
    → khác webApp: navigateToApp(fn|com|at)
    → registerOnly: ntsModal only (không vào URL)
```

Runtime: `src/url/routing-graph.ts`, `routing-navigate.ts`, `screen-path-routing.ts`, `navigation/view-path-navigate.ts`.

## Registration vs ViewModel (P3)

| Layer | API | Nội dung |
|-------|-----|----------|
| **Registration** | `defineScreenRegistration()`, `@Bean(reg)` | path, layout, constraints, registerOnly |
| **ViewModel** | `class X extends ScreenModel` | state `ref`, commands, lifecycle |
| **Không decorator** | `registerScreenModel(Class, reg)` | Cùng pipeline với `@Bean` |

```typescript
const FFR001_A_REG = defineScreenRegistration({
    path: 'ffr/001/a',
    layout: { screenTitle: 'FFR 001' },
});

@Bean(FFR001_A_REG)
export class Ffr001A extends ScreenModel { /* ViewModel */ }
```

Type registration: `ScreenRegistration` (`defineScreenRegistration()`). `@Bean` nhận đúng shape đó.

## Test ViewModel không DOM (P4)

```typescript
import { runScreenModelLifecycle, createScreenModelLifecycleSpy } from '@common/screen';

const spy = createScreenModelLifecycleSpy();
await runScreenModelLifecycle(spy);
assert.deepEqual(spy.phases, ['init', 'mount', 'unmounted', 'destroy']);
```

Test logic trong `*.vm.ts` — không mount `#app`, không import `index.vue`.

Harness: `screen-runtime/src/mvvm/view-model/screen-model-test-harness.ts`

## Runtime layout (MVVM)

```
src/mvvm/
  registration/   @Bean, registry
  view-model/     ScreenModel, getModel
  view/loaders/   load index.vue
  shell/          mountScreen
  lifecycle/      hooks
  constraints/    vm.cst
  assets/         cache, manifest
src/layout/       View shells (ScreenLayout, App*)
src/dialog/       Modal presentation (ntsModal)
src/url/          Platform routing
types/            Generated MVVM + routing contract
```

## References

- Architecture: [ARCHITECTURE.md](./ARCHITECTURE.md)
- Runtime README: [../src/mvvm/README.md](../src/mvvm/README.md)
- Catalog demo: Get Start → **MVVM Dev Guide** (`demo/001/a` catalog)
- Runtime: `screen-runtime/src/mvvm/view-model/screen-model.ts`
