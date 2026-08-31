<script lang="ts" setup>
import {type ComponentPublicInstance, computed} from 'vue';
import {getVmRaw} from '@common/screen';
import {catalogScreenUrl} from '@view/demo/001/a/catalog/shared/catalog-routing';
import {modalErrorsActive} from 'nts.uk.vue.web';
import {catalogI18nVi} from '@view/demo/001/a/catalog/i18n/catalog-i18n-vi';
import CatalogNav from '@view/demo/001/a/catalog/shared/CatalogNav.vue';
import CatalogFinLayoutModal from '@view/demo/001/a/catalog/shared/CatalogFinLayoutModal.vue';
import ComponentCatalogShell from '@view/demo/001/a/catalog/shared/ComponentCatalogShell.vue';

const vm = getModel('DEMO001_A');
vm.setupView();

type WorkspaceExpose = {
    scrollMainTo: (id: string) => void;
    scrollMainToTop: (b?: ScrollBehavior) => void;
};

/** template ref — vmModel の computed ではなく raw Bean ref に bind */
function bindWorkspaceRef(el: Element | ComponentPublicInstance | null): void {
    getVmRaw(vm).workspaceRef.value = el as WorkspaceExpose | null;
}

const errorDialogOpen = vmModel(vm, 'errorDialogOpen');
const errorDialogErrors = vmReadonly(() => vm.errorDialogErrors);
const activeNavId = vmReadonly(() => vm.activeNavId);
const activePageId = vmReadonly(() => vm.activePageId);
const expandedGroupIds = vmReadonly(() => vm.expandedGroupIds);
const navFlash = vmReadonly(() => vm.navFlash);
const catalogShowShell = vmReadonly(() => vm.catalogShowShell);
const catalogActiveComponent = vmReadonly(() => vm.catalogActiveComponent);
const catalogNavGroups = vm.catalogNavGroups;
const finLayoutModalOpen = vmModel(vm, 'finLayoutModalOpen');
const finLayoutModalNavId = vmReadonly(() => vm.finLayoutModalNavId);

/** モーダル中は親 catalog の error UI を出さない */
const showCatalogErrorUi = computed(() => !modalErrorsActive.value);
/** フッター表示用 — viewScreenUrl SSOT */
const shell = catalogI18nVi.shell;
const catalogDemoUrl = catalogScreenUrl('DEMO001_A');
</script>

<template>
    <ui-kiban-layout>
        <nts-error-dialog
            v-if="showCatalogErrorUi"
            v-model="errorDialogOpen"
            :errors="errorDialogErrors"
        />
    </ui-kiban-layout>

    <ui-master-layout>
        <template #header>
            <ui-header
                :company-name="shell.companyName"
                :pg-name="shell.pageTitle"
                :user-name="shell.userName"
            />
            <header-navigation-menu/>
        </template>

        <ui-function-bar
            v-if="showCatalogErrorUi"
            :show-error-button="true"
            :title="false"
            button-group
        />

        <app-workspace-layout :ref="bindWorkspaceRef" class="uk-demo-workspace">
            <template #sidebar>
                <div id="side-menu" class="catalog-nav-host">
                    <CatalogNav
                        :active-nav-id="activeNavId"
                        :expanded-group-ids="expandedGroupIds"
                        :flash-active="navFlash"
                        :groups="catalogNavGroups"
                        @select="(item) => vm.onNavSelect(item)"
                        @toggle-group="(groupId) => vm.toggleNavGroup(groupId)"
                        @expand-all="() => vm.expandAllNavGroups()"
                        @collapse-all="() => vm.collapseAllNavGroups()"
                    />
                </div>
            </template>

            <div id="content">
                <ComponentCatalogShell v-if="catalogShowShell" :key="activePageId">
                    <component :is="catalogActiveComponent"/>
                </ComponentCatalogShell>
            </div>

            <template #footer>
                <footer class="demo-footer">
                    <p>
                        {{ shell.footerTitle }}
                        <span class="demo-footer-sep">·</span>
                        <code>{{ catalogDemoUrl }}</code>
                    </p>
                </footer>
            </template>
        </app-workspace-layout>
    </ui-master-layout>

    <CatalogFinLayoutModal
        v-model="finLayoutModalOpen"
        :nav-item-id="finLayoutModalNavId"
    />
</template>
