<template>
    <div class="screen-container">
        <!-- Screen Header - Finora pattern -->
        <div class="heading">
            <div class="heading-left">
                <div class="eyebrow">{{ screenId }} · MOCK</div>
                <h1>{{ title }}</h1>
                <p v-if="subtitle">{{ subtitle }}</p>
            </div>
            <div v-if="$slots.actions" class="heading-actions">
                <slot name="actions" />
            </div>
        </div>

        <!-- Main Content -->
        <div class="screen-content">
            <slot />
        </div>

        <!-- Mock Data Notice -->
        <div class="mock-notice">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Dữ liệu mô phỏng · Cần kết nối backend</span>
        </div>
    </div>
</template>

<script lang="ts" setup>
defineProps<{
    screenId: string
    title: string
    subtitle?: string
}>()
</script>

<style lang="scss" scoped>
// Finora pattern: heading section
.screen-container {
    padding: 27px 30px 50px;
    max-width: 1500px;
    margin: 0 auto;
}

.heading {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 22px;
    flex-wrap: wrap;
}

.eyebrow {
    font-size: 10px;
    color: var(--primary);
    font-weight: 850;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    margin-bottom: 6px;
}

h1 {
    font-size: 24px;
    letter-spacing: -0.03em;
    font-weight: 700;
    color: var(--text);
}

p {
    margin: 5px 0 0;
    color: var(--text-muted);
    font-size: 13px;
}

.heading-actions {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
}

// Mock notice
.mock-notice {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-top: 24px;
    padding: 12px;
    background: var(--surface-sunken);
    border: 1px dashed var(--border);
    border-radius: var(--radius);
    font-size: 11px;
    color: var(--text-muted);

    svg { width: 16px; height: 16px; flex-shrink: 0; }
}
</style>
