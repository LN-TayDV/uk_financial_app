<template>
    <div class="finora-multi" :class="{ 'finora-multi--open': open }">
        <div class="finora-multi__head">
            <span class="finora-multi__title">
                {{ label }}
                <small v-if="selectedCount > 0" class="finora-multi__count">{{ selectedCount }}</small>
            </span>

            <!-- Managed batch-select: checkboxes with a select-all control -->
            <button
                class="finora-multi__selectall"
                type="button"
                role="checkbox"
                :aria-checked="allChecked ? 'true' : someChecked ? 'mixed' : 'false'"
                :aria-label="allChecked ? t('MULTISELECT_A11Y_DESELECT_ALL') : t('MULTISELECT_A11Y_SELECT_ALL')"
                @click="toggleAll"
            >
                <span class="finora-multi__box" :class="{ 'is-checked': allChecked, 'is-mixed': someChecked }">
                    <svg v-if="allChecked" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="10" height="10" aria-hidden="true">
                        <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/>
                    </svg>
                    <svg v-else-if="someChecked" stroke="currentColor" viewBox="0 0 24 24" width="10" height="10" aria-hidden="true">
                        <path d="M6 12h12" stroke-linecap="round" stroke-width="3"/>
                    </svg>
                </span>
            </button>
        </div>

        <ul class="finora-multi__list" role="group" :aria-label="t('MULTISELECT_A11Y_LABEL')">
            <li v-for="opt in options" :key="String(opt.value)">
                <label class="finora-multi__option">
                    <input
                        class="finora-multi__check"
                        type="checkbox"
                        :checked="isChecked(opt.value)"
                        :aria-label="opt.label"
                        @change="toggle(opt.value)"
                    />
                    <span class="finora-multi__option-label">{{ opt.label }}</span>
                    <small v-if="opt.meta" class="finora-multi__option-meta">{{ opt.meta }}</small>
                </label>
            </li>
        </ul>

        <div class="finora-sr" role="status" aria-live="polite">{{ announcement }}</div>
    </div>
</template>

<script lang="ts" setup>
import {computed, ref} from 'vue'
import {useFinoraI18n} from '@/i18n/finora'

export interface MultiSelectOption {
    value: string | number
    label: string
    meta?: string
}

const props = withDefaults(defineProps<{
    /** v-model. Array of selected values. */
    modelValue: Array<string | number>
    options: MultiSelectOption[]
    label?: string
    /** Collapsed display cap before "…+N more". */
    maxVisible?: number
}>(), {
    label: '',
    maxVisible: Infinity,
})

const emit = defineEmits<{
    (e: 'update:modelValue', values: Array<string | number>): void
}>()

const {t} = useFinoraI18n()
const open = ref(false)
const announcement = ref('')

const selected = computed(() => props.modelValue)

const selectedCount = computed(() => selected.value.length)
const allChecked = computed(() =>
    props.options.length > 0 && selected.value.length === props.options.length
)
const someChecked = computed(() =>
    selected.value.length > 0 && selected.value.length < props.options.length
)

function isChecked(value: string | number): boolean {
    return selected.value.some(v => v === value)
}

function toggle(value: string | number) {
    const has = isChecked(value)
    const next = has
        ? selected.value.filter(v => v !== value)
        : [...selected.value, value]
    emit('update:modelValue', next)
}

function toggleAll() {
    if (allChecked.value) {
        emit('update:modelValue', [])
        announcement.value = t('MULTISELECT_A11Y_NONE')
    } else {
        emit('update:modelValue', props.options.map(o => o.value))
        announcement.value = t('MULTISELECT_A11Y_SELECTED', {count: props.options.length})
    }
}
</script>

<style lang="scss" scoped>
.finora-multi {
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--card-bg);
    font-size: 12px;
}

.finora-multi__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 12px;
    border-bottom: 1px solid var(--border-light);
    cursor: pointer;
}

.finora-multi__title {
    font-weight: 600;
    color: var(--text);
    display: flex;
    align-items: center;
    gap: 6px;

    .finora-multi__count {
        background: var(--primary);
        color: var(--text-inverse);
        border-radius: 9px;
        padding: 1px 7px;
        font-size: 10px;
        font-weight: 700;
    }
}

.finora-multi__selectall {
    display: grid;
    place-items: center;
    border: none;
    background: transparent;
    cursor: pointer;
    padding: 2px;

    .finora-multi__box {
        width: 16px;
        height: 16px;
        border: 1.5px solid var(--border-hover);
        border-radius: 4px;
        display: grid;
        place-items: center;
        color: white;

        &.is-checked {
            background: var(--primary);
            border-color: var(--primary);
        }

        &.is-mixed {
            background: var(--primary);
            border-color: var(--primary);
        }
    }
}

.finora-multi__list {
    margin: 0;
    padding: 6px;
    list-style: none;
    max-height: 220px;
    overflow-y: auto;
}

.finora-multi__option {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 8px;
    border-radius: 6px;
    cursor: pointer;

    &:hover {
        background: var(--surface-hover);
    }

    .finora-multi__check {
        width: 15px;
        height: 15px;
        accent-color: var(--primary);
        flex-shrink: 0;
    }

    .finora-multi__option-label {
        flex: 1;
        color: var(--text);
    }

    .finora-multi__option-meta {
        color: var(--text-muted);
        font-size: 10px;
    }
}

.finora-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}
</style>
