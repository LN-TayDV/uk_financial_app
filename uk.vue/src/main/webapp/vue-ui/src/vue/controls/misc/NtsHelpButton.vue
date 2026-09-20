<script lang="ts" setup>
/**
 * Nï¿½t tr? giï¿½p popup ? port helpbutton-ko-ext (logic gi?ng KO)
 */
import {computed, getCurrentInstance, nextTick, onMounted, onUnmounted, ref, watch} from 'vue';
import {getMessage} from '../../composables/useI18n';
import {resolvePath} from '../../../request/navigate';
import {isNullOrUndefined} from '../../../util/object';
import {
    applyHelpButtonPopupPosition,
    calcHelpButtonTextWidth,
    measureHelpButtonPopupBox,
    parseHelpButtonPosition,
} from './helpbutton-position';
import {stabilizeHelpPopupLayout} from './helpbutton-popup-layout';

defineOptions({name: 'NtsHelpButton'});

const props = withDefaults(
    defineProps<{
        textId?: string;
        textParams?: string[];
        image?: string;
        popUpId?: string;
        position?: string;
        enable?: boolean;
    }>(),
    {position: 'bottom center', enable: true},
);

const open = ref(false);
const containerRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLElement | null>(null);
const popupRef = ref<HTMLElement | null>(null);
const caretRef = ref<HTMLElement | null>(null);
const contentRef = ref<HTMLElement | null>(null);

const instance = getCurrentInstance();

/** Cï¿½ bind prop tr?n vnode (t??ng ï¿½??ng KO _.has) */
const bindingHas = (key: string) => {
    const vnodeProps = instance?.vnode.props ?? {};
    return key in vnodeProps;
};

const positionConfig = computed(() => parseHelpButtonPosition(props.position));

const caretDirection = computed(() => positionConfig.value.caretDirection);

const isText = computed(
    () => !isNullOrUndefined(props.textId) || !isNullOrUndefined(props.textParams),
);

const helpText = computed(() => {
    if (props.textId) return getMessage(props.textId, props.textParams);
    return '';
});

const imageSrc = computed(() => {
    if (!bindingHas('image') || props.image == null) return '';
    return resolvePath(props.image);
});

const applyTextWidth = () => {
    const popup = popupRef.value;
    const content = contentRef.value;
    if (!popup || !isText.value) return;
    const text = content?.textContent ?? helpText.value ?? '';
    popup.style.width = `${calcHelpButtonTextWidth(text)}px`;
};

const waitPaint = () =>
    new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

const layoutPopup = async () => {
    await nextTick();

    const popup = popupRef.value;
    const trigger = triggerRef.value;
    if (!popup || !trigger || !open.value) return;

    const place = () =>
        applyHelpButtonPopupPosition(
            popup,
            trigger,
            caretRef.value,
            positionConfig.value,
        );

    await stabilizeHelpPopupLayout(
        place,
        () => measureHelpButtonPopupBox(popup),
        waitPaint,
    );
};

/** Click trigger ? ï¿½ang m? th? ï¿½ï¿½ng, khï¿½ng th? m? v? cï¿½n v? trï¿½ */
const onTriggerClick = async () => {
    if (!props.enable) return;
    if (open.value) {
        open.value = false;
        return;
    }
    open.value = true;
    applyTextWidth();
    await layoutPopup();
};

/** R?i chu?t kh?i trigger ? ï¿½ï¿½ng popup */
const onTriggerMouseLeave = () => {
    if (open.value) open.value = false;
};

/** Click ngo?i container ? ï¿½ï¿½ng popup */
const onHtmlClick = (event: MouseEvent) => {
    const container = containerRef.value;
    if (!container) return;
    if (container === event.target || container.contains(event.target as Node)) return;
    open.value = false;
};

/** G?n n?i dung #popUpId cï¿½ s?n v?o popup */
const mountPopUpContent = () => {
    if (!bindingHas('popUpId') || !props.popUpId) return;
    const popup = popupRef.value;
    const caret = caretRef.value;
    const el = document.getElementById(props.popUpId);
    if (!popup || !el || el.parentElement === popup) return;
    if (caret) caret.after(el);
    else popup.appendChild(el);
};

onMounted(() => {
    applyTextWidth();
    mountPopUpContent();
    document.documentElement.addEventListener('click', onHtmlClick);
});

onUnmounted(() => {
    document.documentElement.removeEventListener('click', onHtmlClick);
});

watch(
    () => props.position,
    () => {
        if (open.value) void layoutPopup();
    },
);

watch(helpText, () => {
    applyTextWidth();
    if (open.value) void layoutPopup();
});

watch(
    () => props.enable,
    (enable) => {
        const el = triggerRef.value;
        if (!el) return;
        if (enable) el.removeAttribute('disabled');
        else el.setAttribute('disabled', 'disabled');
    },
    {immediate: true},
);
</script>

<template>
    <div ref="containerRef" class="ntsControl ntsHelpButton">
        <span
            v-if="$slots.trigger"
            ref="triggerRef"
            class="nts-help-button-trigger"
            @click="onTriggerClick"
            @mouseleave="onTriggerMouseLeave"
        >
            <slot name="trigger"/>
        </span>
        <i
            v-else
            ref="triggerRef"
            class="img-icon icon-help"
            @click="onTriggerClick"
            @mouseleave="onTriggerMouseLeave"
        />

        <div v-show="open" ref="popupRef" class="nts-help-button-image">
            <span
                ref="caretRef"
                :class="`caret-helpbutton caret-${caretDirection}`"
            />
            <img
                v-if="bindingHas('image')"
                ref="contentRef"
                :src="imageSrc"
                alt=""
            />
            <span
                v-else-if="!bindingHas('popUpId')"
                ref="contentRef"
                style="white-space: pre-line"
            >
                <slot>{{ helpText }}</slot>
            </span>
        </div>
    </div>
</template>
