<script lang="ts" setup>
/** HUB-CBM-00 — mục lục; CTA chỉ #actions */
import CbmFleetNav from '../../cbm-fleet-nav.vue';

const vm = getModel('CBM000_A');

function roleLabel(role: string, path: string): string {
    if (path === 'cbm/001/a') return 'Live';
    if (role === 'set') return 'SET';
    if (role === 'hub') return 'Hub';
    return 'Catalog';
}
</script>

<template>
    <app-page-layout align="start" class="cbm-desk-page cbm000-a-page">
        <section aria-label="CBM hub" class="cbm000-a-criteria uk-app-criteria-strip">
            <CbmFleetNav current="cbm/000/a"/>
            <h1 class="cbm000-a-brand">Company Business Model</h1>
            <p class="cbm-desk-note" data-criteria-note>{{ vm.sourceNote }}</p>
            <p class="cbm-desk-note" data-criteria-note>
                Schema {{ vm.schema }} · {{ vm.sheetCount }} sheets Excel
            </p>
        </section>

        <section aria-label="Fleet">
            <p class="cbm-desk-block__title">Màn hình</p>
            <ul class="cbm-hub-list">
                <li v-for="f in vm.fleet" :key="f.path">
                    <span class="cbm-hub-role">{{ roleLabel(f.role, f.path) }}</span>
                    <nts-link-button :action="() => vm.open(f.path)">{{ f.title }}</nts-link-button>
                    <span v-if="f.titleEn" class="cbm-desk-note">{{ f.titleEn }}</span>
                </li>
            </ul>
        </section>

        <section aria-label="Wave plan">
            <p class="cbm-desk-block__title">Wave plan</p>
            <ul class="cbm000-a-waves">
                <li v-for="(w, i) in vm.wavePlan" :key="i">{{ w }}</li>
            </ul>
        </section>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        text="Mở P&L / CF live"
                        variant="primary"
                        @click="() => vm.open('cbm/001/a')"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.open('cbm/101/a')">SET giả định</nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="../../cbm-desk.style.css"></style>
<style scoped>
.cbm000-a-criteria {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
}

.cbm000-a-brand {
    margin: 0;
    font-size: 1.65rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
}

.cbm000-a-waves {
    margin: 0;
    padding-left: 1.1rem;
    font-size: 0.85rem;
    opacity: 0.85;
}

.cbm-hub-role {
    font-size: 0.75rem;
    opacity: 0.7;
    min-width: 5.5rem;
}
</style>
