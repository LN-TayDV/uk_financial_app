<script lang="ts" setup>
/** sample/component/expand/expand.xhtml — Vue row expand (legacy widget not ported) */
import {ref} from 'vue';

defineOptions({name: 'ExpandTableCatalogPage'});

type ExpandRow = { code: string; name: string; detail: string };

const rows = ref<ExpandRow[]>([
    {code: '001', name: 'Thông tin cơ bản', detail: 'Tên · địa chỉ, v.v.'},
    {code: '002', name: 'Thông tin công việc', detail: 'Phòng ban · chức vụ, v.v.'},
    {code: '003', name: 'Thông tin lương', detail: 'Thanh toán · khấu trừ, v.v.'},
]);

const expanded = ref(new Set<string>());

const toggle = (code: string): void => {
    const next = new Set(expanded.value);
    if (next.has(code)) {
        next.delete(code);
    } else {
        next.add(code);
    }
    expanded.value = next;
};

const isExpanded = (code: string): boolean => expanded.value.has(code);
</script>

<template>
    <div class="catalog-page-body">
        <h2>Xem thử</h2>
        <p class="hint">
            Widget Expand Table legacy chưa port. Mở rộng dòng Vue + <code>nts-text-editor</code> cho dòng chi tiết.
        </p>

        <table class="catalog-table demo-expand-table">
            <thead>
            <tr>
                <th width="40"/>
                <th>Mã</th>
                <th>Tên</th>
            </tr>
            </thead>
            <tbody>
            <template v-for="row in rows" :key="row.code">
                <tr class="demo-expand-row" @click="toggle(row.code)">
                    <td>{{ isExpanded(row.code) ? '▼' : '▶' }}</td>
                    <td>{{ row.code }}</td>
                    <td>{{ row.name }}</td>
                </tr>
                <tr v-if="isExpanded(row.code)" class="demo-expand-detail">
                    <td/>
                    <td colspan="2">
                        <nts-form-label text="Chi tiết"/>
                        <nts-text-editor v-model="row.detail"/>
                    </td>
                </tr>
            </template>
            </tbody>
        </table>

        <code>đang mở: {{ Array.from(expanded).join(', ') || '—' }}</code>
    </div>
</template>

<style scoped>
.demo-expand-row {
    cursor: pointer;
}

.demo-expand-row:hover {
    background: #f5f8ff;
}

.demo-expand-detail td {
    background: #fafafa;
}
</style>
