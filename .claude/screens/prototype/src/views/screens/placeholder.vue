<template>
    <screen-template :screen-id="screenId" :title="title" :subtitle="subtitle">
        <template #actions>
            <button class="btn">Xuất báo cáo</button>
            <button class="btn btn-primary">Tạo mới</button>
        </template>

        <!-- Metrics Strip -->
        <finora-metrics :metrics="metrics" :columns="4" />

        <!-- Content Grid -->
        <div class="content-grid">
            <!-- Main Content -->
            <div class="main-content">
                <finora-table
                    :columns="columns"
                    :data="tableData"
                    :loading="loading"
                    title="Dữ liệu"
                    subtitle="Dữ liệu mẫu"
                    row-clickable
                    @row-click="handleRowClick"
                />
            </div>

            <!-- Sidebar Content -->
            <div class="sidebar-content">
                <div class="info-card">
                    <h3>Thông tin</h3>
                    <p>Screen: {{ screenId }}</p>
                    <p>Đường dẫn: {{ route }}</p>
                </div>

                <div class="info-card">
                    <h3>Hành động</h3>
                    <ul>
                        <li>Xem chi tiết</li>
                        <li>Chỉnh sửa</li>
                        <li>Xóa</li>
                        <li>Xuất dữ liệu</li>
                    </ul>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import ScreenTemplate from './ScreenTemplate.vue'
import FinoraMetrics from '@/components/ui/FinoraMetrics.vue'
import FinoraTable from '@/components/ui/FinoraTable.vue'
import type { TableColumn } from '@/components/ui/FinoraTable.vue'

defineProps<{
    screenId: string
    title: string
    subtitle?: string
    route?: string
}>()

const loading = ref(false)

const metrics = ref([
    { id: '1', label: 'Tổng giá trị', value: '1.28 tỷ', icon: '◫', footer: 'Tài sản ròng' },
    { id: '2', label: 'Lãi/Lỗ', value: '+96.4 tr', icon: '↗', valueClass: 'positive', footer: 'Chưa thực hiện', change: '+11.8%' },
    { id: '3', label: 'Tiền khả dụng', value: '164.2 tr', icon: '▤', footer: '12.8% tổng tài sản' },
    { id: '4', label: 'Tỷ suất TWR', value: '+12.64%', icon: '⌁', valueClass: 'positive', footer: 'Vượt benchmark', change: '+2.18%' }
])

const columns = ref<TableColumn[]>([
    { key: 'id', label: 'Mã', sortable: true },
    { key: 'name', label: 'Tên', sortable: true },
    { key: 'value', label: 'Giá trị', align: 'right', sortable: true },
    { key: 'change', label: 'Thay đổi', align: 'right' },
    { key: 'status', label: 'Trạng thái' }
])

const tableData = ref([
    { id: 'FPT', name: 'FPT Corporation', value: '286.5 tr', change: '+18.4%', status: 'Đang nắm giữ' },
    { id: 'E1VF', name: 'ETF VN30', value: '194.2 tr', change: '+7.2%', status: 'Đang nắm giữ' },
    { id: 'VNM', name: 'Vinamilk', value: '127.8 tr', change: '-2.1%', status: 'Đang nắm giữ' },
    { id: 'MWG', name: 'Thế Giới Di Động', value: '99.2 tr', change: '+11.8%', status: 'Đang nắm giữ' },
    { id: 'VCB', name: 'Vietcombank', value: '89.5 tr', change: '-1.7%', status: 'Đang nắm giữ' }
])

function handleRowClick(row: any) {
    console.log('Row clicked:', row)
}
</script>

<style lang="scss" scoped>
.content-grid {
    display: grid;
    grid-template-columns: 1.55fr 0.85fr;
    gap: 15px;
    margin-top: 15px;
}

.main-content {
    min-width: 0;
}

.sidebar-content {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.info-card {
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 18px;

    h3 {
        font-size: 15px;
        margin: 0 0 12px;
        letter-spacing: -0.02em;
    }

    p {
        font-size: 12px;
        color: var(--text-muted);
        margin: 4px 0;
    }

    ul {
        list-style: none;
        padding: 0;
        margin: 0;

        li {
            font-size: 12px;
            padding: 6px 0;
            border-bottom: 1px solid var(--border);

            &:last-child {
                border-bottom: none;
            }
        }
    }
}

.btn {
    height: 36px;
    padding: 0 13px;
    border: 1px solid var(--border);
    border-radius: 9px;
    background: var(--card-bg);
    color: var(--text-secondary);
    font-weight: 650;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.15s;

    &:hover {
        filter: brightness(0.98);
    }

    &.btn-primary {
        background: var(--primary);
        color: white;
        border-color: var(--primary);

        &:hover {
            background: var(--primary-hover);
        }
    }
}

@media (max-width: 1200px) {
    .content-grid {
        grid-template-columns: 1fr;
    }
}
</style>
