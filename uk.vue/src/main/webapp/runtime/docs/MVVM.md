# Screen MVVM â€” convention (financial-app)

> `@Bean` = **screen registration** (path, shell, constraints). **ViewModel** = `ScreenModel` class + `getModel()`.

## Golden pattern

### Main screen

```
view/{module}/{screen}/{id}/
  index.vue          â† View (template only)
  {base}.vm.ts       â† ViewModel (@Bean + ScreenModel)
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
@Bean({ path: 'ffr/001/b', registerOnly: true, layout: { screenTitle: 'â€¦' } })
export class Ffr001B extends ScreenModal<Params, Result> {
    readonly amount = ref<number | null>(null);
    closeDialog() { this.closeWith({ amount: this.amount.value }); }
}
```

Runtime táº¡o **instance VM má»›i má»—i láº§n má»Ÿ modal**; `destroy` giáº£i phÃ³ng registry.

## Binding API â€” khi nÃ o dÃ¹ng gÃ¬

| API | Layer | DÃ¹ng khi | TrÃ¡nh |
|-----|-------|----------|-------|
| `vm.field` | View template | Bind trá»±c tiáº¿p, `@click="vm.fn()"` | Logic nghiá»‡p vá»¥ trong index.vue |
| `v-model="vm.field"` | View template | Input/control two-way | Táº¡o `ref` form chÃ­nh trong View |
| `vmModel(vm, 'field')` | View script | Child cáº§n prop v-model tá»« VM field | DÃ¹ng khi `vm.field` trá»±c tiáº¿p Ä‘á»§ |
| `vmReadonly(() => vm.computed)` | View script | Prop `:x` / `v-if` cáº§n unwrap computed | Wrapper khi computed Ä‘Ã£ expose trÃªn class |
| `getVmRaw(vm)` | View script | Template ref gÃ¡n vÃ o VM (`workspaceRef`) | Truy cáº­p `.value` thÆ°á»ng xuyÃªn trong template |
| `vm.setupView()` | View script | provide/inject, modal inject context | Bá» qua trÃªn modal â€” codegen inject |
| `vm.cst.X` | View template | BE constraint `:constraint="vm.cst.RetirementAge"` | Hard-code FQCN trong template |

**NguyÃªn táº¯c:** Æ°u tiÃªn `vm.*` trong template; chá»‰ thÃªm `vmModel` / `vmReadonly` / `getVmRaw` khi component con hoáº·c template ref báº¯t buá»™c.

## Lifecycle

| Phase | Main | Modal |
|-------|------|-------|
| init | TrÆ°á»›c createApp | TrÆ°á»›c mount dialog content |
| mount | Sau DOM | Sau DOM |
| destroy | Sau unmount | Sau Ä‘Ã³ng dialog â€” release VM (registerOnly) |

## Sync & types

```powershell
npm run uk -- sync
```

â†’ `screen-bean-ids.d.ts` typed `getModel('FFR001_A')`.

## Routing (ProgramsManager + @Bean)

| Nguá»“n | Äá»‹nh nghÄ©a | Khi nÃ o |
|-------|------------|---------|
| `ProgramsManager.java` | `programId`, `pPath`, `webAppId` | MÃ n trÃªn menu â€” mega-nav, `navigateToProgramId` |
| `@Bean` trong `*.vm.ts` | `path`, `screenId`, `registerOnly`, layout | Má»i mÃ n + modal; **khÃ´ng** khai bÃ¡o `programId` |
| `npm run uk -- sync` | `routing-graph.generated.ts` | Merge 2 nguá»“n â€” runtime tra graph O(1) |

**`webAppId`** suy ra tá»« WAR chá»©a file VM (`uk.fn` â†’ fn, `uk.com` â†’ com, `uk.at` â†’ at). Sync validate: `@Bean path` khá»›p `ProgramsManager.pPath`, `webAppId` khá»›p program.

```
User (menu / URL / ntsModal)
    â†’ ROUTING_GRAPH
    â†’ cÃ¹ng webApp: navigateToViewPath â†’ soft nav
    â†’ khÃ¡c webApp: navigateToApp(fn|com|at)
    â†’ registerOnly: ntsModal only (khÃ´ng vÃ o URL)
```

Runtime: `src/url/routing-graph.ts`, `routing-navigate.ts`, `screen-path-routing.ts`, `navigation/view-path-navigate.ts`.

## Registration vs ViewModel (P3)

| Layer | API | Ná»™i dung |
|-------|-----|----------|
| **Registration** | `defineScreenRegistration()`, `@Bean(reg)` | path, layout, constraints, registerOnly |
| **ViewModel** | `class X extends ScreenModel` | state `ref`, commands, lifecycle |
| **KhÃ´ng decorator** | `registerScreenModel(Class, reg)` | CÃ¹ng pipeline vá»›i `@Bean` |

```typescript
const FFR001_A_REG = defineScreenRegistration({
    path: 'ffr/001/a',
    layout: { screenTitle: 'FFR 001' },
});

@Bean(FFR001_A_REG)
export class Ffr001A extends ScreenModel { /* ViewModel */ }
```

Type registration: `ScreenRegistration` (`defineScreenRegistration()`). `@Bean` nháº­n Ä‘Ãºng shape Ä‘Ã³.

## Test ViewModel khÃ´ng DOM (P4)

```typescript
import { runScreenModelLifecycle, createScreenModelLifecycleSpy } from '@common/screen';

const spy = createScreenModelLifecycleSpy();
await runScreenModelLifecycle(spy);
assert.deepEqual(spy.phases, ['init', 'mount', 'unmounted', 'destroy']);
```

Test logic trong `*.vm.ts` â€” khÃ´ng mount `#app`, khÃ´ng import `index.vue`.

Harness: `runtime/src/mvvm/view-model/screen-model-test-harness.ts`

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
- Catalog demo: Get Start â†’ **MVVM Dev Guide** (`demo/001/a` catalog)
- Runtime: `runtime/src/mvvm/view-model/screen-model.ts`

