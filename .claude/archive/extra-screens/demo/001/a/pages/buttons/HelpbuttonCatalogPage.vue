<script lang="ts" setup>
/** sample/component/helpbutton/help-button.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'HelpbuttonCatalogPage'});

const enable = ref(true);
const position = ref('bottom center');
const slotHelpText = ref('Trường này chỉ nhận ký tự alphanumeric nửa độ rộng.\nClick để hiện; click ngoài để đóng.');

const resultRows = computed(() => [
    {label: 'enable', value: String(enable.value)},
    {label: 'position', value: position.value},
    {label: 'ví dụ textId', value: "getMessage('MsgB_1', ['Mã nhân viên'])"},
]);

const vueUsage = `<nts-help-button position="bottom center" :enable="enable">
 Write help text directly in the slot.
</nts-help-button>

<nts-help-button text-id="MsgB_1" :text-params="['Employee code']" position="top center" />

<nts-help-button position="right center">
 <template #trigger>
 <button type="button" class="demo-btn">?</button>
 </template>
 Custom trigger
</nts-help-button>`;
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="hint catalog-ts-api-lead">
                <code>nts-help-button</code> — Click icon để hiện tooltip trợ giúp.
                Kiểm tra hành vi click trong khung.
            </p>

            <div class="catalog-ts-api-gallery catalog-helpbutton-gallery--split">
                <article class="catalog-ts-api-card catalog-helpbutton-gallery__main-item">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Nội dung slot</h3>
                        <span class="catalog-i18n-card__desc">không textId — tooltip đơn giản</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-helpbutton-stage">
                            <div class="catalog-helpbutton-inline">
                                <nts-form-label text="targetField"/>
                                <nts-help-button :enable="enable" :position="position">
                                    {{ slotHelpText }}
                                </nts-help-button>
                            </div>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card catalog-helpbutton-gallery__main-item">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">textId + textParams</h3>
                        <span class="catalog-i18n-card__desc">từ điển messages i18n</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-helpbutton-stage">
                            <div class="catalog-helpbutton-inline">
                                <nts-form-label text="Mã nhân viên"/>
                                <nts-help-button
                                    :enable="enable"
                                    :text-params="['Mã nhân viên']"
                                    position="top center"
                                    text-id="MsgB_1"
                                />
                            </div>
                        </div>
                        <code class="catalog-ts-api-code">MsgB_1 + ['Mã nhân viên']</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card catalog-helpbutton-gallery__main-item">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Trigger tùy chỉnh</h3>
                        <span class="catalog-i18n-card__desc">#trigger — UI tùy chọn</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-helpbutton-stage">
                            <nts-help-button :enable="enable" position="right center">
                                <template #trigger>
                                    <button class="demo-btn proceed" type="button">?</button>
                                </template>
                                Click nút để hiện mô tả này.
                            </nts-help-button>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card catalog-helpbutton-gallery__aside">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Vị trí hiển thị (position)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-helpbutton-positions">
                            <div
                                v-for="pos in ['top center', 'bottom center', 'left center', 'right center']"
                                :key="pos"
                                class="catalog-helpbutton-pos-cell"
                            >
                                <span class="catalog-helpbutton-pos-label">{{ pos }}</span>
                                <nts-help-button :enable="enable" :position="pos">
                                    position="{{ pos }}"
                                </nts-help-button>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #options>
            <div class="catalog-options-grid">
                <label class="checkbox-wrapper nts-input">
                    <input v-model="enable" type="checkbox"/>
                    <span>Bật (enable)</span>
                </label>
                <label class="catalog-ts-api-field">
                    <span class="catalog-i18n-field__label">position (thẻ đầu)</span>
                    <select v-model="position" class="demo-input catalog-helpbutton-select">
                        <option value="bottom center">bottom center</option>
                        <option value="top center">top center</option>
                        <option value="left center">left center</option>
                        <option value="right center">right center</option>
                    </select>
                </label>
            </div>
        </template>

        <template #note>
            Popup bật/tắt khi click; đóng khi chuột rời component.
            Trên production truyền message ID qua <code>textId</code>, hoặc ghi HTML/text trực tiếp trong slot.
        </template>
    </CatalogPageLayout>
</template>
