<!--
  BusinessModeSelector.vue
  Mode switcher in AppHeader. Allows user to switch between
  Investment Portfolio Management and Corporate Financial Management.
-->
<template>
    <div class="mode-selector">
        <button
            class="mode-btn"
            :class="{ 'mode-btn--active': store.currentMode === 'INVESTMENT' }"
            :aria-pressed="store.currentMode === 'INVESTMENT'"
            type="button"
            @click="switchTo('INVESTMENT')"
        >
            <span class="mode-btn__icon" aria-hidden="true">📈</span>
            <span class="mode-btn__label">
        <span class="mode-btn__title">{{ t('MODE_INVESTMENT') }}</span>
                <span class="mode-btn__sub">{{ t('MODE_INVESTMENT_SUB') }}</span>
            </span>
        </button>

        <button
            class="mode-btn"
            :class="{ 'mode-btn--active': store.currentMode === 'CORPORATE' }"
            :aria-pressed="store.currentMode === 'CORPORATE'"
            type="button"
            @click="switchTo('CORPORATE')"
        >
            <span class="mode-btn__icon" aria-hidden="true">🏢</span>
            <span class="mode-btn__label">
        <span class="mode-btn__title">{{ t('MODE_CORPORATE') }}</span>
                <span class="mode-btn__sub">{{ t('MODE_CORPORATE_SUB') }}</span>
            </span>
        </button>
    </div>
</template>

<script lang="ts" setup>
import {useBusinessModeStore, type BusinessMode} from '@/store/businessMode'
import {useI18n} from '@/composables/useI18n'
import {useLanguage} from '@/composables/useLanguage'

const store = useBusinessModeStore()
const {t} = useI18n()
const {currentLanguage} = useLanguage()

function switchTo(mode: BusinessMode) {
    store.setMode(mode)
}
</script>

<style scoped>
.mode-selector {
    display: inline-flex;
    background: var(--surface-sunken);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 3px;
    gap: 2px;
}

.mode-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 12px;
    background: transparent;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.15s;
    color: var(--text-muted);
    font-family: inherit;
}

.mode-btn:hover {
    background: var(--card-bg);
    color: var(--text);
}

.mode-btn--active {
    background: var(--card-bg);
    color: var(--text);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.mode-btn__icon {
    font-size: 16px;
}

.mode-btn__label {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    line-height: 1.1;
}

.mode-btn__title {
    font-size: 13px;
    font-weight: 600;
}

.mode-btn__sub {
    font-size: 10px;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

@media (max-width: 900px) {
    .mode-btn__sub {
        display: none;
    }

    .mode-btn__title {
        font-size: 12px;
    }
}
</style>
