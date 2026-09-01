<script lang="ts" setup>
import {computed} from 'vue';
import {navigateToScreenId} from '@common/screen';

const props = defineProps<{
    current?: string;
}>();

const links = [
    {path: 'cbm/000/a', bean: 'CBM000_A', label: 'Mục lục'},
    {path: 'cbm/001/a', bean: 'CBM001_A', label: 'P&L / CF live'},
    {path: 'cbm/002/a', bean: 'CBM002_A', label: 'Doanh thu'},
    {path: 'cbm/003/a', bean: 'CBM003_A', label: 'Chi phí'},
    {path: 'cbm/004/a', bean: 'CBM004_A', label: 'Vốn'},
    {path: 'cbm/005/a', bean: 'CBM005_A', label: 'Định giá'},
    {path: 'cbm/006/a', bean: 'CBM006_A', label: 'Nhân sự'},
    {path: 'cbm/101/a', bean: 'CBM101_A', label: 'SET giả định'},
] as const;

// On the hub page itself, "Mục lục" would link back to the page already showing — drop it there.
const visibleLinks = computed(() => links.filter((l) => !(l.path === 'cbm/000/a' && props.current === 'cbm/000/a')));

function go(bean: string): void {
    navigateToScreenId(bean);
}
</script>

<template>
    <nav aria-label="Điều hướng CBM" class="cbm-fleet-nav">
        <nts-link-button
            v-for="l in visibleLinks"
            :key="l.path"
            :action="() => go(l.bean)"
            :class="{'is-current': current === l.path}"
        >
            {{ l.label }}
        </nts-link-button>
    </nav>
</template>

<style scoped>
.cbm-fleet-nav {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 12px;
    align-items: center;
    min-width: 0;
}

.cbm-fleet-nav :deep(.is-current) {
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 3px;
}
</style>
