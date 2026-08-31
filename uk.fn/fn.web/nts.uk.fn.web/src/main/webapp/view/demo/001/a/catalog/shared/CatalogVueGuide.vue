<script lang="ts" setup>
/**
 * Usage guide — Usage (steps)+ API reference
 */
import {computed, ref} from 'vue';
import {catalogI18nVi} from '@view/demo/001/a/catalog/i18n/catalog-i18n-vi';
import CatalogCodeBlock from './CatalogCodeBlock.vue';
import {useCatalogContext} from './use-catalog-context';
import {useCatalogPageSupplement} from './catalog-page-supplement';
import type {
    CatalogVueDoc,
    CatalogVueDocExpose,
    CatalogVueDocProp,
    CatalogVueDocRelatedProp
} from './catalog-vue-doc-types';

defineOptions({name: 'CatalogVueGuide'});

/** Prefer docs-vue under hub (layout / style / screen) — catalog local only */
const catalogDocModules = import.meta.glob('../docs-vue/*.json', {
    eager: true,
    import: 'default',
}) as Record<string, CatalogVueDoc>;
const screenDocModules = import.meta.glob(
    '../../../../../common/screen-runtime/docs-vue/*.json',
    {eager: true, import: 'default'},
) as Record<string, CatalogVueDoc>;
const uiLayoutDocModules = import.meta.glob(
    '../../../../../common/vue-ui/src/vue/layout/docs-vue/*.json',
    {eager: true, import: 'default'},
) as Record<string, CatalogVueDoc>;
const uiStyleDocModules = import.meta.glob(
    '../../../../../common/vue-ui/src/vue/style/docs-vue/*.json',
    {eager: true, import: 'default'},
) as Record<string, CatalogVueDoc>;

const vueDocModules = {
    ...catalogDocModules,
    ...uiStyleDocModules,
    ...uiLayoutDocModules,
    ...screenDocModules,
};

const {activePageId} = useCatalogContext();
const supplement = useCatalogPageSupplement();
const guideTab = ref<'usage' | 'api'>('usage');
const g = catalogI18nVi.guide;

const doc = computed((): CatalogVueDoc | null => {
    const pageId = activePageId.value;
    const byPageId = Object.values(vueDocModules).find(
        (mod) => (mod as CatalogVueDoc).pageId === pageId,
    ) as CatalogVueDoc | undefined;
    if (byPageId) return byPageId;
    const key = Object.keys(vueDocModules).find((k) => {
        const name = k.replace(/\\/g, '/').split('/').pop() ?? '';
        return name === `${pageId}.json`;
    });
    return key ? (vueDocModules[key] as CatalogVueDoc) : null;
});

const inlineUsage = computed(() => supplement?.vueUsage?.value?.trim() ?? '');

const scriptCode = computed(() => {
    const inline = inlineUsage.value;
    if (inline && !inline.startsWith('<') && (inline.startsWith('import') || inline.includes('const '))) {
        return inline;
    }
    return doc.value?.script ?? '';
});

const templateCode = computed(() => {
    const inline = inlineUsage.value;
    if (inline?.startsWith('<')) return inline;
    if (inline && !inline.startsWith('import')) return inline;
    return doc.value?.template ?? '';
});

const tagName = computed(() => doc.value?.tag ?? '');
const usageSteps = computed(() => doc.value?.steps ?? []);
const propsList = computed((): CatalogVueDocProp[] => doc.value?.props ?? []);
const relatedPropsList = computed((): CatalogVueDocRelatedProp[] => doc.value?.relatedProps ?? []);
const eventsList = computed(() => doc.value?.events ?? []);
const exposeList = computed(() => doc.value?.expose ?? []);

const hasUsage = computed(
    () => !!(scriptCode.value || templateCode.value || usageSteps.value.length),
);
const hasApi = computed(
    () =>
        !!(
            propsList.value.length
            || relatedPropsList.value.length
            || eventsList.value.length
            || exposeList.value.length
        ),
);
const hasGuide = computed(() => hasUsage.value || hasApi.value);

function cleanDesc(text: string): string {
    return text.replace(/\s+/g, ' ').trim();
}

function exposeEntryKey(entry: CatalogVueDocExpose): string {
    return typeof entry === 'string' ? entry : entry.name;
}

function exposeCallName(entry: CatalogVueDocExpose): string {
    const raw = exposeEntryKey(entry);
    return raw.replace(/\(\)$/, '');
}

function exposeEntryDesc(entry: CatalogVueDocExpose): string {
    return typeof entry === 'object' && entry.desc ? cleanDesc(entry.desc) : '';
}
</script>

<template>
    <section v-if="hasGuide" id="catalog-guide-zone" class="catalog-guide-zone">
        <div aria-hidden="true" class="catalog-guide-divider">
            <span class="catalog-guide-divider__label">{{ g.dividerLabel }}</span>
        </div>

        <div class="catalog-panel catalog-panel--guide">
            <header class="catalog-panel__head catalog-panel__head--guide">
                <span class="catalog-panel__badge catalog-panel__badge--guide">{{ g.badge }}</span>
                <div class="catalog-guide-head-text">
                    <h2 class="catalog-panel__title">{{ g.title }}</h2>
                </div>
                <code v-if="tagName" class="catalog-guide-tag">{{ tagName }}</code>
            </header>

            <nav aria-label="Guide tabs" class="catalog-guide-tabs">
                <button
                    :class="{ 'catalog-guide-tabs__btn--active': guideTab === 'usage' }"
                    :disabled="!hasUsage"
                    class="catalog-guide-tabs__btn"
                    type="button"
                    @click="guideTab = 'usage'"
                >
                    <span class="catalog-guide-tabs__step">1</span>
                    {{ g.tabUsage }}
                </button>
                <button
                    :class="{ 'catalog-guide-tabs__btn--active': guideTab === 'api' }"
                    :disabled="!hasApi"
                    class="catalog-guide-tabs__btn"
                    type="button"
                    @click="guideTab = 'api'"
                >
                    <span class="catalog-guide-tabs__step">2</span>
                    {{ g.tabApi }}
                </button>
            </nav>

            <div class="catalog-panel__body catalog-guide-body">
                <!-- Usage -->
                <div v-show="guideTab === 'usage'" class="catalog-guide-usage">
                    <ol v-if="usageSteps.length" class="catalog-guide-steps-list">
                        <li v-for="(step, idx) in usageSteps" :key="idx" class="catalog-guide-steps-list__item">
                            <span class="catalog-guide-steps-list__num">{{ idx + 1 }}</span>
                            <div>
                                <strong>{{ step.title }}</strong>
                                <p>{{ step.desc }}</p>
                            </div>
                        </li>
                    </ol>

                    <article v-if="scriptCode" class="catalog-guide-step">
                        <header class="catalog-guide-step__head">
                            <span
                                class="catalog-guide-step__num">{{
                                    usageSteps.length ? usageSteps.length + 1 : 1
                                }}</span>
                            <h3 class="catalog-guide-step__title">{{ g.stepScript }}</h3>
                        </header>
                        <CatalogCodeBlock :code="scriptCode" :label="g.stepScriptLabel" lang="typescript"/>
                    </article>

                    <article v-if="templateCode" class="catalog-guide-step">
                        <header class="catalog-guide-step__head">
 <span class="catalog-guide-step__num">
 {{ (usageSteps.length ? 1 : 0) + (scriptCode ? 1 : 0) + 1 }}
 </span>
                            <h3 class="catalog-guide-step__title">{{ g.stepTemplate }}</h3>
                        </header>
                        <CatalogCodeBlock :code="templateCode" :label="g.stepTemplateLabel" lang="vue"/>
                    </article>
                </div>

                <!-- API -->
                <div v-show="guideTab === 'api'" class="catalog-guide-api">
                    <section v-if="propsList.length" class="catalog-guide-api-section">
                        <h3 class="catalog-guide-api-section__title">{{ g.propsTitle }}</h3>
                        <div class="catalog-guide-api-table-wrap">
                            <table class="catalog-guide-api-table">
                                <thead>
                                <tr>
                                    <th>Tên</th>
                                    <th>Kiểu</th>
                                    <th>Mặc định</th>
                                    <th>Mô tả</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr v-for="row in propsList" :key="row.name">
                                    <td><code>{{ row.name }}</code></td>
                                    <td><span class="catalog-guide-type">{{ row.type || '—' }}</span></td>
                                    <td><span class="catalog-guide-default">{{ row.default || '—' }}</span></td>
                                    <td>{{ cleanDesc(row.desc) }}</td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section v-if="relatedPropsList.length" class="catalog-guide-api-section">
                        <h3 class="catalog-guide-api-section__title">{{ g.relatedPropsTitle }}</h3>
                        <div class="catalog-guide-api-table-wrap">
                            <table class="catalog-guide-api-table">
                                <thead>
                                <tr>
                                    <th>Component</th>
                                    <th>Prop</th>
                                    <th>Kiểu</th>
                                    <th>Mô tả</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr v-for="row in relatedPropsList" :key="`${row.component}-${row.name}`">
                                    <td><code>{{ row.component || '—' }}</code></td>
                                    <td><code>{{ row.name }}</code></td>
                                    <td><span class="catalog-guide-type">{{ row.type || '—' }}</span></td>
                                    <td>{{ cleanDesc(row.desc) }}</td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section v-if="eventsList.length" class="catalog-guide-api-section">
                        <h3 class="catalog-guide-api-section__title">{{ g.eventsTitle }}</h3>
                        <div class="catalog-guide-api-table-wrap">
                            <table class="catalog-guide-api-table catalog-guide-api-table--compact">
                                <thead>
                                <tr>
                                    <th>Sự kiện</th>
                                    <th>Mô tả</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr v-for="ev in eventsList" :key="ev.name">
                                    <td><code>@{{ ev.name }}</code></td>
                                    <td>{{ ev.desc }}</td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section v-if="exposeList.length" class="catalog-guide-api-section">
                        <h3 class="catalog-guide-api-section__title">{{ g.exposeTitle }}</h3>
                        <ul class="catalog-guide-expose-list">
                            <li v-for="item in exposeList" :key="exposeEntryKey(item)">
                                <code>ref.value?.{{ exposeCallName(item) }}()</code>
                                <span v-if="exposeEntryDesc(item)" class="catalog-guide-expose-desc">
                                    — {{ exposeEntryDesc(item) }}
                                </span>
                            </li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    </section>
</template>
