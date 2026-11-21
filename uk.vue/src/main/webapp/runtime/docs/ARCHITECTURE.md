# runtime â€” Architecture

> SSOT cho layer â‘¡ (runtime mÃ n hÃ¬nh UK monorepo). Chi tiáº¿t MVVM: [MVVM.md](./MVVM.md).

## NguyÃªn táº¯c

1. **Má»i mÃ n hÃ¬nh qua `@Bean`** â€” metadata, lifecycle, layout, constraints; khÃ´ng walk `view/` lÃºc runtime.
2. **Kiáº¿n trÃºc MVVM** â€” `src/mvvm/` lÃ  core runtime; product code: `*.vm.ts` (ViewModel) + `index.vue` (View).
3. **Routing Singleton** â€” `screenRoutingCatalog` khá»Ÿi táº¡o lÃºc `initCommon`; toÃ n bá»™ path tá»« sync; navigate tra catalog O(1); Bean VM lazy load.
4. **Path SSOT** â€” `src/url/screen-paths.ts`.
5. **Entity scan chá»‰ infra** â€” `build/screen-discovery`, `build/codegen`.

## MVVM layer map

| MVVM | Folder | TrÃ¡ch nhiá»‡m |
|------|--------|-------------|
| **Registration** | `src/mvvm/registration/` | `@Bean`, `defineScreenRegistration`, registry, auto-bootstrap |
| **ViewModel** | `src/mvvm/view-model/` | `ScreenModel`, `getModel`, bindings, modal base |
| **View** | `src/mvvm/view/loaders/` + `layout/` + `dialog/` | Load `index.vue`; presentation shells |
| **Shell** | `src/mvvm/shell/` | `mountScreen`, `initCommon` â€” compose layout + lifecycle host |
| **Lifecycle** | `src/mvvm/lifecycle/` | init â†’ mount â†’ unmounted â†’ destroy |
| **Constraints** | `src/mvvm/constraints/` | `vm.cst.*` |
| **Assets** | `src/mvvm/assets/` | cache, manifest, perf |
| **Platform** | `src/url/`, `src/navigation/` | `routing-graph` (lookup/URL), `routing-navigate` (program nav), `view-path-navigate` (soft/hard contract) |
| **Types** | `types/` | `@generated` â€” xem [types/README.md](../types/README.md) |

## Pipeline (main screen)

```
*.vm.ts @Bean
  â†’ registration (registry + registerScreenView)
  â†’ view/loaders (index.vue)
  â†’ view-model (getModel + mountScreenView)
  â†’ shell (mountScreen + ScreenLayout)
  â†’ lifecycle (init â†’ mount â†’ destroy)
```

Chi tiáº¿t: `src/mvvm/pipeline.ts`, `src/mvvm/README.md`.

## Luá»“ng sync (infra)

```
ProgramsManager.java          @Bean (*.vm.ts)
  programId, pPath, webAppId    path, screenId, layout, registerOnly
         â”‚                              â”‚
         â””â”€â”€â”€â”€â”€â”€â”€â”€ buildSyncCatalog() â”€â”€â”˜
                        â”‚
                        â–¼  npm run uk -- sync
              routing-graph.generated.ts   â† ROUTING_GRAPH (path SSOT)
              screen-dev-loaders.generated.ts   â† dev import() only
              screen-bean-ids.d.ts
              screen-asset-manifest.json
```

**Quy táº¯c:** dev khÃ´ng khai bÃ¡o `programId` / `programPath` trong `@Bean`. ThÃªm mÃ n menu â†’ sá»­a `ProgramsManager.java` + `@Bean` cÃ¹ng path; cháº¡y sync.

## MÃ´ hÃ¬nh Ä‘iá»u hÆ°á»›ng mÃ n hÃ¬nh (Screen Navigation Model)

MÃ n hÃ¬nh khÃ´ng Ä‘Æ°á»£c coi lÃ  Ä‘Æ¡n vá»‹ Ä‘á»™c láº­p. Má»i mÃ n hÃ¬nh pháº£i Ä‘Æ°á»£c mÃ´ hÃ¬nh hÃ³a theo ba loáº¡i quan há»‡ riÃªng biá»‡t, dÃ¹ chÃºng cÃ³ thá»ƒ liÃªn káº¿t trong má»™t cáº¥u hÃ¬nh thá»‘ng nháº¥t:

### 3.1 Quan há»‡ phÃ¢n cáº¥p (Hierarchy)

XÃ¡c Ä‘á»‹nh mÃ n hÃ¬nh nÃ o lÃ  cha, mÃ n hÃ¬nh nÃ o lÃ  con vÃ  mÃ n hÃ¬nh nÃ o thuá»™c nhÃ¡nh sÃ¢u hÆ¡n. Há»— trá»£ lá»“ng nhau nhiá»u cáº¥p (A â†’ B â†’ C â†’ E â€¦), khÃ´ng giá»›i háº¡n má»™t cáº¥p chaâ€“con.

Má»—i mÃ n hÃ¬nh con pháº£i cÃ³ Ä‘Ãºng má»™t cha trong cÃ¢y phÃ¢n cáº¥p. Cha con dÃ¹ng Ä‘á»ƒ thá»ƒ hiá»‡n cáº¥u trÃºc nghiá»‡p vá»¥ vÃ  Ä‘Æ°á»ng dáº«n phÃ¢n cáº¥p (breadcrumb), khÃ´ng dÃ¹ng Ä‘á»ƒ quyáº¿t Ä‘á»‹nh hiá»ƒn thá»‹ menu chÃ­nh.

### 3.2 Quan há»‡ Ä‘iá»u hÆ°á»›ng (Navigation)

XÃ¡c Ä‘á»‹nh tá»« mÃ n hÃ¬nh, button, link, tab hoáº·c hÃ nh Ä‘á»™ng nÃ o ngÆ°á»i dÃ¹ng cÃ³ thá»ƒ má»Ÿ mÃ n hÃ¬nh Ä‘Ã­ch. Má»™t mÃ n hÃ¬nh cÃ³ thá»ƒ cÃ³ nhiá»u entry point. KhÃ´ng Ä‘Æ°á»£c máº·c Ä‘á»‹nh ráº±ng má»i entry point Ä‘á»u lÃ  quan há»‡ chaâ€“con.

VÃ­ dá»¥: mÃ n hÃ¬nh chÃ­nh A cÃ³ thá»ƒ cung cáº¥p link Ä‘áº¿n mÃ n hÃ¬nh chÃ­nh A2. Quan há»‡ liÃªn káº¿t chÃ©o Ä‘Ã³ khÃ´ng tá»± biáº¿n A2 thÃ nh mÃ n con cá»§a A.

### 3.3 Quan há»‡ ngá»¯ cáº£nh (Context)

XÃ¡c Ä‘á»‹nh dá»¯ liá»‡u, Ä‘á»‘i tÆ°á»£ng nghiá»‡p vá»¥, bá»™ lá»c, lá»±a chá»n vÃ  tráº¡ng thÃ¡i nÃ o cáº§n Ä‘Æ°á»£c truyá»n sang mÃ n tiáº¿p theo, káº¿ thá»«a, thay Ä‘á»•i hoáº·c khÃ´i phá»¥c khi quay láº¡i. Há»£p Ä‘á»“ng ngá»¯ cáº£nh Ä‘Æ°á»£c khai bÃ¡o theo tá»«ng quan há»‡ Ä‘iá»u hÆ°á»›ng, khÃ´ng truyá»n toÃ n bá»™ state cá»§a mÃ n cha má»™t cÃ¡ch mÃ¡y mÃ³c.

Khi di chuyá»ƒn A â†’ B â†’ C, há»‡ thá»‘ng pháº£i xÃ¡c Ä‘á»‹nh:
- Context nÃ o Ä‘Æ°á»£c káº¿ thá»«a, tham sá»‘ nÃ o báº¯t buá»™c, thÃ´ng tin nÃ o chá»‰ thuá»™c mÃ n hiá»‡n táº¡i.
- Tráº¡ng thÃ¡i nÃ o cáº§n giá»¯ láº¡i khi quay vá».
- CÃ¡ch xá»­ lÃ½ khi má»Ÿ mÃ n con tá»« nhiá»u nguá»“n khÃ¡c nhau.
- CÃ¡ch xá»­ lÃ½ khi context thiáº¿u, khÃ´ng há»£p lá»‡ hoáº·c Ä‘Ã£ thay Ä‘á»•i.

### Quy táº¯c thanh Ä‘iá»u hÆ°á»›ng chÃ­nh (Main Navigation)

Thanh Ä‘iá»u hÆ°á»›ng chÃ­nh chá»‰ chá»©a nhá»¯ng mÃ n hÃ¬nh Ä‘Æ°á»£c xÃ¡c Ä‘á»‹nh rÃµ lÃ  **Ä‘iá»ƒm vÃ o nghiá»‡p vá»¥ cáº¥p chÃ­nh** (`isMainEntry`). KhÃ´ng Ä‘Æ°a mÃ n hÃ¬nh vÃ o menu chÃ­nh chá»‰ vÃ¬:

- CÃ³ route riÃªng.
- CÃ³ file SPEC riÃªng.
- CÃ³ component riÃªng.
- ÄÆ°á»£c Ä‘Äƒng kÃ½ trong router.
- CÃ³ thá»ƒ má»Ÿ trá»±c tiáº¿p báº±ng URL.
- CÃ³ button liÃªn káº¿t tá»« má»™t mÃ n hÃ¬nh khÃ¡c.

MÃ n hÃ¬nh con á»Ÿ báº¥t ká»³ Ä‘á»™ sÃ¢u nÃ o pháº£i Ä‘Æ°á»£c truy cáº­p theo luá»“ng nghiá»‡p vá»¥ phÃ¹ há»£p (button, link, tab, báº£ng dá»¯ liá»‡u hoáº·c thao tÃ¡c trÃªn má»™t Ä‘á»‘i tÆ°á»£ng trÃªn mÃ n hÃ¬nh cha).

KhÃ´ng sá»­a lá»—i báº±ng cÃ¡ch áº©n menu thá»§ cÃ´ng, CSS hoáº·c Ä‘iá»u kiá»‡n táº¡m thá»i theo tá»«ng mÃ n. Pháº£i sá»­a nguá»“n cáº¥u hÃ¬nh vÃ  quy táº¯c táº¡o navigation.

### Metadata má»Ÿ rá»™ng (`ScreenRegistration`)

`ScreenRegistration` Ä‘Æ°á»£c bá»• sung cÃ¡c trÆ°á»ng sau Ä‘á»ƒ khai bÃ¡o nguá»“n chuáº©n cá»§a Ä‘iá»u hÆ°á»›ng:

| TrÆ°á»ng | Kiá»ƒu | Ã nghÄ©a |
|--------|------|---------|
| `parentScreen` | `string` | Screen ID cá»§a mÃ n hÃ¬nh cha trong cÃ¢y phÃ¢n cáº¥p (náº¿u lÃ  mÃ n con). |
| `isMainEntry` | `boolean` | ÄÃ¡nh dáº¥u mÃ n lÃ  Ä‘iá»ƒm vÃ o cáº¥p chÃ­nh, Ä‘Æ°á»£c phÃ©p hiá»ƒn thá»‹ trÃªn thanh Ä‘iá»u hÆ°á»›ng chÃ­nh. |
| `navigationRelationship` | `'hierarchy' \| 'cross-link'` | Loáº¡i quan há»‡ Ä‘iá»u hÆ°á»›ng: phÃ¢n cáº¥p chaâ€“con hay liÃªn káº¿t chÃ©o nghiá»‡p vá»¥. |
| `contextContract` | `ContextContract` | Há»£p Ä‘á»“ng ngá»¯ cáº£nh: `inherits` (context káº¿ thá»«a), `requiredParams` (tham sá»‘ báº¯t buá»™c), `restoreOnBack` (tráº¡ng thÃ¡i khÃ´i phá»¥c khi quay vá»). |

```typescript
export type ContextContract = {
    inherits?: string[];      // context key Ä‘Æ°á»£c káº¿ thá»«a tá»« mÃ n nguá»“n
    requiredParams?: string[]; // tham sá»‘ báº¯t buá»™c pháº£i cÃ³ trÆ°á»›c khi má»Ÿ
    restoreOnBack?: string[];  // tráº¡ng thÃ¡i cáº§n khÃ´i phá»¥c khi quay láº¡i mÃ n nguá»“n
};
```

### Verify gate

`node build/cli/verify-architecture.cjs`

Kiá»ƒm tra bá»• sung (xem workflow kiá»ƒm Ä‘á»‹nh): mÃ n con khÃ´ng xuáº¥t hiá»‡n trÃªn menu chÃ­nh, khÃ´ng cÃ³ vÃ²ng láº·p trong cÃ¢y phÃ¢n cáº¥p, chaâ€“con há»£p lá»‡, cross-link khÃ´ng bá»‹ hiá»ƒu nháº§m thÃ nh phÃ¢n cáº¥p, breadcrumb pháº£n Ã¡nh Ä‘Ãºng Ä‘Æ°á»ng dáº«n, back navigation khÃ´ng lÃ m máº¥t tráº¡ng thÃ¡i quan trá»ng.

`node build/cli/verify-navigation-tree.cjs`

Kiá»ƒm tra cáº¥p cáº¥u hÃ¬nh cÃ¢y Ä‘iá»u hÆ°á»›ng: mÃ n con khÃ´ng Ä‘Æ°á»£c lÃ  Ä‘iá»ƒm vÃ o cáº¥p chÃ­nh, khÃ´ng cÃ³ vÃ²ng láº·p parentScreen, cha pháº£i tá»“n táº¡i, navigationRelationship=hierarchy pháº£i Ä‘i kÃ¨m parentScreen, mÃ n thiáº¿u metadata Ä‘iá»u hÆ°á»›ng Ä‘Æ°á»£c Ä‘Ã¡nh dáº¥u cáº§n review.

