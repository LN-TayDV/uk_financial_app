<script lang="ts" setup>
/**
 * HÆ°á»›ng dáº«n thao tÃ¡c â€Etriá»ƒn khai Vue (tÆ°Æ¡ng Ä‘Æ°Æ¡ng userguide-jquery-ext)
 */
import {computed, onBeforeUnmount, onMounted, ref} from 'vue';

defineOptions({name: 'NtsUserGuide'});

const props = withDefaults(
    defineProps<{
        target?: string;
        direction?: 'left' | 'right' | 'top' | 'bottom';
    }>(),
    {
        target: '',
        direction: 'bottom',
    },
);

const visible = ref(false);
const rootRef = ref<any>(null);

const reverseDirection = computed(() => {
    const map: Record<string, string> = {left: 'right', right: 'left', top: 'bottom', bottom: 'top'};
    return map[props.direction] ?? props.direction;
});

function getTargetRect(selector: string): DOMRect | null {
    if (!selector) return null;
    return document.querySelector(selector)?.getBoundingClientRect() ?? null;
}

function layoutGuide(): void {
    const el = rootRef.value;
    if (!el || !visible.value) return;
    const targetRect = getTargetRect(props.target);
    if (!targetRect) return;

    const overlay = el.querySelector('.userguide-overlay') as HTMLElement | null;
    if (overlay) {
        overlay.className = `userguide-overlay overlay-${props.direction}`;
        if (props.direction === 'left') {
            overlay.style.right = 'auto';
            overlay.style.width = `${targetRect.left}px`;
        } else if (props.direction === 'right') {
            overlay.style.left = `${targetRect.right}px`;
        } else if (props.direction === 'top') {
            overlay.style.height = `${targetRect.top}px`;
        } else if (props.direction === 'bottom') {
            overlay.style.top = `${targetRect.bottom}px`;
            overlay.style.height = `${window.innerHeight - targetRect.bottom}px`;
        }
    }

    el.querySelectorAll('.userguide-box').forEach((boxEl: any) => {
        const box = boxEl as any;
        const tSel = box.dataset.target || props.target;
        const rect = getTargetRect(tSel);
        if (!rect) return;
        const dir = box.dataset.direction || props.direction;
        const margin = Number(box.dataset.margin ?? 20);
        if (dir === 'bottom') {
            box.style.top = `${rect.bottom + margin}px`;
            box.style.left = `${rect.left}px`;
        } else if (dir === 'top') {
            box.style.top = `${rect.top - box.offsetHeight - margin}px`;
            box.style.left = `${rect.left}px`;
        } else if (dir === 'left') {
            box.style.top = `${rect.top}px`;
            box.style.left = `${rect.left - box.offsetWidth - margin}px`;
        } else if (dir === 'right') {
            box.style.top = `${rect.top}px`;
            box.style.left = `${rect.right + margin}px`;
        }
    });
}

function onGlobalDismiss(): void {
    hide();
}

function show(): void {
    visible.value = true;
    layoutGuide();
}

function hide(): void {
    visible.value = false;
}

onMounted(() => {
    document.documentElement.addEventListener('mouseup', onGlobalDismiss);
    document.documentElement.addEventListener('keypress', onGlobalDismiss);
});

onBeforeUnmount(() => {
    document.documentElement.removeEventListener('mouseup', onGlobalDismiss);
    document.documentElement.removeEventListener('keypress', onGlobalDismiss);
});

defineExpose({
    show,
    hide,
    toggle: () => (visible.value ? hide() : show()),
    destroy: hide,
    isShow: () => visible.value,
});
</script>

<template>
    <Teleport to="body">
        <div
            v-show="visible"
            ref="rootRef"
            :data-direction="direction"
            :data-target="target"
            class="ntsUserGuide"
        >
            <div :class="`overlay-${direction}`" class="userguide-overlay"/>
            <slot/>
        </div>
    </Teleport>
</template>
