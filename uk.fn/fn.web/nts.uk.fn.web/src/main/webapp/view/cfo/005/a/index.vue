<script lang="ts" setup>
/** Wave F · nts-t-grid SoT — TCTD readonly list; ADR keep hop_von % editors */
import {reactive, watch} from 'vue';
import {createTGridOptions, fmtMoney, fmtNum} from '@common/screen';
import {formulaProvenanceNote} from '../../../_shared/provenance-note';

const vm = getModel('CFO005_A');

const ROW_H = 30;
const HEADER_H = 40;
const HBAR = 18;

function deskH(n: number): number {
    return ROW_H * Math.max(n, 1) + HEADER_H + HBAR;
}

function formatTy(v: number): string {
    return fmtNum(v / 1e9, 1) + ' tỷ';
}

/** T-029: autoFitWindow:true + minRows/maxRows hằng số 10/15 (trước đây bankGrid cố định 4 TCTD nên
 * watcher gán maxRows=4 mãi mãi, luôn <10 — vô hiệu hoá floor vĩnh viễn). */
const bankGrid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'cfo005-banks',
        width: 1040,
        stretch: 'content',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
        /* T-033 B4: 8 cột — cố định cột định danh "Ngân hàng", H-scroll phần còn lại. */
        fixIdentityKeys: ['tenTCTD'],
        columns: [
            {
                key: 'tenTCTD',
                headerText: 'Ngân hàng',
                width: 160,
                formatter: (v, row) => {
                    const warn = (row as { ganHanMuc?: boolean })?.ganHanMuc ? ' (gần hạn mức)' : '';
                    return `${v ?? ''}${warn}`;
                },
            },
            {
                key: 'vonTuCoNH',
                headerText: 'Vốn tự có NH (₫)',
                width: 120,
                formatter: (v) => fmtMoney(Math.round(Number(v))),
            },
            {
                key: 'duNoHienTai',
                headerText: 'Dư nợ hiện tại (₫)',
                width: 120,
                formatter: (v) => fmtMoney(Math.round(Number(v))),
            },
            {
                key: 'hanMucToiDa',
                headerText: `Trần VB-11 (${vm.tyLeHanMucApDung}%, ₫)`,
                width: 130,
                formatter: (v) => fmtMoney(Math.round(Number(v))),
            },
            {
                key: 'duDiaConLaiPhapLy',
                headerText: 'Dư địa (VB-11) (₫)',
                width: 120,
                formatter: (v) => fmtMoney(Math.round(Number(v))),
            },
            {
                key: 'hanMucNhThucCap',
                headerText: 'Hạn mức NH thực cấp (₫)',
                width: 140,
                formatter: (v) => fmtMoney(Math.round(Number(v))),
            },
            {
                key: 'duDiaConLaiThucCap',
                headerText: 'Dư địa (thực cấp) (₫)',
                width: 130,
                formatter: (v) => fmtMoney(Math.round(Number(v))),
            },
            {
                key: 'tyLeSuDungThucCap',
                headerText: '% dùng (thực cấp)',
                width: 120,
                formatter: (v) => fmtNum(v, 1),
            },
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.rows,
    (rows) => {
        /* T-029: KHÔNG còn gán minRows/maxRows/height theo n — hằng số 10/15 (autoFitWindow) đã đủ. */
        bankGrid.dataSource = [...(rows ?? [])] as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout align="start" class="cfo005-a-page">
        <nts-help-button class="cfo005-a-provenance-help" position="right center">
            {{ formulaProvenanceNote('SGR (#146)') }}
            <span v-if="vm.beSgrNote"> — {{ vm.beSgrNote }}</span>
        </nts-help-button>
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Đề xuất phương án huy động thêm" @click="() => vm.toggleDeXuat()"/>
                    <nts-button text="Xuất Excel" @click="() => vm.exportExcel()"/>
                </div>
                <div class="fn-actions__support">
                    <nts-button-link text="→ Sửa tham số hạn mức" @click="() => vm.goToSetCfo03()"/>
                    <nts-button-link text="→ Cơ cấu vốn / APV" @click="() => vm.goToCfo004()"/>
                </div>
            </div>
        </template>

        <p v-if="vm.sgrBreach" class="cfo005-a-banner cfo005-a-banner--info">
            RevGrowth (YoY) {{ vm.revGrowthYoY }}% &gt; SGR {{ vm.sgr }}% — cân nhắc huy động vốn ngoài, xem dư địa từng
            NH bên dưới.
        </p>

        <div v-if="vm.nganHangGanHanMuc.length" class="cfo005-a-banner cfo005-a-banner--warn">
            <strong>Cảnh báo:</strong>
            <span v-for="r in vm.nganHangGanHanMuc" :key="r.id">{{
                    r.tenTCTD
                }} đã dùng {{ r.tyLeSuDungThucCap.toFixed(1) }}% hạn mức NH thực cấp — gần chạm hạn mức. </span>
        </div>

        <div class="cfo005-a-metric-row">
            <app-metric-card :value="formatTy(vm.tongDuNo)" label="Tổng dư nợ hiện tại" tone="neutral"/>
            <app-metric-card :value="formatTy(vm.tongHanMucKhaDungThucCap)" label="Tổng hạn mức khả dụng (NH thực cấp)"
                             tone="neutral"/>
            <app-metric-card :tone="vm.tyLeSuDungBQ >= 90 ? 'down' : 'up'" :value="vm.tyLeSuDungBQ.toFixed(1) + '%'"
                             label="% sử dụng bình quân (thực cấp)"/>
        </div>

        <section class="cfo005-a-card">
            <h3 class="cfo005-a-card-title">Dư nợ &amp; Hạn mức theo TCTD</h3>
            <div class="uk-app-grid-host">
                <nts-t-grid :options="bankGrid"/>
            </div>
            <ui-notification
                message="Trần pháp lý theo vốn tự có ngân hàng hầu như không kích hoạt với DN quy mô này. Hạn mức NH thực cấp là số đã thoả thuận — dùng để cảnh báo gần hạn mức thực tế."
                storage-key="cfo005-tran-vs-thuc-cap"
            />
        </section>

        <section v-if="vm.deXuatOpen" class="cfo005-a-card cfo005-a-suggest">
            <h3 class="cfo005-a-card-title">Đề xuất phương án huy động thêm — xếp hạng theo Dư địa còn lại (thực
                cấp)</h3>
            <ol>
                <li v-for="r in vm.deXuatXepHang" :key="r.id">
                    {{ r.tenTCTD }} — còn {{ formatTy(r.duDiaConLaiThucCap) }} (hạn mức thực cấp
                    {{ formatTy(r.hanMucNhThucCap) }})
                </li>
            </ol>
            <ui-notification
                message="Đây là hạn mức NH đã thoả thuận trước — không phải cam kết duyệt vay mới; vẫn cần thẩm định tín dụng riêng của từng NH."
                storage-key="cfo005-han-muc-khong-cam-ket"
            />
        </section>

        <section class="cfo005-a-card">
            <h3 class="cfo005-a-card-title">Loại khoản vay</h3>
            <section aria-label="Loại khoản vay" class="cfo005-a-criteria uk-app-criteria-strip">
                <nts-radio-box-group
                    :model-value="vm.loaiKhoanVay"
                    :options="[
                        {value: 'song_phuong', text: 'Song phương'},
                        {value: 'hop_von', text: 'Hợp vốn (Syndicated)'},
                    ]"
                    direction="horizontal"
                    options-text="text"
                    options-value="value"
                    @update:model-value="(v: string) => vm.setLoaiKhoanVay(v as 'song_phuong' | 'hop_von')"
                />
            </section>
            <template v-if="vm.loaiKhoanVay === 'hop_von'">
                <div class="cfo005-a-field">
                    <nts-form-label required text="Tổng dư nợ hợp vốn muốn giải ngân"/>
                    <nts-number-editor v-model="vm.tongDuNoHopVonMoi" :decimallength="0" :min="0"/>
                </div>
                <!-- ADR: inline % editors — keep HTML -->
                <table class="cfo005-a-table">
                    <thead>
                    <tr>
                        <th>Ngân hàng</th>
                        <th>% tham gia</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr v-for="t in vm.tctds" :key="t.id">
                        <td class="cfo005-a-col-left">{{ t.tenTCTD }}</td>
                        <td>
                            <nts-number-editor v-model="t.tyLeThamGiaHopVon" :decimallength="1" :max="100" :min="0"/>
                        </td>
                    </tr>
                    </tbody>
                </table>
                <ui-notification
                    v-if="Math.round(vm.tongTyLeThamGia) !== 100"
                    :message="`Tổng % tham gia hiện tại: ${vm.tongTyLeThamGia.toFixed(1)}% (phải = 100%)`"
                    storage-key="cfo005-ty-le-hop-von"
                />
                <p v-else class="uk-app-form-row">
                    <nts-form-label text="Tổng % tham gia"/>
                    <nts-help-button position="right center">
                        Tổng % tham gia hiện tại: {{ vm.tongTyLeThamGia.toFixed(1) }}% (phải = 100%)
                    </nts-help-button>
                </p>
                <nts-button :disabled="vm.daPhanBoHopVon" text="Phân bổ vào từng TCTD"
                            @click="() => vm.phanBoHopVon()"/>
                <ui-notification
                    v-if="vm.daPhanBoHopVon"
                    message="Đã phân bổ — dư nợ mỗi TCTD ở bảng trên đã cập nhật, không phân bổ lại (tránh cộng dồn 2 lần)."
                    storage-key="cfo005-da-phan-bo"
                />
            </template>
        </section>
    </app-page-layout>
</template>

<style src="./cfo005.a.style.css"></style>
