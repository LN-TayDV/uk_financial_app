<script lang="ts" setup>
import {computed, ref} from 'vue';
import {
    FORMULA_FULL_CATALOG,
    type FormulaCatalogEntry,
} from '@view/demo/001/a/pages/finance-formulas/data/finance-formula-full-catalog';
import {
    formulaEntryMatchesQuery,
    parseFormulaDesc,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-desc-parser';
import {
    formulaCatalogNoteVi,
    formulaIdentityLabel,
    formulaModuleLabelVi
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-i18n-vi';
import {resolveFormulaEquation} from '@view/demo/001/a/pages/finance-formulas/utils/formula-equation-resolve';
import FormulaListItem from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaListItem.vue';
import FormulaCatalogIdentity
    from '@view/demo/001/a/pages/finance-formulas/components/identity/FormulaCatalogIdentity.vue';

defineOptions({name: 'FormulaFullCatalogPanel'});

const props = defineProps<{
    onSelectFormula?: (entry: FormulaCatalogEntry) => void;
}>();

const search = ref('');
const moduleFilter = ref('ALL');
const apiOnly = ref(false);
const evaluateOnly = ref(false);
const selectedNum = ref<number | null>(null);

const moduleOptions = computed(() => {
    const mods = new Set(FORMULA_FULL_CATALOG.map((e) => e.module));
    return [
        {code: 'ALL', name: 'Tất cả module'},
        ...Array.from(mods)
            .sort()
            .map((mod) => ({code: mod, name: formulaModuleLabelVi(mod)})),
    ];
});

const filtered = computed(() => {
    const q = search.value.trim();
    return FORMULA_FULL_CATALOG.filter((e) => {
        if (moduleFilter.value !== 'ALL' && e.module !== moduleFilter.value) return false;
        if (apiOnly.value && !e.hasApi) return false;
        if (evaluateOnly.value && !e.hasEvaluate) return false;
        if (!q) return true;
        return formulaEntryMatchesQuery(e, q) || e.module.toLowerCase().includes(q.toLowerCase());
    });
});

const selectedEntry = computed(() =>
    selectedNum.value != null
        ? FORMULA_FULL_CATALOG.find((e) => e.num === selectedNum.value) ?? null
        : null,
);

const selectedParsed = computed(() =>
    selectedEntry.value ? parseFormulaDesc(selectedEntry.value.desc) : null,
);

const selectedIdentity = computed(() => {
    if (!selectedEntry.value || !selectedParsed.value) return null;
    return formulaIdentityLabel(
        selectedEntry.value.num,
        selectedParsed.value.title,
        selectedEntry.value.desc,
    );
});

const selectedEquation = computed(() =>
    selectedEntry.value ? resolveFormulaEquation(selectedEntry.value.num, selectedEntry.value.desc) : null,
);

const selectedNoteVi = computed(() =>
    selectedEntry.value
        ? formulaCatalogNoteVi(selectedEntry.value.num, selectedParsed.value?.note ?? null)
        : null,
);

const hasActiveFilters = computed(
    () =>
        search.value.trim() !== '' ||
        moduleFilter.value !== 'ALL' ||
        apiOnly.value ||
        evaluateOnly.value,
);

const isClickable = (entry: FormulaCatalogEntry) => entry.hasApi || entry.hasEvaluate;

const selectEntry = (entry: FormulaCatalogEntry) => {
    selectedNum.value = entry.num;
};

const openSelected = () => {
    if (selectedEntry.value && isClickable(selectedEntry.value) && props.onSelectFormula) {
        props.onSelectFormula(selectedEntry.value);
    }
};

const clearFilters = () => {
    search.value = '';
    moduleFilter.value = 'ALL';
    apiOnly.value = false;
    evaluateOnly.value = false;
};
</script>

<template>
    <!-- L-SPLIT-SCROLL: hai cột cùng hàng; mỗi cột một scrollbar độc lập -->
    <div class="fin-calc fin-calc--catalog fin-calc__panel-shell">
        <app-master-detail-layout
            :master-width="400"
            class="catalog-fin-layout__frame fin-calc__panel-split fin-calc__catalog-layout fin-calc__workspace-pair"
        >
            <template #master>
                <div
                    class="fin-calc__workspace-col-head fin-calc__panel-master-toolbar fin-calc__catalog-master-head"
                >
                    <div class="fin-calc__master-search fin-calc__master-search--compact">
                        <nts-text-editor
                            v-model="search"
                            name="CatalogSearch"
                            placeholder="Tìm #, tên, công thức…"
                        />
                    </div>
                    <div class="fin-calc__catalog-filter-bar">
                        <nts-combo-box
                            v-model="moduleFilter"
                            :drop-down-attached-to-body="true"
                            :options="moduleOptions"
                            :width="168"
                            options-text="name"
                            options-value="code"
                        />
                        <nts-checkbox v-model="apiOnly" text="Có API"/>
                        <nts-checkbox v-model="evaluateOnly" text="Cho phép tính"/>
                        <button
                            v-if="hasActiveFilters"
                            class="fin-calc__catalog-clear"
                            type="button"
                            @click="clearFilters"
                        >
                            Xóa lọc
                        </button>
                    </div>
                </div>
                <div class="fin-calc__workspace-col-scroll fin-calc__catalog-master-scroll">
                    <ul
                        aria-label="Danh sách công thức catalog"
                        class="app-master-detail__list fin-calc__master-list fin-calc__catalog-master-list"
                        role="listbox"
                    >
                        <FormulaListItem
                            v-for="entry in filtered"
                            :key="entry.num"
                            :active="selectedNum === entry.num"
                            :entry="entry"
                            @select="selectEntry(entry)"
                        />
                    </ul>
                </div>
            </template>

            <section
                v-if="selectedEntry && selectedParsed && selectedIdentity"
                class="app-master-detail__detail-prose fin-calc__panel-detail fin-calc__workspace-col-body fin-calc__detail--catalog-preview"
            >
                <div class="fin-calc__workspace-col-scroll fin-calc__catalog-detail-scroll">
                    <header class="fin-calc__catalog-preview-head">
                        <FormulaCatalogIdentity
                            :equation="selectedEquation"
                            :identity="selectedIdentity"
                            equation-variant="head"
                            layout="detail-head"
                        />
                    </header>

                    <p v-if="selectedNoteVi" class="fin-calc__catalog-note">{{ selectedNoteVi }}</p>

                    <div class="fin-calc__catalog-preview-actions">
                        <button
                            v-if="isClickable(selectedEntry)"
                            class="demo-btn proceed fin-calc__calc-btn"
                            type="button"
                            @click="openSelected"
                        >
                            MềEmáy tính
                        </button>
                        <p v-else class="fin-calc__message fin-calc__message--warn">
                            Công thức dự trữ  Echưa có máy tính hay REST demo.
                        </p>
                    </div>
                </div>
            </section>

            <section
                v-else
                class="app-master-detail__detail-prose fin-calc__panel-detail fin-calc__workspace-col-body fin-calc__empty"
            >
                <div class="fin-calc__workspace-col-scroll">
                    ↁEChọn công thức
                </div>
            </section>
        </app-master-detail-layout>
    </div>
</template>
