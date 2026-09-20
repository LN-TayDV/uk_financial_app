<script lang="ts" setup>
/**
 * tgrid.ts dkn.comboBox / mcombo  Efor in-cell editigCombo not used
 */
import {computed, nextTick, onMounted, onUnmounted, ref, watch} from 'vue';
import {BODY_ROW_HEIGHT} from './constants';
import {domRef} from './dom-ref';

const props = withDefaults(
    defineProps<{
        modelValue?: unknown;
        options?: Record<string, unknown>[];
        optionsText?: string;
        optionsValue?: string;
        displayMode?: string;
        enable?: boolean;
    }>(),
    {
        options: () => [],
        optionsText: 'name',
        optionsValue: 'code',
        enable: true,
    },
);

const emit = defineEmits<{
    (e: 'update:modelValue', value: unknown): void;
    (e: 'commit', value: unknown): void;
}>();

const wrapperRef = domRef();
const dropdownRef = domRef();
const opened = ref(false);

const textKey = () => props.optionsText ?? 'name';
const valueKey = () => props.optionsValue ?? 'code';

const selected = computed(() =>
    props.options.find((o) => o[valueKey()] === props.modelValue),
);

const listMaxHeightPx = computed(() => {
    const itemH = 26;
    const borderPad = 2;
    return Math.min(208, Math.max(itemH, props.options.length * itemH + borderPad));
});

/** ラベル全斁E��見える最小幁E��セル幁E��り庁E��ても可�E�E*/
function dropdownWidthPx(cellWidth: number): number {
    const horizontalPad = 24;
    const charPx = 7.5;
    let longest = 0;
    for (const opt of props.options) {
        const label = String(opt[textKey()] ?? '');
        const code = props.displayMode === 'codeName' ? String(opt[valueKey()] ?? '') : '';
        const text = props.displayMode === 'codeName' ? `${code} ${label}` : label;
        longest = Math.max(longest, text.length);
    }
    const contentW = Math.ceil(longest * charPx) + horizontalPad;
    return Math.max(cellWidth, contentW, 96);
}

function hideDropdown() {
    const dd = dropdownRef.value;
    if (!dd) return;
    dd.style.height = '0px';
    dd.style.top = '-99999px';
    dd.style.left = '-99999px';
    dd.style.pointerEvents = 'none';
    dd.style.visibility = 'hidden';
}

/** dkn.openDD  Emcombo-dropdown (Teleport body ↁEposition:fixed) */
function positionDropdown() {
    const w = wrapperRef.value as HTMLElement;
    const dd = dropdownRef.value as HTMLElement;
    if (!w || !dd) return;
    const rect = w.getBoundingClientRect();
    const maxH = listMaxHeightPx.value;
    const ddWidth = dropdownWidthPx(w.offsetWidth);
    dd.style.position = 'fixed';
    dd.style.zIndex = '10000020';
    dd.style.pointerEvents = 'auto';
    dd.style.visibility = 'visible';
    dd.style.width = `${ddWidth}px`;
    dd.style.minWidth = `${ddWidth}px`;
    dd.style.maxHeight = `${maxH}px`;
    const list = dd.querySelector('.mcombo-list') as HTMLElement | null;
    if (list) list.style.maxHeight = `${maxH}px`;

    const ddHeight = maxH;
    if (window.innerHeight - rect.bottom < ddHeight) {
        dd.style.top = `${rect.top - ddHeight}px`;
    } else {
        dd.style.top = `${rect.top + BODY_ROW_HEIGHT - 2}px`;
    }
    dd.style.left = `${rect.left}px`;
    dd.style.height = `${maxH}px`;

    const items = dd.querySelectorAll('.mcombo-listitem');
    let scrollTop = 0;
    let found = false;
    items.forEach((li: Element) => {
        const liEl = li as HTMLElement;
        if (found) return;
        if (li.classList.contains('selecteditem')) {
            found = true;
            return;
        }
        scrollTop += 26;
    });
    if (list) list.scrollTop = found ? scrollTop : 0;
}

async function openDropdown() {
    if (!props.enable) return;
    opened.value = true;
    await nextTick();
    positionDropdown();
}

function closeDropdown() {
    opened.value = false;
    hideDropdown();
}

function toggleList(e: MouseEvent) {
    e.stopPropagation();
    if (!props.enable) return;
    if (opened.value) closeDropdown();
    else void openDropdown();
}

function selectItem(opt: Record<string, unknown>, e: MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const next = opt[valueKey()];
    emit('update:modelValue', next);
    emit('commit', next);
    closeDropdown();
}

function isSelected(opt: Record<string, unknown>) {
    return opt[valueKey()] === props.modelValue;
}

onMounted(() => {
    void openDropdown();
});

onUnmounted(() => {
    hideDropdown();
});

watch(opened, (v) => {
    if (v) void nextTick(() => positionDropdown());
});
</script>

<template>
    <div ref="wrapperRef" class="mcombo-wrapper" style="width: 100%">
        <div
            :class="{ 'mcombo-state-active': opened }"
            class="mcombo ui-state-default"
            @click="toggleList"
            @mousedown.stop
        >
            <div class="mcombo-button ui-state-default" @click="toggleList">
                <div class="mcombo-buttonicon">▼</div>
            </div>
            <div class="mcombo-value">
                <div class="mcombo-item">
                    <template v-if="selected">
                        <div
                            v-if="displayMode === 'codeName'"
                            class="mcombo-item-column mcombo-item-code"
                        >
                            {{ selected[valueKey()] }}
                        </div>
                        <div
                            :class="[
                                'mcombo-item-column',
                                displayMode === 'codeName' ? 'mcombo-item-label' : 'mcombo-item-label-only',
                            ]"
                        >
                            {{ selected[textKey()] }}
                        </div>
                    </template>
                    <span v-else class="mcombo-placeholder">&nbsp;</span>
                </div>
            </div>
        </div>
    </div>
    <Teleport to="body">
        <div
            v-show="opened"
            ref="dropdownRef"
            class="mcombo-dropdown"
            style="top: -99999px; left: -99999px; height: 0; visibility: hidden; pointer-events: none"
            @mousedown.stop
        >
            <div class="mcombo-list">
                <ul class="mcombo-listitemholder">
                    <li
                        v-for="(opt, i) in options"
                        :key="String(opt[valueKey()] ?? i)"
                        :class="{ selecteditem: isSelected(opt) }"
                        class="mcombo-listitem ui-state-default"
                        @click="selectItem(opt, $event)"
                        @mousedown.stop
                    >
                        <div class="mcombo-item">
                            <div
                                v-if="displayMode === 'codeName'"
                                class="mcombo-item-column"
                                style="width: 25%; float: left"
                            >
                                {{ opt[valueKey()] }}
                            </div>
                            <div
                                :style="{ width: displayMode === 'codeName' ? '75%' : '100%' }"
                                class="mcombo-item-column"
                            >
                                {{ opt[textKey()] }}
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    </Teleport>
</template>
