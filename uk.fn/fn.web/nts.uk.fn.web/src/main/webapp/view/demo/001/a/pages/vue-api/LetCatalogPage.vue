<script lang="ts" setup>
/** nts-let — pass bindings to child slot scope (Vue component) */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'LetCatalogPage'});

const item = ref({label: 'In-scope data', count: 1});
const rows = ref([
    {code: 'A', name: 'Tokyo'},
    {code: 'B', name: 'Osaka'},
]);
const selectedIndex = ref(0);

const resultRows = computed(() => [
    {label: 'item.count', value: String(item.value.count)},
    {label: 'selected', value: rows.value[selectedIndex.value]?.name ?? '—'},
]);

const vueUsage = `<nts-let :bindings="{ item, index }">
 <template #default="{ item, index }">
 <span>{{ item.label }}</span>
 <button type="button" @click="item.count++">+1</button>
 </template>
</nts-let>`;
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="hint catalog-ts-api-lead">
                KO <code>bindingContext.extend</code> equivalent — parent passes <code>bindings</code> ref,
                slot props are visible in the child template.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Cơ bản — một object</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-let :bindings="{ item }">
                            <template #default="{ item: bound }">
                                <div class="catalog-ts-api-card__body--stack">
                                    <code class="catalog-ts-api-code">item.label = {{
                                            (bound as typeof item).label
                                        }}</code>
                                    <div class="catalog-demo-actions">
                                        <button class="demo-btn" type="button" @click="item.count++">count++</button>
                                        <span>count: <strong>{{ item.count }}</strong></span>
                                    </div>
                                </div>
                            </template>
                        </nts-let>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Gắn nhiều — item + index</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-let :bindings="{ rows, selectedIndex }">
                            <template #default="{ rows: list, selectedIndex: idx }">
                                <div class="catalog-ts-api-card__body--stack">
                                    <div class="catalog-demo-actions">
                                        <button
                                            v-for="(row, i) in list as typeof rows"
                                            :key="row.code"
                                            :class="{ proceed: idx === i }"
                                            class="demo-btn"
                                            type="button"
                                            @click="selectedIndex = i"
                                        >
                                            {{ row.name }}
                                        </button>
                                    </div>
                                    <code class="catalog-ts-api-code">
                                        select: {{ (list as typeof rows)[idx as number]?.name }}
                                    </code>
                                </div>
                            </template>
                        </nts-let>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #note>
            <b>Ghi chú:</b> Pass scoped slot fragments without wrapping in a component.
            For complex state, props / provide are usually enough instead.
        </template>
    </CatalogPageLayout>
</template>
