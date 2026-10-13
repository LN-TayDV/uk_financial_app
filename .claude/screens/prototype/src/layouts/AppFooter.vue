<template>
    <footer class="footer flex items-center justify-center">
        <div class="flex items-center gap-4 text-sm">
            <span class="text-muted">© {{ currentYear }} Finora. All rights reserved.</span>
            <span class="text-muted">v1.0.0 (Prototype)</span>
            <a class="text-muted hover:text-primary" href="#">{{ t('NAV_TERMS') }}</a>
            <span class="mx-1 text-neutral-300">|</span>
            <a class="text-muted hover:text-primary" href="#">{{ t('NAV_PRIVACY') }}</a>
        </div>
    </footer>
</template>

<script lang="ts" setup>
import {computed} from 'vue'
import {useI18n} from '@/composables/useI18n'

const {t} = useI18n()
const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
.footer {
    height: var(--footer-height);
    background-color: var(--card-bg);
    border-top: 1px solid var(--border);
    /* Fixed positioning will be handled by layout */
}
</style>
