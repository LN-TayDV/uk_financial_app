<template>
    <div ref="rootRef" class="finora-combobox" :class="{ 'finora-combobox--open': open }">
        <label v-if="label" :for="inputId">{{ label }}</label>

        <div class="finora-combobox__field">
            <!--
                ARIA 1.2 combobox pattern (single-select):
                - input is role="combobox" with aria-expanded / aria-controls /
                  aria-activedescendant
                - listbox is role="listbox" with aria-activedescendant target
                - options are role="option" with aria-selected
            -->
            <input
                :id="inputId"
                ref="inputRef"
                class="finora-combobox__input"
                type="text"
                role="combobox"
                :aria-expanded="open"
                :aria-controls="listId"
                :aria-activedescendant="activeOptionId"
                :aria-autocomplete="'list'"
                :disabled="disabled"
                :placeholder="placeholder || t('COMBOBOX_A11Y_PLACEHOLDER')"
                :value="inputValue"
                :autocomplete="'off'"
                @input="onInput"
                @focus="onFocus"
                @blur="onBlur"
                @keydown="onKeydown"
            />
            <button
                class="finora-combobox__toggle"
                type="button"
                :aria-label="open ? t('COMBOBOX_A11Y_ANNOUNCE_LIST') : ''"
                :disabled="disabled"
                @click="toggle"
                @keydown.prevent.stop="onKeydown"
            >
                <svg fill="none" height="14" stroke="currentColor" viewBox="0 0 24 24" width="14" aria-hidden="true">
                    <path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                </svg>
            </button>
        </div>

        <!-- Listbox -->
        <ul
            v-if="open"
            :id="listId"
            class="finora-combobox__list"
            role="listbox"
            :aria-label="t('COMBOBOX_A11Y_LIST', {count: filteredOptions.length})"
        >
            <li v-if="filteredOptions.length === 0" class="finora-combobox__empty">
                {{ t('COMBOBOX_A11Y_NO_RESULTS') }}
            </li>
            <li
                v-for="(opt, i) in filteredOptions"
                :key="opt.value"
                :id="optionId(i)"
                class="finora-combobox__option"
                :class="{
                        'finora-combobox__option--active': i === activeIndex,
                        'finora-combobox__option--selected': opt.value === modelValue,
                    }"
                role="option"
                :aria-selected="opt.value === modelValue"
                @mousemove="activeIndex = i"
                @click="pick(opt)"
            >
                <span class="finora-combobox__option-label">{{ opt.label }}</span>
                <small v-if="opt.meta" class="finora-combobox__option-meta">{{ opt.meta }}</small>
            </li>
        </ul>

        <!-- P3: live region announces selection to screen readers -->
        <div class="finora-sr" role="status" aria-live="polite">{{ announcement }}</div>
    </div>
</template>

<script lang="ts" setup>
import {computed, getCurrentInstance, nextTick, onBeforeUnmount, onMounted, ref, watch} from 'vue'
import {useFinoraI18n} from '@/i18n/finora'

export interface ComboboxOption {
    value: string | number
    label: string
    /** Secondary text shown under the label (e.g. account code, ticker). */
    meta?: string
}

const instance = getCurrentInstance()
const {t} = useFinoraI18n()

const inputId = `finora-cb-${instance?.uid ?? 0}-input`
const listId = `finora-cb-${instance?.uid ?? 0}-list`

const props = withDefaults(defineProps<{
    /**
     * v-model. Pass `null` / `undefined` for "no selection".
     * With `allowCustom = false` the selection is constrained to `options`
     * (constrained picker — e.g. a period or account selector).
     */
    modelValue?: string | number | null
    options: ComboboxOption[]
    label?: string
    placeholder?: string
    /**
     * When `true`, free text not matching any option is allowed and emitted
     * on commit. Default `false` — the combobox is a constrained picker.
     */
    allowCustom?: boolean
    /** Filter options against the typed query. Default `true`. */
    filterable?: boolean
    disabled?: boolean
    /** Max items shown in the listbox before scrolling. */
    listMaxHeight?: string
}>(), {
    modelValue: null,
    allowCustom: false,
    filterable: true,
    disabled: false,
    listMaxHeight: '240px',
})

const emit = defineEmits<{
    (e: 'update:modelValue', value: string | number | null): void
    /** Emitted on selection commit (Enter or click). */
    (e: 'change', value: string | number | null, option: ComboboxOption | null): void
}>()

const open = ref(false)
const activeIndex = ref(-1)
/** Text shown in the input. */
const inputValue = ref('')
/** Filter query — only set by user typing, not by the selected option's label. */
const query = ref('')
const rootRef = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)
const announcement = ref('')

// Seed the input from the current value (label of the selected option).
const selectedOption = computed(() =>
    props.options.find(o => o.value === props.modelValue)
)
watch(
    () => props.modelValue,
    val => {
        if (!val && val !== 0) {
            inputValue.value = ''
        } else {
            inputValue.value = selectedOption.value?.label ?? String(val)
        }
    },
    {immediate: true}
)

const filteredOptions = computed<ComboboxOption[]>(() => {
    if (!props.filterable || !query.value) return props.options
    const q = query.value.toLowerCase()
    return props.options.filter(o => o.label.toLowerCase().includes(q))
})

function optionId(i: number): string {
    return `${listId}-opt-${i}`
}

const activeOptionId = computed(() => {
    if (activeIndex.value < 0) return ''
    return optionId(activeIndex.value)
})

function syncInputFromValue() {
    if (selectedOption.value) {
        inputValue.value = selectedOption.value.label
    } else if (props.modelValue !== null && props.modelValue !== undefined) {
        inputValue.value = String(props.modelValue)
    } else {
        inputValue.value = ''
    }
    // Re-opening the listbox shows every option again, not just the ones that
    // matched the previous query.
    query.value = ''
}

function toggle() {
    if (props.disabled) return
    open.value = !open.value
    if (open.value) {
        syncInputFromValue()
        activeIndex.value = Math.max(
            0,
            filteredOptions.value.findIndex(o => o.value === props.modelValue)
        )
        void nextTick().then(() => inputRef.value?.focus())
    }
}

function onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value
    inputValue.value = value
    // The typed text is the filter query — the selected option's label must not
    // narrow the list down when the listbox is (re)opened.
    query.value = value
    if (props.filterable) {
        open.value = true
        activeIndex.value = filteredOptions.value.length > 0 ? 0 : -1
    }
}

function onFocus() {
    // Open on focus for a constrained picker, keeping it a single control.
    if (!open.value && props.options.length > 0) {
        open.value = true
        activeIndex.value = Math.max(
            0,
            filteredOptions.value.findIndex(o => o.value === props.modelValue)
        )
    }
}

function onBlur(event: FocusEvent) {
    // If focus moves somewhere inside the combobox (e.g. the toggle button),
    // keep the list open. Otherwise commit + close — synchronously, so an
    // outside click can't race the document-level mousedown handler.
    const related = event.relatedTarget as Node | null
    if (related && rootRef.value?.contains(related)) return
    commit()
    open.value = false
}

function pick(opt: ComboboxOption) {
    emit('update:modelValue', opt.value)
    inputValue.value = opt.label
    query.value = ''
    announcement.value = t('COMBOBOX_A11Y_ANNOUNCE', {label: opt.label})
    emit('change', opt.value, opt)
    open.value = false
    void nextTick().then(() => inputRef.value?.focus())
}

function commit() {
    // Constrained picker: a non-matching free text is reverted.
    // Custom picker: the typed value is emitted as a string selection.
    const typed = query.value.trim()
    if (props.allowCustom && typed && !props.options.some(o => o.label === typed)) {
        emit('update:modelValue', typed)
        emit('change', typed, null)
    }
}

function onKeydown(event: KeyboardEvent) {
    switch (event.key) {
        case 'ArrowDown':
            event.preventDefault()
            if (!open.value) {
                open.value = true
                activeIndex.value = 0
            } else if (activeIndex.value < filteredOptions.value.length - 1) {
                activeIndex.value++
            }
            break
        case 'ArrowUp':
            event.preventDefault()
            if (open.value && activeIndex.value > 0) activeIndex.value--
            break
        case 'Enter':
            event.preventDefault()
            if (open.value && activeIndex.value >= 0 && filteredOptions.value[activeIndex.value]) {
                pick(filteredOptions.value[activeIndex.value])
            } else if (!open.value) {
                toggle()
            }
            break
        case 'Escape':
            event.preventDefault()
            if (open.value) {
                open.value = false
                syncInputFromValue()
                void nextTick().then(() => inputRef.value?.focus())
            }
            break
        case 'Home':
            event.preventDefault()
            if (open.value) activeIndex.value = 0
            break
        case 'End':
            event.preventDefault()
            if (open.value) activeIndex.value = filteredOptions.value.length - 1
            break
    }
}

// Keep the listbox option count in sync; reset active index when filtered down.
watch(filteredOptions, opts => {
    if (activeIndex.value >= opts.length) activeIndex.value = opts.length - 1
})

function onDocClick(ev: MouseEvent) {
    if (rootRef.value && !rootRef.value.contains(ev.target as Node)) {
        commit()
        open.value = false
    }
}

// Bind global mousedown so a click outside the combobox closes it.
onMounted(() => {
    document.addEventListener('mousedown', onDocClick)
})
onBeforeUnmount(() => {
    document.removeEventListener('mousedown', onDocClick)
})

</script>

<style lang="scss" scoped>
.finora-combobox {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 180px;

    label {
        font-size: 11px;
        font-weight: 600;
        color: var(--text-muted);
    }
}

.finora-combobox__field {
    position: relative;
    display: flex;
    align-items: center;
}

.finora-combobox__input {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 8px 32px 8px 10px;
    font-size: 12px;
    outline: none;
    background: var(--card-bg);
    color: var(--text);

    &:focus {
        border-color: var(--primary);
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary) 20%, transparent);
    }

    &:disabled {
        background: var(--surface-sunken);
        color: var(--text-muted);
        cursor: not-allowed;
    }
}

.finora-combobox__toggle {
    position: absolute;
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    border: none;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    padding: 0;

    &:hover {
        color: var(--text);
    }

    &:disabled {
        cursor: not-allowed;
    }
}

.finora-combobox__list {
    position: absolute;
    z-index: 30;
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    max-height: v-bind('props.listMaxHeight');
    overflow-y: auto;
    margin: 0;
    padding: 4px;
    list-style: none;
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: 8px;
    box-shadow: var(--shadow-md);
}

.finora-combobox__empty {
    padding: 10px;
    font-size: 12px;
    color: var(--text-muted);
}

.finora-combobox__option {
    display: flex;
    flex-direction: column;
    padding: 8px 10px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 12px;
    color: var(--text);

    &--active {
        background: var(--surface-hover);
    }

    &--selected {
        background: color-mix(in srgb, var(--primary) 12%, transparent);
        color: var(--primary);
        font-weight: 600;
    }

    .finora-combobox__option-meta {
        font-size: 10px;
        color: var(--text-muted);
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
