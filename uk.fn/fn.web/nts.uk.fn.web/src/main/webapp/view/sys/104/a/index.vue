<script setup lang="ts">
/**
 * SYS104_A — Pattern K MATRIX (permission × role)
 * P1 canonical ref · HTML matrix ADR · fn-actions--halves
 */
const vm = getModel('SYS104_A');
</script>

<template>
    <app-page-layout align="center" :max-width="1000" class="sys104-a-page">
        <ui-notification
            v-if="vm.errorMessage"
            :message="vm.errorMessage"
            storage-key="sys104-error"
        />

        <section class="sys104-a-panel" aria-label="Ma trận phân quyền theo module">
            <header class="sys104-a-panel__head">Ma trận phân quyền theo module</header>
            <div class="sys104-a-panel__body">
                <div class="sys104-a-table-wrap uk-app-grid-host">
                    <table class="sys104-a-table app-fin-table">
                        <thead>
                            <tr>
                                <th class="sys104-a-table__module-col">Module</th>
                                <th v-for="role in vm.roles" :key="role.key">{{ role.label }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="row in vm.matrix" :key="row.module">
                                <td class="sys104-a-module-label">{{ row.label }}</td>
                                <td v-for="role in vm.roles" :key="role.key">
                                    <nts-combo-box
                                        :model-value="vm.getPermission(row.module, role.key)"
                                        :options="vm.levelOptions"
                                        options-text="text"
                                        options-value="value"
                                        @update:model-value="(v) => vm.updatePermission(row.module, role.key, v)"
                                    />
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Lưu" variant="primary" @click="() => vm.savePermissionMatrix()"/>
                    <nts-button text="Hủy" @click="() => vm.cancelEdit()"/>
                    <nts-button text="Khôi phục mặc định" @click="() => vm.restoreDefaultMatrix()"/>
</div>
                <div class="fn-actions__support"/>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./sys104.a.style.css"></style>
