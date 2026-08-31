<script lang="ts" setup>
import {computed, ref, watch} from 'vue';
import {
    pathGroupListLabel,
    pathListLabel,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-list-labels';
import FormulaPathPyramidView
    from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaPathPyramidView.vue';
import FormulaPathStepModal from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaPathStepModal.vue';
import FormulaIdentityBlock from '@view/demo/001/a/pages/finance-formulas/components/identity/FormulaIdentityBlock.vue';
import {
    CALCULATION_PATH_GROUPS,
    CALCULATION_PATHS,
    type CalculationPathDef,
} from '@view/demo/001/a/pages/finance-formulas/data/formula-calculation-paths';
import {enrichPathSteps} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-flow';
import {calculatorTabForFormula} from '@view/demo/001/a/pages/finance-formulas/utils/formula-calculator-routing';

defineOptions({name: 'FormulaCalculationPathsPanel'});

const props = defineProps<{
    onOpenFormula?: (formulaNumber: number) => void;
}>();

const activePathId = ref(CALCULATION_PATH_GROUPS[0]?.pathIds[0] ?? CALCULATION_PATHS[0]?.id ?? '');

const pathById = computed(() => new Map(CALCULATION_PATHS.map((p) => [p.id, p])));

const activePath = computed((): CalculationPathDef | undefined => pathById.value.get(activePathId.value));

const enrichedSteps = computed(() => (activePath.value ? enrichPathSteps(activePath.value) : []));

const sidebarGroups = computed(() =>
    CALCULATION_PATH_GROUPS.map((group) => ({
        ...group,
        paths: group.pathIds
            .map((id) => pathById.value.get(id))
            .filter((p): p is CalculationPathDef => p != null),
    })).filter((g) => g.paths.length > 0),
);

watch(
    sidebarGroups,
    (groups) => {
        const ids = new Set(groups.flatMap((g) => g.paths.map((p) => p.id)));
        if (!ids.has(activePathId.value) && groups[0]?.paths[0]) {
            activePathId.value = groups[0].paths[0].id;
        }
    },
    {immediate: true},
);

const modalOpen = ref(false);
const modalFormulaNum = ref<number | null>(null);

const modalStep = computed(() => {
    if (modalFormulaNum.value == null) return null;
    return enrichedSteps.value.find((s) => s.formulaNumber === modalFormulaNum.value) ?? null;
});

function selectPath(id: string) {
    activePathId.value = id;
}

function openFormulaDetail(num: number) {
    modalFormulaNum.value = num;
    modalOpen.value = true;
}

function canOpenInCalculator(num: number): boolean {
    return calculatorTabForFormula(num) != null;
}

function openCalculatorFromModal() {
    if (modalFormulaNum.value != null && canOpenInCalculator(modalFormulaNum.value)) {
        props.onOpenFormula?.(modalFormulaNum.value);
        modalOpen.value = false;
    }
}
</script>

<template>
    <div class="fin-calc fin-calc--paths fin-calc__panel-shell">
        <div class="fin-calc__panel-split fin-calc__paths-layout fin-calc__workspace-pair">
            <aside aria-label="Danh sách lộ trình" class="fin-calc__panel-master fin-calc__paths-sidebar">
                <div class="fin-calc__workspace-col-scroll fin-calc__panel-master-scroll fin-calc__paths-scroll">
                    <div
                        v-for="group in sidebarGroups"
                        :key="group.id"
                        class="fin-calc__paths-sidebar-group"
                    >
                        <h4 class="fin-calc__paths-sidebar-group-title">
                            {{ pathGroupListLabel(group.id, group.label) }}
                        </h4>
                        <ul
                            :aria-label="group.label"
                            class="app-master-detail__list fin-calc__paths-list"
                            role="listbox"
                        >
                            <li
                                v-for="path in group.paths"
                                :key="path.id"
                                :class="{'is-active': activePathId === path.id}"
                            >
                                <button
                                    :aria-selected="activePathId === path.id"
                                    :title="pathListLabel(path).title"
                                    class="app-master-detail__list-btn fin-calc__list-btn fin-calc__paths-list-btn"
                                    type="button"
                                    @click="selectPath(path.id)"
                                >
                                    <FormulaIdentityBlock
                                        :headline="pathListLabel(path).title"
                                        :vi="pathListLabel(path).note"
                                    />
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </aside>

            <main class="fin-calc__panel-detail fin-calc__paths-main fin-calc__workspace-col-body">
                <div class="fin-calc__workspace-col-scroll fin-calc__paths-pyramid-scroll">
                    <FormulaPathPyramidView
                        v-if="activePath"
                        :key="activePath.id"
                        :on-open-formula="openFormulaDetail"
                        :path="activePath"
                        :steps="enrichedSteps"
                    />
                    <p v-else class="fin-calc__paths-empty">Chọn lộ trình bên trái để xem sơ đồ IN → OUT.</p>
                </div>
            </main>
        </div>

        <FormulaPathStepModal
            v-model="modalOpen"
            :can-open-calculator="modalFormulaNum != null && canOpenInCalculator(modalFormulaNum)"
            :step="modalStep"
            @open-calculator="openCalculatorFromModal"
        />
    </div>
</template>
