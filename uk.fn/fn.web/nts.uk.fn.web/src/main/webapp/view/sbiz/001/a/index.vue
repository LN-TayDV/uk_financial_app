<script setup lang="ts">
/** SBIZ-001 — product cost inputs (fixed cost / price / variable cost), editable nts-t-grid. */
import {navigateToScreenId} from '@common/screen';

const vm = getModel('SBIZ001_A');
</script>

<template>
    <app-page-layout align="start" class="sbiz001-a-page">
        <section class="sbiz001-a-note" aria-label="Ghi chú">
            <p>
                Nhập chi phí cố định, giá bán và chi phí biến đổi cho từng sản phẩm. Dữ liệu mẫu
                (SEED_DEMO) sẽ chuyển thành "Đã nhập" ngay khi bạn sửa một ô — không có số liệu nào
                được hiển thị như dữ liệu thật nếu chưa được xác nhận.
            </p>
        </section>

        <!-- T-033 B4: thiếu host .uk-app-grid-host — grid tràn thẳng vào .uk-app-gallery (overflow:
             visible, không cuộn), MUST đã ghi (skill fn-set / R-fill-02). -->
        <div class="uk-app-grid-host">
            <nts-t-grid :options="vm.grid"/>
        </div>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Thêm sản phẩm" @click="() => vm.addProduct()"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => navigateToScreenId('SBIZ009_A')">
                        Xem điểm hòa vốn
                    </nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./sbiz001.a.style.css"></style>
