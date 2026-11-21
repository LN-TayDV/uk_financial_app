<script lang="ts" setup>
/**
 * ui-notification — flex strip SoT (UI-MSG-002)
 * In-content: class only. Master chrome: id=operation-general-info via masterChrome.
 */
import {onMounted, onUnmounted, ref, watch} from 'vue';

defineOptions({name: 'NtsNotification'});

const SKEY = 'notification';

const props = defineProps<{
    message?: string;
    storageKey?: string;
    /** Demo / force show */
    preview?: boolean;
    /** Master shell strip — sets id="operation-general-info" + .operation-general-info */
    masterChrome?: boolean;
}>();

const emit = defineEmits<{
    hide: [];
}>();

const visible = ref(false);
const textRef = ref<HTMLElement | null>(null);
const storageKey = () => props.storageKey ?? SKEY;

const checkMultiline = () => {
    const text = textRef.value;
    if (!text) return;
    if (text.offsetHeight > 24) text.classList.add('more-line');
    else text.classList.remove('more-line');
};

const getStored = (): Promise<string | undefined> => {
    return new Promise((resolve) => {
        try {
            resolve(sessionStorage.getItem(storageKey()) ?? undefined);
        } catch {
            resolve(undefined);
        }
    });
};

const setStored = (value: string) => {
    try {
        sessionStorage.setItem(storageKey(), value);
    } catch {
        /* ignore */
    }
};

const toggle = async () => {
    const notif = props.message ?? '';
    if (!notif) {
        visible.value = false;
        return;
    }
    if (props.preview) {
        visible.value = true;
        requestAnimationFrame(checkMultiline);
        return;
    }
    const old = await getStored();
    visible.value = old !== notif;
    if (visible.value) requestAnimationFrame(checkMultiline);
};

const hide = async () => {
    if (props.preview) {
        visible.value = false;
        emit('hide');
        return;
    }
    const notif = props.message ?? '';
    if (notif) setStored(notif);
    visible.value = false;
    emit('hide');
};

const onWdResize = () => checkMultiline();

watch(
    () => props.message,
    (v) => {
        if (!v) hide();
        else toggle();
    },
);

watch(visible, () => {
    if (visible.value) requestAnimationFrame(checkMultiline);
});

onMounted(() => {
    window.addEventListener('resize', onWdResize);
    window.addEventListener('wd.resize', onWdResize);
    toggle();
});

onUnmounted(() => {
    window.removeEventListener('resize', onWdResize);
    window.removeEventListener('wd.resize', onWdResize);
});

defineExpose({hide, toggle});
</script>

<template>
    <div
        :id="masterChrome ? 'operation-info' : undefined"
        class="ui-notification nts-ui-notification"
        :class="{hidden: !visible, 'operation-info': masterChrome}"
    >
        <svg
            class="ui-notification__icon"
            fill="none"
            height="30"
            viewBox="0 0 35 30"
            width="35"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path
                clip-rule="evenodd"
                d="M17.9284 0.499076C17.5433 -0.16636 16.5826 -0.166358 16.1975 0.499078L0.136004 28.25C-0.249844 28.9166 0.231219 29.7509 1.00149 29.7509H33.1244C33.8947 29.7509 34.3757 28.9166 33.9899 28.25L17.9284 0.499076ZM15.5629 11.0352L15.9278 21.1757H18.1575L18.5629 11.0352H15.5629ZM15.7251 24.6568C15.7251 24.9091 15.867 25.0352 16.1507 25.0352H17.894C18.0156 25.0352 18.117 25.01 18.198 24.9595C18.2791 24.9091 18.3197 24.8082 18.3197 24.6568V22.7271C18.3197 22.4622 18.1778 22.3298 17.894 22.3298H16.1507C15.867 22.3298 15.7251 22.4622 15.7251 22.7271V24.6568Z"
                fill="var(--hr-warning-icon, #f18855)"
                fill-rule="evenodd"
            />
        </svg>
        <div ref="textRef" class="ui-notification__text text flex valign-center" v-html="message"/>
        <span class="ui-notification__close close" @click="hide">&times;</span>
        <slot/>
    </div>
</template>

<style scoped>
.nts-ui-notification {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 12px;
    box-sizing: border-box;
    width: 100%;
    min-height: 48px;
    height: auto;
    padding: 10px 16px;
    margin: 0 0 12px;
    overflow: hidden;
    position: relative;
    font-size: 14px;
    font-weight: 700;
    line-height: 1.35;
    background-color: var(--hr-warning-bg, #fff8e1);
    border-left: 7px solid var(--hr-warning-border, #f18855);
}

.nts-ui-notification.hidden {
    display: none;
}

.ui-notification__icon {
    flex: 0 0 auto;
    position: static;
}

.ui-notification__text {
    flex: 1 1 auto;
    min-width: 0;
    margin: 0;
    padding: 0;
    width: auto;
    word-break: break-word;
    white-space: pre-wrap;
    line-height: 1.35;
}

.ui-notification__close {
    flex: 0 0 auto;
    position: static;
    cursor: pointer;
    font-size: 20px;
    line-height: 1;
    margin-left: auto;
    padding: 0 4px;
}
</style>
