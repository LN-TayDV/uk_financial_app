<script lang="ts" setup>
/**
 * wiget-ko-ext `widget-content` â€Eresize/iframe/scroll/lÆ°u chiá»u cao
 */
import {nextTick, onMounted, onUnmounted, ref, watch} from 'vue';
import {loadWidgetHeight, writeWidgetSize} from './widget-storage';

defineOptions({name: 'NtsWidgetContent'});

const props = withDefaults(
    defineProps<{
        /** GiÃ¡ trá»Ebinding widget-content = minHeight */
        minHeight?: number;
        /** allBindings default */
        defaultHeight?: number;
        src?: string;
        resizable?: boolean;
        /** cpg-002 v.v. â€E.widget-fixed (khÃ´ng handle resize) */
        fixed?: boolean;
        /** viewModel.widget â€Ekey WIDGET_SIZE */
        widgetId?: string;
    }>(),
    {resizable: true, fixed: false},
);

const rootRef = ref<any>(null);
const scrollRef = ref<any>(null);

let resizing = false;
let startY = 0;
let startH = 0;

const canResize = () => props.resizable && !props.fixed && !props.src;

function triggerWgResize() {
    const el = rootRef.value;
    if (!el) return;
    el.dispatchEvent(new CustomEvent('wg.resize', {bubbles: true}));
    updateScrollState();
}

function applySize() {
    const el = rootRef.value;
    if (!el) return;

    if (props.minHeight != null) {
        el.style.minHeight = `${props.minHeight}px`;
    } else {
        el.style.minHeight = '';
    }

    if (props.widgetId) {
        const saved = loadWidgetHeight(props.widgetId);
        if (saved?.set && saved.value) {
            el.style.maxHeight = '';
            el.style.height = saved.value;
            return;
        }
    }

    if (props.defaultHeight != null) {
        el.style.height = `${props.defaultHeight}px`;
        el.style.maxHeight = `${props.defaultHeight}px`;
    }
}

function updateScrollState() {
    const el = rootRef.value;
    const scr = scrollRef.value;
    const ctn = el?.closest('.widget-container');
    if (!ctn) return;
    if (scr && scr.offsetHeight < scr.scrollHeight) {
        ctn.classList.add('has-scroll');
    } else {
        ctn.classList.remove('has-scroll');
    }
}

function persistHeight() {
    if (!props.widgetId || !rootRef.value) return;
    writeWidgetSize(props.widgetId, {
        set: true,
        value: `${rootRef.value.offsetHeight}px`,
    });
}

function onResizeStart(e: MouseEvent) {
    const el = rootRef.value;
    if (!el || !canResize()) return;
    resizing = true;
    startY = e.clientY;
    startH = el.offsetHeight;
    el.style.maxHeight = '';
    document.addEventListener('mousemove', onResizeMove);
    document.addEventListener('mouseup', onResizeEnd);
    e.preventDefault();
}

function onResizeMove(e: MouseEvent) {
    if (!resizing || !rootRef.value) return;
    const min = props.minHeight ?? 40;
    const h = Math.max(min, startH + (e.clientY - startY));
    rootRef.value.style.height = `${h}px`;
    triggerWgResize();
}

function onResizeEnd() {
    if (resizing) persistHeight();
    resizing = false;
    document.removeEventListener('mousemove', onResizeMove);
    document.removeEventListener('mouseup', onResizeEnd);
    triggerWgResize();
}

/** Legacy â€Edblclick handle toggle chiá»u cao Ä‘Ã£ lÆ°u */
function onHandleDblClick() {
    const el = rootRef.value;
    if (!el || !props.widgetId) return;
    const fx = el.style.height;
    const saved = loadWidgetHeight(props.widgetId);
    const value = saved?.value ?? '';

    if (fx) {
        el.style.height = '';
        writeWidgetSize(props.widgetId, {set: false, value});
    } else if (value) {
        el.style.height = value;
        writeWidgetSize(props.widgetId, {set: true, value});
    }
    triggerWgResize();
}

onMounted(() => {
    applySize();
    nextTick(triggerWgResize);
});

watch(
    () => [props.minHeight, props.defaultHeight, props.widgetId],
    () => {
        applySize();
        nextTick(triggerWgResize);
    },
);

onUnmounted(onResizeEnd);
</script>

<template>
    <div
        ref="rootRef"
        :class="{ 'widget-fixed': fixed, 'ui-resizable': canResize() }"
        class="widget-content"
    >
        <iframe v-if="src" :src="src"/>
        <div v-else ref="scrollRef">
            <slot/>
        </div>
        <div
            v-if="canResize()"
            class="ui-resizable-s"
            @dblclick="onHandleDblClick"
            @mousedown="onResizeStart"
        />
    </div>
</template>
