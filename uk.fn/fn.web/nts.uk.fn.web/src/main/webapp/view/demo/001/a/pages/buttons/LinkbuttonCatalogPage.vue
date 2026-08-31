<script lang="ts" setup>
/** nts-link-button / btn-link — Vue CatalogDemo */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'LinkbuttonCatalogPage'});

const linkSelected = ref(true);
const iconSelected = ref<string | undefined>(undefined);
const largeSelected = ref(false);
const clickLog = ref('');

const vueUsage = `<nts-link-button :action="onDetail">
 Xem chi tiết
</nts-link-button>

<!-- tiletype link (v-button links) -->
<btn-link v-model="selected" text="Nút liên kết" />
<btn-link v-model="iconSel" icon="PEOPLES" text="Có icon" />`;

const resultRows = computed(() => [
    {label: 'nts-link-button', value: clickLog.value || '—'},
    {label: 'btn-link (text)', value: String(linkSelected.value)},
    {label: 'btn-link (icon)', value: iconSelected.value ?? '—'},
    {label: 'btn-link (large)', value: String(largeSelected.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Linkbutton</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-link-button-gallery">
                            <article class="catalog-link-button-card">
                                <header class="catalog-link-button-card__head">nts-link-button — liên kết text</header>
                                <div class="catalog-link-button-card__body">
                                    <nts-link-button :action="() => (clickLog = 'Xem chi tiết clicked')">
                                        Xem chi tiết
                                    </nts-link-button>
                                    <p class="catalog-link-button-card__spec">
                                        KO <code>ntsLinkButton</code> equivalent.<code>&lt;a
                                        class="link-button"&gt;</code> screennavigate
                                        and action Run.
                                    </p>
                                </div>
                            </article>

                            <article class="catalog-link-button-card">
                                <header class="catalog-link-button-card__head">btn-link — thanh ngang (text)</header>
                                <div class="catalog-link-button-card__body catalog-link-button-card__body--bar">
                                    <btn-link v-model="linkSelected" text="Nút liên kết"/>
                                    <p class="catalog-link-button-card__spec">min-width 393px / height 36px (UK
                                        standardSize)</p>
                                </div>
                            </article>

                            <article class="catalog-link-button-card catalog-link-button-card--tile">
                                <header class="catalog-link-button-card__head">btn-link — tile icon</header>
                                <div class="catalog-link-button-card__body">
                                    <btn-link v-model="iconSelected" icon="PEOPLES" text="Có icon"/>
                                    <p class="catalog-link-button-card__spec">194 × 105px tile.click selected
                                        toggle.</p>
                                </div>
                            </article>

                            <article class="catalog-link-button-card catalog-link-button-card--large">
                                <header class="catalog-link-button-card__head">btn-link — cỡ lớn</header>
                                <div class="catalog-link-button-card__body catalog-link-button-card__body--large">
                                    <btn-link v-model="largeSelected" large text="Nút liên kết lớn"/>
                                    <p class="catalog-link-button-card__spec">min-width 555px / min-height 110px</p>
                                </div>
                            </article>
                        </div>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #note>
            <b>Lưu ý:</b><br/>
            <code>btn-link</code> has a different text/icon/large size system — place horizontally without forcing
            order.
            <code>nts-link-button</code> dùng cho liên kết text inline.
        </template>
    </CatalogPageLayout>
</template>
