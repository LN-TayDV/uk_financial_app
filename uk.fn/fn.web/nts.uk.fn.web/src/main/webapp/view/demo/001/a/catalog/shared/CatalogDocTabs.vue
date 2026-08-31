<script lang="ts" setup>
/** Usage / API tabs — Vue Catalogfor */
import {ref} from 'vue';

defineOptions({name: 'CatalogDocTabs'});

const props = withDefaults(
    defineProps<{
        tabs?: { id: string; label: string }[];
    }>(),
    {
        tabs: () => [
            {id: 'usage', label: 'Usage'},
            {id: 'api', label: 'API'},
        ],
    },
);

const activeTab = ref(props.tabs[0]?.id ?? 'usage');
</script>

<template>
    <article class="catalog-doc cf">
        <div class="catalog-tabs">
            <ol class="catalog-tabs-nav">
                <li v-for="tab in tabs" :key="tab.id">
                    <a
                        :class="{ 'catalog-tabs-nav--active': activeTab === tab.id }"
                        href="#"
                        @click.prevent="activeTab = tab.id"
                    >
                        {{ tab.label }}
                    </a>
                </li>
            </ol>
            <div v-show="activeTab === tabs[0]?.id" class="catalog-tabs-panel cf">
                <slot name="usage"/>
            </div>
            <div v-show="activeTab === tabs[1]?.id" class="catalog-tabs-panel cf">
                <slot name="api"/>
            </div>
        </div>
    </article>
</template>
