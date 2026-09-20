<script lang="ts" setup>
/** Catalogside menu */
import {computed, ref} from 'vue';
import {catalogI18nVi} from '@view/demo/001/a/catalog/i18n/catalog-i18n-vi';
import type {CatalogNavGroup, CatalogNavItem} from './catalog-types';
import {catalogGroupItems} from './catalog-types';

defineOptions({name: 'CatalogNav'});

const props = defineProps<{
    groups: CatalogNavGroup[];
    activeNavId: string;
    expandedGroupIds: Set<string>;
    flashActive?: boolean;
}>();

const emit = defineEmits<{
    select: [item: CatalogNavItem];
    'toggle-group': [groupId: string];
    'expand-all': [];
    'collapse-all': [];
}>();

const t = catalogI18nVi.nav;
const searchText = ref('');
const normalizedSearch = computed(() => searchText.value.trim().toLowerCase());

const badgeLabel: Record<string, string> = {
    new: t.badgeNew,
    update: t.badgeUpdate,
    error: '!',
};

const visibleGroups = computed(() =>
    props.groups
        .map((group) => {
            const items = catalogGroupItems(group).filter((item) => {
                if (!normalizedSearch.value) return true;
                return item.label.toLowerCase().includes(normalizedSearch.value);
            });
            return {...group, items};
        })
        .filter((group) => group.items.length > 0),
);

const isExpanded = (groupId: string): boolean => props.expandedGroupIds.has(groupId);
</script>

<template>
    <nav :aria-label="t.ariaLabel" class="catalog-nav">
        <div class="catalog-nav__head">
            <input
                id="search-menu"
                v-model="searchText"
                :placeholder="t.searchPlaceholder"
                autocomplete="off"
                class="catalog-search"
                type="search"
            />
            <div class="catalog-collapse-bar">
                <button :title="t.expandAll" class="collapse-button expand" type="button" @click="emit('expand-all')">+
                </button>
                <button :title="t.collapseAll" class="collapse-button collapse" type="button"
                        @click="emit('collapse-all')">−
                </button>
            </div>
        </div>

        <div class="catalog-nav__scroll">
            <div
                v-for="group in visibleGroups"
                :key="group.id"
                :class="{
            'is-expanded': isExpanded(group.id),
            'has-active': group.items.some((item) => item.id === activeNavId),
          }"
                class="catalog-nav-group"
            >
                <button
                    :aria-expanded="isExpanded(group.id)"
                    class="catalog-group-title"
                    type="button"
                    @click="emit('toggle-group', group.id)"
                >
                    <span aria-hidden="true" class="catalog-group-chevron">{{ isExpanded(group.id) ? '▾' : '▸' }}</span>
                    <span :title="group.title" class="catalog-group-title-text">{{ group.title }}</span>
                    <span class="catalog-group-count">{{ group.items.length }}</span>
                </button>
                <ul v-show="isExpanded(group.id)" class="catalog-group-list">
                    <li v-for="item in group.items" :key="item.id">
                        <a
                            :class="{
                  active: activeNavId === item.id,
                  flash: flashActive && activeNavId === item.id,
                }"
                            class="catalog-link"
                            href="#"
                            @click.prevent="emit('select', item)"
                        >
                            <span class="catalog-link-text">{{ item.label }}</span>
                            <span
                                v-if="item.badge"
                                :class="`catalog-nav-badge--${item.badge}`"
                                class="catalog-nav-badge"
                            >
                {{ badgeLabel[item.badge] ?? item.badge }}
              </span>
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</template>
