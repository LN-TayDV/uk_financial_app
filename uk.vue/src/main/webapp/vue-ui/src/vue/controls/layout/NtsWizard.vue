<script lang="ts" setup>
/**
 * TÆ°Æ¡ng Ä‘Æ°Æ¡ng wizard-ko-ext / wizard-jquery-ext (ntsWizard)
 * steps: chuá»—i CSS selector hoáº·c { content: '.step-1', label?: '...' }
 */
import {computed, nextTick, onMounted, ref, watch} from 'vue';
import {
    isWizardStepInRange,
    resolveWizardStepCount,
    stepContentSelector,
    stepSidebarLabel,
    type WizardStepInput,
} from './wizard-step-logic';

defineOptions({name: 'NtsWizard'});

export type {WizardStepDef, WizardStepInput} from './wizard-step-logic';

const props = withDefaults(
    defineProps<{
        modelValue?: number;
        steps?: WizardStepInput[];
    }>(),
    {modelValue: 0, steps: () => []},
);

const emit = defineEmits<{
    'update:modelValue': [index: number];
    change: [index: number];
}>();

const contentsRef = ref<HTMLElement | null>(null);
const contentsPanelCount = ref(0);

const active = computed({
    get: () => props.modelValue,
    set: (index: number) => {
        emit('update:modelValue', index);
        emit('change', index);
    },
});

const normalizedSteps = computed(() => props.steps ?? []);

const stepCount = computed(() =>
    resolveWizardStepCount(normalizedSteps.value, contentsPanelCount.value),
);

function measureContentsPanels(): void {
    contentsPanelCount.value = contentsRef.value?.children.length ?? 0;
}

/** KO update: chuyá»ƒn hiá»ƒn thá»‹ panel trong .contents (scoped query, khÃ´ng query root) */
function syncContentVisibility(): void {
    const contents = contentsRef.value;
    if (!contents) {
        return;
    }

    const index = active.value;
    const steps = normalizedSteps.value;

    if (steps.length > 0) {
        steps.forEach((step, stepIndex) => {
            const selector = stepContentSelector(step);
            contents.querySelectorAll(selector).forEach((node) => {
                node.classList.toggle('hidden', stepIndex !== index);
            });
        });
        return;
    }

    Array.from(contents.children).forEach((child, childIndex) => {
        child.classList.toggle('hidden', childIndex !== index);
    });
}

function setActive(index: number): void {
    if (!isWizardStepInRange(index, stepCount.value)) {
        return;
    }
    active.value = index;
    nextTick(syncContentVisibility);
}

const goto = (index: number) => setActive(index);

/** API legacy â€” tráº£ vá» modelValue, khÃ´ng Ä‘á»c DOM */
const getCurrentStep = (): number => active.value;

const begin = () => {
    setActive(0);
    return Promise.resolve(true);
};

const end = () => {
    setActive(Math.max(0, stepCount.value - 1));
    return Promise.resolve(true);
};

const next = () => {
    const current = active.value;
    if (current < 0) {
        return Promise.resolve(false);
    }
    if (current < stepCount.value - 1) {
        setActive(current + 1);
        return Promise.resolve(true);
    }
    return Promise.resolve(true);
};

const prev = () => {
    const current = active.value;
    if (current < 0) {
        return Promise.resolve(false);
    }
    if (current > 0) {
        setActive(current - 1);
        return Promise.resolve(true);
    }
    return Promise.resolve(true);
};

watch(
    () => [props.modelValue, props.steps] as const,
    () => nextTick(syncContentVisibility),
);

onMounted(() => {
    measureContentsPanels();
    nextTick(syncContentVisibility);
});

defineExpose({
    goto,
    getCurrentStep,
    begin,
    end,
    next,
    prev,
});
</script>

<template>
    <div class="cf nts-wizard">
        <div class="steps">
            <div v-if="$slots.header" class="header">
                <div v-if="$slots.icon" class="image">
                    <slot name="icon"/>
                </div>
                <div class="content">
                    <slot name="header"/>
                </div>
            </div>
            <div class="step-list">
                <div
                    v-for="(_, i) in stepCount"
                    :key="i"
                    :class="{current: active === i}"
                    class="step"
                    @click="goto(i)"
                >
                    <div :data-step="i + 1" class="step-icon"/>
                    <div class="content">
                        <slot :name="`step-${i}`">
                            <template v-if="normalizedSteps[i]">
                                {{ stepSidebarLabel(normalizedSteps[i]) }}
                            </template>
                        </slot>
                    </div>
                </div>
            </div>
        </div>
        <div ref="contentsRef" class="contents">
            <slot/>
        </div>
    </div>
</template>
