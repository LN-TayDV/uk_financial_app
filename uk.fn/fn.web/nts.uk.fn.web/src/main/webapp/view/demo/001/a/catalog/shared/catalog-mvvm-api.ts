/**
 * Catalog — MVVM / @Bean（MVVM Dev Guide 用データ）
 */

/** Intro — đọc trước khi code */
export const MVVM_GUIDE_LEAD =
    'Mỗi màn hình UK Vue gồm View (index.vue) và ViewModel (*.vm.ts). ' +
    'Decorator @Bean đăng ký routing, title, constraint; runtime giữ VM qua getModel(screenId). ' +
    'Logic, API, modal viết trong *.vm.ts — template chỉ bind vm.* và gọi vm.method().';

/** 3 bước tạo màn mới */
export const MVVM_QUICK_START_STEPS = [
    {
        step: '1',
        title: 'Tạo folder',
        desc: 'view/{module}/{screenId}/{a|b}/ — mỗi folder một @Bean',
        code: `view/ffr/001/a/
  index.vue
  ffr001.a.vm.ts
  ffr001.a.style.css   ← tuỳ chọn`,
    },
    {
        step: '2',
        title: 'Viết ViewModel',
        desc: '@Bean + ScreenModel — ref, init/mount/destroy, ntsModal',
        code: `@Bean({ screenId: 'FFR001_A', path: 'ffr/001/a', layout: { screenTitle: '…' } })
export class Ffr001A extends ScreenModel {
  readonly field = ref('');
  init() {}
  mount() { /* API */ }
  destroy() { /* cleanup */ }
}`,
    },
    {
        step: '3',
        title: 'Viết View + sync type',
        desc: 'getModel + setupView (hub); chạy sync sau khi sửa @Bean',
        code: `const vm = getModel('FFR001_A');
vm.setupView();   // hub/catalog — bỏ qua nếu màn đơn giản

<nts-text-editor v-model="vm.field" />`,
    },
] as const;

/** Chọn pattern theo loại màn */
export const MVVM_SCREEN_TYPE_ROWS = [
    {
        type: 'Màn chính',
        bean: 'ScreenModel',
        registerOnly: 'Không',
        indexVue: 'getModel() — có thể bỏ setupView() nếu không provide/inject',
        example: 'ffr/001/a',
    },
    {
        type: 'Modal popup',
        bean: 'ScreenModal<P, R>',
        registerOnly: 'Bắt buộc true',
        indexVue: 'Runtime gọi setupView() mỗi lần mở — không viết tay trong index.vue',
        example: 'ffr/001/b',
    },
    {
        type: 'Hub / Catalog',
        bean: 'ScreenModel + provide/inject',
        registerOnly: 'Không',
        indexVue: 'getModel() + vm.setupView() mỗi lần mount',
        example: 'demo/001/a',
    },
] as const;

/** Routing — ProgramsManager + @Bean (không khai báo programId trong @Bean) */
export const MVVM_ROUTING_ROWS = [
    {
        source: 'ProgramsManager.java',
        defines: 'programId, pPath (/view/...), webAppId (fn/com/at)',
        when: 'Màn có trên menu — click program, mega-nav',
        example: 'FFR001A → /view/ffr/001/a (fn)',
    },
    {
        source: '@Bean (*.vm.ts)',
        defines: 'path, screenId, layout, registerOnly',
        when: 'Mọi màn + modal — sync suy webAppId từ WAR chứa file',
        example: 'uk.fn/.../ffr/001/b → fn, registerOnly',
    },
    {
        source: 'npm run uk -- sync',
        defines: 'routing-graph.generated.ts → screenRoutingCatalog',
        when: 'Merge 2 nguồn — runtime tra Singleton khi navigate/modal',
        example: 'FFR001_A ↔ FFR001A, webAppId: fn',
    },
] as const;

export const MVVM_ROUTING_FLOW = `User click menu / đổi URL / ntsModal(path)
        │
        ▼
screenRoutingCatalog (sync: ProgramsManager + @Bean)
        │
        ├─ programId / pPath  → màn menu, có thể chuyển fn↔com↔at
        ├─ view path          → soft-nav trong cùng webApp
        └─ registerOnly path  → ntsModal only (không vào URL)

@Bean không gõ webAppId — đặt file đúng WAR:
  uk.fn  → fn   |   uk.com → com   |   uk.at → at`;

/** Cây thư mục + vai trò file */
export const MVVM_FOLDER_TREE = `view/{module}/{screen}/{id}/
  index.vue           ← View: template, v-model, i18n(), @click="vm.fn()"
  {base}.vm.ts        ← ViewModel: @Bean, ref, lifecycle, ntsModal
  {base}.style.css    ← CSS riêng màn (không copy platform CSS)
  *.service.ts        ← API (tuỳ chọn)`;

/** index.vue — View tối thiểu */
export const MVVM_INDEX_VUE_USAGE = `<!-- view/ffr/001/a/index.vue -->
<script setup lang="ts">
const vm = getModel('FFR001_A');
// Hub / catalog / provide-inject: gọi mỗi lần mount
vm.setupView();
</script>

<template>
  <app-page-layout>
    <nts-form-label text="Tuổi nghỉ hưu" constraint="RetirementAge" />
    <nts-number-editor
        v-model="vm.retirementAge"
        name="Tuổi nghỉ hưu"
        constraint="RetirementAge"
    />
    <button type="button" class="yes" @click="vm.openDialog()">
      {{ i18n('FFR001_1') }}
    </button>
  </app-page-layout>
</template>

<style src="./ffr001.a.style.css"></style>`;

/** *.vm.ts — ScreenModel chính */
export const MVVM_VM_TS_USAGE = `// view/ffr/001/a/ffr001.a.vm.ts
import { Bean, defineConstraints, ntsModal, ScreenModel } from '@common/screen';
import { ref } from 'vue';

export const FFR001_CONSTRAINTS = defineConstraints({
    RetirementAge: 'application.domain.primitive.RetirementAge',
});

@Bean({
    screenId: 'FFR001_A',
    path: 'ffr/001/a',
    layout: { screenTitle: 'FFR 001 — A' },
    constraints: FFR001_CONSTRAINTS,
})
export class Ffr001A extends ScreenModel {
    readonly retirementAge = ref<number | null>(null);

    init(): void {
        // constraints đã load — template: constraint="RetirementAge"
    }

    mount(): void {
        // API fetch, grid init
    }

    destroy(): void {
        // cleanup listeners / popup
    }

    openDialog(): void {
        ntsModal('ffr/001/b', { name: 'sample' }).onClosed((data) => {
            if (data?.amount != null) this.retirementAge.value = data.amount;
        });
    }
}`;

/** ScreenModal — modal khuyến nghị */
export const MVVM_SCREEN_MODAL_USAGE = `// view/ffr/001/b/ffr001.b.vm.ts
import { Bean, ScreenModal } from '@common/screen';
import { ref } from 'vue';

export type Ffr001BDialogParams = { name?: string };
export type Ffr001BDialogResult = { amount: number | null };

@Bean({
    screenId: 'FFR001_B',
    path: 'ffr/001/b',
    layout: { screenTitle: 'FFR 001 — B' },
    registerOnly: true,
})
export class Ffr001B extends ScreenModal<Ffr001BDialogParams, Ffr001BDialogResult> {
    readonly amount = ref<number | null>(null);

    closeDialog(): void {
        this.closeWith({ amount: this.amount.value });
    }

    cancelDialog(): void {
        this.cancelModal();
    }
}`;

/** setupView — catalog / provide hub */
export const MVVM_SETUP_VIEW_USAGE = `// index.vue — hub/catalog (bắt buộc sau getModel)
const vm = getModel('DEMO001_A');
vm.setupView();

// demo001.a.vm.ts — override setupView()
setupView(): void {
    provideCatalogContext(this.catalogContext);
    provideCatalogNavigate(this.onNavSelect.bind(this));
    reprovideDemoCatalogState();
}

// Modal registerOnly — KHÔNG gọi trong index.vue
// ScreenLifecycleHost + ScreenModal.setupView() tự bind params/close mỗi lần mở`;

/** vmModel / vmReadonly / getVmRaw */
export const MVVM_BINDING_API_USAGE = `// index.vue — script
const vm = getModel('DEMO001_A');
vm.setupView();

// Truyền ref xuống child (v-model prop)
const finLayoutModalOpen = vmModel(vm, 'finLayoutModalOpen');

// Prop readonly / v-if
const finLayoutModalNavId = vmReadonly(() => vm.finLayoutModalNavId);

// Template ref callback — cần raw VM instance
import { getVmRaw } from '@common/screen';
const bindWorkspaceRef = (el: unknown) => {
    getVmRaw(vm).workspaceRef = el;
};`;

/** defineConstraints — SimpleName → domain FQCN; mount gọi applyConstraints */
export const MVVM_CONSTRAINTS_USAGE = `import { defineConstraints } from '@common/screen';

export const MY_CONSTRAINTS = defineConstraints({
    RetirementAge: 'application.domain.primitive.RetirementAge',
    Year: 'nts.arc.time.calendar.Year',
});

@Bean({ constraints: MY_CONSTRAINTS, /* ... */ })
export class MyScreen extends ScreenModel {}

// mountScreenView tự applyConstraints → view-context
// Template: constraint="RetirementAge"`;

/** Global IDE API — không import trong index.vue */
export const MVVM_GLOBALS_NOTE = `Các hàm global (khai báo trong config/screen-globals.d.ts — không cần import trong index.vue):
  getModel(screenId)   — lấy VM của màn (gõ screenId đúng sau npm run uk -- sync)
  vmModel(vm, key)     — truyền ref xuống component con qua v-model
  vmReadonly(() => x)  — đọc giá trị VM cho prop / v-if (con không sửa được)
  i18n('MSG_ID', ...)  — nhãn / thông báo đa ngôn ngữ

Import từ @common/screen trong *.vm.ts khi cần:
  getVmRaw, vmModel, vmReadonly, ntsModal, ScreenModal, defineConstraints, resetRefs`;

/** Lệnh dev hàng ngày */
export const MVVM_DEV_COMMANDS = `# Từ repo root hoặc uk.vue/src/main/webapp
npm run uk -- sync          # sau sửa @Bean → cập nhật screen-bean-ids.d.ts
npm run dev -- ffr/001      # HMR một module
npm run check               # TypeScript + cấu trúc
npm run vite:common         # rebuild common.bundle.css/js (sửa vue-ui theme)

# screen-runtime (platform)
node build/cli/run-runtime-tests.cjs`;

/** Mục lục trang Dev Guide */
export const MVVM_GUIDE_SECTIONS = [
    {id: 'quick-start', label: 'Bắt đầu nhanh'},
    {id: 'routing', label: 'Routing (PM + @Bean)'},
    {id: 'screen-types', label: 'Loại màn hình'},
    {id: 'main-screen', label: 'Màn chính'},
    {id: 'modal', label: 'Modal popup'},
    {id: 'hub', label: 'Hub / setupView'},
    {id: 'binding', label: 'Binding API'},
    {id: 'constraints', label: 'Constraint'},
    {id: 'lifecycle', label: 'Lifecycle'},
    {id: 'errors', label: 'Lỗi thường gặp'},
    {id: 'anti-patterns', label: 'Nên / Không nên'},
    {id: 'commands', label: 'Lệnh dev'},
    {id: 'api-ref', label: 'Tra cứu API'},
    {id: 'references', label: 'Màn mẫu'},
] as const;

/** Runtime MVVM — folder screen-runtime (maintainer) */
export const MVVM_RUNTIME_LAYERS = `screen-runtime/src/mvvm/
  registration/   @Bean, registry, bootstrap
  view-model/     ScreenModel, ScreenModal, getModel
  view/loaders/   load index.vue
  shell/          mountScreen, initCommon
  lifecycle/      init → mount → destroy
  constraints/    defineConstraints → applyConstraints → constraint="SimpleName"
  assets/         cache CSS/JS/VM

Presentation: layout/ (shell UI), dialog/ (ntsModal)
Platform: url/ (routing), navigation/ (soft nav)`;

export interface MvvmApiRow {
    api: string;
    layer: 'View (index.vue)' | 'ViewModel (*.vm.ts)' | '@common/screen' | 'Build / CI';
    when: string;
    avoid?: string;
}

/** Bảng tra cứu API */
export const MVVM_API_ROWS: MvvmApiRow[] = [
    {
        api: 'getModel(screenId)',
        layer: 'View (index.vue)',
        when: 'Lấy VM của màn để bind template và gọi method',
        avoid: 'Dùng getBean (cũ); viết logic nghiệp vụ trong index.vue',
    },
    {
        api: 'v-model="vm.field"',
        layer: 'View (index.vue)',
        when: 'Gắn input/control với dữ liệu ref trên VM',
        avoid: 'Tạo ref form chính trong index.vue thay vì *.vm.ts',
    },
    {
        api: 'vmModel(vm, key)',
        layer: 'View (index.vue)',
        when: 'Component con cần prop v-model hai chiều từ field VM',
        avoid: 'Truyền vm.field trực tiếp khi con cần WritableComputed',
    },
    {
        api: 'vmReadonly(() => vm.x)',
        layer: 'View (index.vue)',
        when: 'Chỉ đọc giá trị VM cho prop hoặc v-if',
    },
    {
        api: 'i18n(id, ...params)',
        layer: 'View (index.vue)',
        when: 'Hiển thị nhãn / message theo resource ID',
    },
    {
        api: 'vm.setupView()',
        layer: 'View (index.vue)',
        when: 'Màn hub/catalog dùng provide/inject; modal cần bind lại context mỗi lần mở',
        avoid: 'Bỏ qua trên modal — lần mở thứ 2 inject có thể sai',
    },
    {
        api: '@Bean({ screenId, path, layout, constraints, registerOnly })',
        layer: 'ViewModel (*.vm.ts)',
        when: 'Đăng ký màn với hệ thống (routing, title, constraint)',
    },
    {
        api: 'ScreenModel',
        layer: 'ViewModel (*.vm.ts)',
        when: 'Màn chính — có init / mount / destroy',
    },
    {
        api: 'ScreenModal<TParams, TResult>',
        layer: 'ViewModel (*.vm.ts)',
        when: 'Màn popup — tự reset dữ liệu khi mở lại, trả kết quả qua closeWith',
        avoid: 'Lưu useScreenModal() vào field class',
    },
    {
        api: 'defineConstraints({ ... })',
        layer: 'ViewModel (*.vm.ts)',
        when: 'Load ràng buộc từ BE → constraint="SimpleName" trên control',
    },
    {
        api: 'navigateToProgramId(programId)',
        layer: '@common/screen',
        when: 'Click menu — tra ProgramsManager + webAppId, chuyển app nếu cần',
    },
    {
        api: 'navigateToViewPath(path)',
        layer: '@common/screen',
        when: 'Soft-nav trong cùng webApp; khác app → navigateToApp tự động',
    },
    {
        api: 'ntsModal(path, params).onClosed(cb)',
        layer: 'ViewModel (*.vm.ts)',
        when: 'Màn cha mở popup và nhận dữ liệu khi đóng',
    },
    {
        api: 'resetRefs / resetModalRefs',
        layer: '@common/screen',
        when: 'Modal không extends ScreenModal nhưng vẫn cần xóa state cũ',
    },
    {
        api: 'getVmRaw(vm)',
        layer: '@common/screen',
        when: 'Gán template ref (workspaceRef, gridRef, …) vào VM',
    },
    {
        api: 'npm run uk -- sync',
        layer: 'Build / CI',
        when: 'Sau thêm/sửa @Bean — cập nhật type cho getModel()',
    },
    {
        api: 'npm run check',
        layer: 'Build / CI',
        when: 'Trước khi commit/PR — kiểm tra lỗi TypeScript và cấu trúc',
    },
];

export interface ErrorGuardRow {
    step: string;
    what: string;
    finds: string;
}

/** Lỗi được phát hiện ở đâu — theo thứ tự từ code đến runtime */
export const MVVM_ERROR_GUARDS: ErrorGuardRow[] = [
    {
        step: '1 · Quy ước thư mục',
        what: '1 folder = 1 màn; logic trong *.vm.ts; index.vue chỉ giao diện',
        finds: 'Logic viết nhầm vào template; 2 @Bean trong cùng folder',
    },
    {
        step: '2 · TypeScript (sync)',
        what: 'npm run uk -- sync sinh screen-bean-ids.d.ts, global-components.d.ts',
        finds: 'Gõ sai screenId trong getModel(); trùng screenId; tag component sai',
    },
    {
        step: '3 · Build transform',
        what: 'Plugin tự chèn getModel, i18n; guard file style thiếu',
        finds: 'Quên inject global; import style không tồn tại',
    },
    {
        step: '4 · Verify / test',
        what: 'verify-architecture, npm run check, runtime test',
        finds: 'Modal thiếu registerOnly; cấu trúc plugin sai',
    },
    {
        step: '5 · Runtime',
        what: 'Trùng screenId throw ngay; modal gọi setupView mỗi lần mở',
        finds: 'Singleton giữ state cũ; registry xung đột',
    },
    {
        step: '6 · Lifecycle',
        what: 'init → mount → destroy; ScreenModal reset ref khi mở lại',
        finds: 'Modal lần 2 còn data cũ; listener không gỡ',
    },
];

/** @deprecated MVVM_ERROR_GUARDS の旧名 — 互換用 */
export const MVVM_RISK_LAYERS = MVVM_ERROR_GUARDS.map((row) => ({
    layer: row.step,
    mechanism: row.what,
    catches: row.finds,
}));

export const MVVM_ANTI_PATTERNS = [
    {
        bad: 'Tạo ref form và gọi API trong index.vue',
        good: 'Đặt state + API trong *.vm.ts; index.vue chỉ bind và gọi vm.xxx()',
    },
    {
        bad: 'Import thủ công getModel trong index.vue (codegen đã inject)',
        good: 'Viết getModel(\'SCREEN_ID\') — plugin tự thêm import; chạy sync để có type',
    },
    {
        bad: 'Lưu useScreenModal() vào field của class modal',
        good: 'extends ScreenModal, hoặc gọi setupView() mỗi lần mount',
    },
    {
        bad: 'Modal @Bean thiếu registerOnly: true',
        good: 'Luôn thêm registerOnly: true cho màn popup',
    },
    {
        bad: 'Đặt 2 @Bean (cha + con) trong cùng folder',
        good: 'Modal ở folder riêng — ntsModal(\'module/screen/b\')',
    },
    {
        bad: 'Hub/catalog quên gọi setupView()',
        good: 'index.vue: vm.setupView() ngay sau getModel()',
    },
    {
        bad: 'Copy CSS platform vào *.style.css của từng màn',
        good: 'Platform dùng common.bundle.css; *.style.css chỉ style riêng màn',
    },
    {
        bad: 'Mỗi lần mở modal lại inject thêm thẻ link CSS',
        good: 'Để runtime tự cache — màn hình không gọi API cache thủ công',
    },
    {
        bad: 'Gọi getCachedScreenVm / loadScreenVm / ensureScreenStylesOnce trong *.vm.ts hoặc index.vue',
        good: 'Chỉ dùng ntsModal(), mountScreen(), initCommon() — cache chạy ngầm trong screen-runtime',
    },
];

export interface ScreenCacheLayerRow {
    tier: string;
    what: string;
    cache: string;
    avoid: string;
}

/** Cache tài nguyên màn hình */
export const SCREEN_CACHE_LAYERS: ScreenCacheLayerRow[] = [
    {
        tier: 'CSS platform',
        what: 'Theme, layout, shims dùng chung toàn app',
        cache: 'common.bundle.css — tải 1 lần, browser cache',
        avoid: 'Không copy vào *.style.css từng màn',
    },
    {
        tier: 'JS platform',
        what: 'vue-ui + @common/screen',
        cache: 'common.bundle.js qua import map',
        avoid: 'Import nts.uk.vue.web nặng trong *.vm.ts (làm Vite build chậm)',
    },
    {
        tier: 'CSS riêng màn',
        what: 'view/**/{id}.style.css — chỉ style của màn đó',
        cache: 'assets/{screenId}.css — runtime inject 1 lần khi ntsModal/mountScreen',
        avoid: 'Gộp CSS màn vào common.bundle',
    },
    {
        tier: 'JS riêng màn',
        what: 'index.vue + logic *.vm.ts',
        cache: 'assets/{screenId}.js; runtime cache VM khi mở modal lần 2+',
        avoid: '2 @Bean trùng screenId',
    },
    {
        tier: 'Build incremental',
        what: 'Chỉ build lại module thay đổi',
        cache: '.build-manifest.json + so sánh mtime',
        avoid: 'Bỏ qua rebuild khi common.bundle mới hơn dist module',
    },
    {
        tier: 'Khởi động session',
        what: 'initCommon / injectBaseStyles',
        cache: 'Vendor + inline base — inject 1 lần / session',
        avoid: 'Inject lại base.css khi common.bundle.css đã có',
    },
];

export const SCREEN_CACHE_USAGE = `// Màn hình chức năng — KHÔNG import / gọi API cache
// Cache chỉ chạy trong screen-runtime (loadScreenVm, ScreenDialog, initCommon)

// Màn hình chỉ cần:
import { ntsModal, mountScreen, initCommon } from '@common/screen';

// Mở modal — runtime tự cache CSS/JS/VM:
await ntsModal('ffr/001/b').open({ ... });

// HTML entry — runtime warmup platform bundle:
await initCommon();

// Runtime (nội bộ common, dev không viết tay):
// · VM đã load → không import lại SFC
// · CSS URL → một thẻ <link> / URL
// · JS prod → parse một lần / URL
// · @Bean đã register → bỏ qua import *.vm.ts trùng`;
