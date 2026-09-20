<script lang="ts" setup>
/** data-bind="ntsAccordion: { ... }" â€Eaccordion-ko-ext.ts 1:1ï¿½Eï¿½EQuery UI animationï¿½Eï¿½E*/
import {nextTick, onBeforeUnmount, onMounted, onUpdated, ref, watch} from 'vue';
import {type AccordionDomController, mountNtsAccordionDom} from './accordion-dom';
import {ensureAccordion} from './load-accordion';

defineOptions({name: 'NtsAccordion'});

const active = defineModel<number | false>('active', {default: false});

const props = withDefaults(
    defineProps<{
        animate?: boolean | Record<string, any>;
        collapsible?: boolean;
        event?: string;
        header?: string;
        heightStyle?: string;
        enable?: boolean;
        tabindex?: number;
    }>(),
    {
        animate: () => ({}),
        collapsible: true,
        event: 'click',
        header: '> li > :first-child,> :not(li):even',
        heightStyle: 'content',
        enable: true,
    },
);

const emit = defineEmits<{
    activate: [event: any, ui: any];
    create: [event: any, ui: any];
}>();

const rootRef = ref<any>(null);
let controller: AccordionDomController | null = null;
let skipNextRefresh = false;

function buildOptions() {
    return {
        active: active.value ?? false,
        animate: props.animate,
        collapsible: props.collapsible,
        event: props.event,
        header: props.header,
        heightStyle: props.heightStyle,
        enable: props.enable,
        onActiveChange: (idx: number | false) => {
            active.value = idx;
        },
        activate: (event: any, ui: any) => emit('activate', event as any, ui as any),
        create: (event: any, ui: any) => emit('create', event as any, ui as any),
    };
}

function prepareTabindex(el: HTMLElement) {
    if (typeof props.tabindex !== 'number') return;
    el.setAttribute('tabindex', String(props.tabindex));
}

function syncController(patch = false) {
    if (!rootRef.value) return;

    const opts = buildOptions();
    if (!controller) {
        prepareTabindex(rootRef.value);
        controller = mountNtsAccordionDom(rootRef.value, opts);
        skipNextRefresh = true;
    } else if (patch) {
        controller.update(opts);
    } else {
        controller.refresh();
    }
}

onMounted(() => {
    ensureAccordion()
        .then(() => nextTick())
        .then(() => syncController());
});

onUpdated(() => {
    if (skipNextRefresh) {
        skipNextRefresh = false;
        return;
    }
    void nextTick(() => syncController(false));
});

watch(
    () =>
        [
            active.value,
            props.animate,
            props.collapsible,
            props.event,
            props.heightStyle,
            props.enable,
            props.tabindex,
        ] as const,
    () => syncController(true),
);

onBeforeUnmount(() => {
    controller?.destroy();
    controller = null;
});
</script>

<template>
    <div ref="rootRef">
        <slot/>
    </div>
</template>
