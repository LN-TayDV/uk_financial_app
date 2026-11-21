import {describe, expect, it, vi} from 'vitest'
import {mount} from '@vue/test-utils'

import MetricDetailWorkspace from './MetricDetailWorkspace.vue'
import {buildMockMetricDetail, MOCK_METRIC_DEFINITIONS_LIST} from '@/services/tsxFixtures'
import {i18n, type TsxDetailTab} from '@/views/tsx/tsxMetricDetail'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

/** Workspace đóng. */
function mountClosed() {
    return mount(MetricDetailWorkspace, {
        props: {open: false, detail: null},
    })
}

/** Workspace mở với 1 chỉ tiêu cụ thể. */
function mountDetail(periodId?: string, activeTab: TsxDetailTab = 'overview') {
    return mount(MetricDetailWorkspace, {
        props: {
            open: true,
            detail: buildMockMetricDetail('#30', periodId),
            definitions: MOCK_METRIC_DEFINITIONS_LIST,
            activeTab,
        },
    })
}

describe('MetricDetailWorkspace — màn *Chi tiết chỉ tiêu* dùng chung 8 màn TSX', () => {
    describe('Vòng đời overlay', () => {
        it('không render gì khi đóng', () => {
            const wrapper = mountClosed()
            expect(wrapper.find('.tsxmd-overlay').exists()).toBe(false)
        })

        it('render overlay + 8 tab khi mở', () => {
            const wrapper = mountDetail()
            expect(wrapper.find('.tsxmd-overlay').exists()).toBe(true)
            expect(wrapper.findAll('.tsxmd-tab')).toHaveLength(8)
        })

        it('phát `close` khi bấm nút đóng', async () => {
            const wrapper = mountDetail()
            await wrapper.find('.tsxmd-header__actions .tsxmd-btn').trigger('click')
            expect(wrapper.emitted('close')).toBeTruthy()
        })

        it('phát `update:activeTab` khi đổi tab', async () => {
            const wrapper = mountDetail()
            await wrapper.findAll('.tsxmd-tab')[1].trigger('click')
            expect(wrapper.emitted('update:activeTab')?.[0]).toEqual(['history'])
        })
    })

    describe('Giá trị & so sánh (thiếu dữ liệu ≠ 0)', () => {
        it('hiện "—" kèm lý do khi kỳ thiếu pack — không hiện 0', () => {
            const wrapper = mountDetail('2024-Q3')
            const value = wrapper.find('.tsxmd-value')
            expect(value.text()).toContain('—')
            expect(value.text()).not.toContain('0.00')
            expect(wrapper.text()).toContain(i18n.vi.TSXMD_REASON_PACK_INCOMPLETE)
        })

        it('hiện Δ% "—" khi không tính được (mẫu số 0 / thiếu dữ liệu)', () => {
            const wrapper = mountDetail('2024-Q3')
            const cells = wrapper.findAll('.tsxmd-table tbody tr td')
            const deltaCells = cells.filter(c => c.text() === '—')
            expect(deltaCells.length).toBeGreaterThan(0)
        })

        it('hiện giá trị có scale của Domain (ROE phân số → ×100)', () => {
            const wrapper = mountDetail('2024-Q4')
            // ROE 0.0756… → 7.57%
            expect(wrapper.find('.tsxmd-value').text()).toContain('7.57%')
        })
    })

    describe('Chế độ chọn chỉ tiêu (màn không hiển thị giá trị chỉ tiêu)', () => {
        it('hiện danh sách chỉ tiêu khi chưa có detail', () => {
            const wrapper = mount(MetricDetailWorkspace, {
                props: {open: true, detail: null, definitions: MOCK_METRIC_DEFINITIONS_LIST},
            })
            expect(wrapper.find('.tsxmd-picker').exists()).toBe(true)
            expect(wrapper.findAll('.tsxmd-picker__item')).toHaveLength(
                MOCK_METRIC_DEFINITIONS_LIST.length,
            )
            expect(wrapper.findAll('.tsxmd-tab')).toHaveLength(0)
        })

        it('phát `pick` với mã chỉ tiêu khi bấm 1 mục', async () => {
            const wrapper = mount(MetricDetailWorkspace, {
                props: {open: true, detail: null, definitions: MOCK_METRIC_DEFINITIONS_LIST},
            })
            await wrapper.findAll('.tsxmd-picker__item')[0].trigger('click')
            expect(wrapper.emitted('pick')?.[0]).toEqual(['#30.1'])
        })

        it('phát `change-period` khi đổi kỳ', async () => {
            const wrapper = mountDetail()
            const select = wrapper.find('select.tsxmd-select')
            await select.setValue('2025-Q1')
            expect(wrapper.emitted('change-period')?.[0]).toEqual(['2025-Q1'])
        })
    })

    describe('Dữ liệu nguồn & provenance (không bịa filing)', () => {
        it('nói rõ khi không có dòng số liệu gốc — không dựng accession giả', () => {
            const wrapper = mountDetail(undefined, 'source')
            expect(wrapper.text()).toContain(i18n.vi.TSXMD_NO_SOURCE_FACTS)
            expect(wrapper.find('a.tsxmd-link').exists()).toBe(false)
        })

        it('hiện provenance "không có dòng số liệu gốc" cho dữ liệu mô phỏng', () => {
            const wrapper = mountDetail(undefined, 'provenance')
            expect(wrapper.text()).toContain(i18n.vi.TSXMD_PROV_NONE)
        })
    })

    describe('Công thức & kiểm chứng', () => {
        it('hiện các bước tính kèm biểu thức của Domain', () => {
            const wrapper = mountDetail(undefined, 'formula')
            expect(wrapper.text()).toContain('profitMargin × assetTurnover × equityMultiplier')
        })

        it('hiện trạng thái kiểm chứng (Khớp / Không kiểm chứng được)', () => {
            const wrapper = mountDetail(undefined, 'formula')
            expect(wrapper.text()).toContain(i18n.vi.TSXMD_CHECK_PASS)
            expect(wrapper.text()).toContain(i18n.vi.TSXMD_CHECK_SKIPPED)
        })
    })

    describe('i18n dùng chung (namespace TSXMD_)', () => {
        it('giữ parity vi/en 1-1', () => {
            expect(Object.keys(i18n.en).sort()).toEqual(Object.keys(i18n.vi).sort())
        })

        it('mọi khoá đều thuộc namespace TSXMD_', () => {
            for (const key of Object.keys(i18n.vi)) {
                expect(key).toMatch(/^TSXMD_[A-Z0-9_]+$/)
            }
        })

        it('không rò rỉ mã màn vào giá trị hiển thị', () => {
            for (const value of Object.values(i18n.vi)) {
                expect(value).not.toMatch(/TSX-?0\d\d/)
            }
        })
    })

    describe('Điều hướng nội bộ workspace (biểu đồ · lịch sử · ma trận · đầu vào)', () => {
        it('tab Biểu đồ vẽ đúng số điểm có giá trị của chuỗi lịch sử', () => {
            const detail = buildMockMetricDetail('#30')
            const withValue = detail.history.filter(p => p.value !== null)
            const wrapper = mountDetail(undefined, 'chart')
            expect(wrapper.find('.tsxmd-chart').exists()).toBe(true)
            expect(wrapper.findAll('.tsxmd-chart__dot')).toHaveLength(withValue.length)
            // điểm thiếu dữ liệu KHÔNG được vẽ thành 0
            expect(wrapper.findAll('.tsxmd-chart__dot.is-missing')).toHaveLength(0)
        })

        it('bấm 1 điểm biểu đồ → phát `change-period` đúng kỳ', async () => {
            const detail = buildMockMetricDetail('#30')
            const first = detail.history.find(p => p.value !== null)
            const wrapper = mountDetail(undefined, 'chart')
            await wrapper.findAll('.tsxmd-chart__dot')[0].trigger('click')
            expect(wrapper.emitted('change-period')?.[0]).toEqual([first?.periodId])
        })

        it('bấm 1 dòng lịch sử → phát `change-period` đúng kỳ', async () => {
            const detail = buildMockMetricDetail('#30')
            const target = detail.history[1]
            const wrapper = mountDetail(undefined, 'history')
            await wrapper.findAll('.tsxmd-table tbody tr')[1].trigger('click')
            expect(wrapper.emitted('change-period')?.[0]).toEqual([target.periodId])
        })

        it('bấm ô ma trận (dòng chỉ tiêu) → phát `open-metric` đúng mã + kỳ', async () => {
            const detail = buildMockMetricDetail('#30')
            const firstMetricRow = detail.matrix.rows.find(r => r.kind === 'metric')
            const firstColumn = detail.matrix.columns[0]
            const wrapper = mountDetail(undefined, 'matrix')
            const buttons = wrapper.findAll('.tsxmd-link-button')
            expect(buttons.length).toBeGreaterThan(0)
            await buttons[0].trigger('click')
            expect(wrapper.emitted('open-metric')?.[0]).toEqual([firstMetricRow?.code, firstColumn])
        })

        it('ô ma trận của dòng nguồn không phải nút bấm giả', () => {
            const detail = buildMockMetricDetail('#30')
            const metricRows = detail.matrix.rows.filter(r => r.kind === 'metric')
            const sourceRows = detail.matrix.rows.filter(r => r.kind === 'source')
            expect(sourceRows.length).toBeGreaterThan(0)
            const wrapper = mountDetail(undefined, 'matrix')
            // chỉ dòng chỉ tiêu mới có nút mở workspace (1 nút cho mỗi cột kỳ)
            expect(wrapper.findAll('.tsxmd-link-button').length).toBe(
                metricRows.length * detail.matrix.columns.length,
            )
        })

        it('lọc & sắp xếp bảng dữ liệu nguồn — không bịa dòng nào', async () => {
            const base = buildMockMetricDetail('#30')
            const detail = {
                ...base,
                sourceFacts: [
                    {
                        internalCode: 'DT', tag: 'Revenues', unit: 'USD', value: 350_018_000_000,
                        normalizedValue: 350_018_000_000, unitScale: 1, periodStart: null,
                        periodEnd: '2024-12-31', accession: '0001652044-25-000014',
                        form: '10-K', filed: '2025-02-05', frame: null, derived: false,
                        derivedRule: null, sourceName: 'SEC EDGAR', filingUrl: null,
                    },
                    {
                        internalCode: 'NI', tag: 'NetIncomeLoss', unit: 'USD', value: 100_118_000_000,
                        normalizedValue: 100_118_000_000, unitScale: 1, periodStart: null,
                        periodEnd: '2024-12-31', accession: '0001652044-25-000014',
                        form: '10-K', filed: '2025-02-05', frame: null, derived: false,
                        derivedRule: null, sourceName: 'SEC EDGAR', filingUrl: null,
                    },
                ],
            }
            const wrapper = mount(MetricDetailWorkspace, {
                props: {
                    open: true,
                    detail,
                    definitions: MOCK_METRIC_DEFINITIONS_LIST,
                    activeTab: 'source',
                },
            })
            expect(wrapper.findAll('.tsxmd-table tbody tr')).toHaveLength(2)
            // lọc theo tag
            await wrapper.find('input.tsxmd-input').setValue('NetIncome')
            expect(wrapper.findAll('.tsxmd-table tbody tr')).toHaveLength(1)
            expect(wrapper.text()).toContain('NetIncomeLoss')
            // xoá lọc
            await wrapper.find('input.tsxmd-input').setValue('')
            expect(wrapper.findAll('.tsxmd-table tbody tr')).toHaveLength(2)
            // mặc định sắp xếp tăng dần theo mã
            const asc = wrapper.findAll('.tsxmd-table tbody tr th').map(th => th.text())
            expect(asc).toEqual([...asc].sort())
            // bấm lần 1 → đảo chiều, bấm lần 2 → về chiều cũ
            await wrapper.findAll('.tsxmd-sort')[0].trigger('click')
            const desc = wrapper.findAll('.tsxmd-table tbody tr th').map(th => th.text())
            expect(desc).toEqual([...asc].reverse())
            await wrapper.findAll('.tsxmd-sort')[0].trigger('click')
            expect(wrapper.findAll('.tsxmd-table tbody tr th').map(th => th.text())).toEqual(asc)
        })

        it('bộ lọc không khớp dòng nào → hiện thông báo, không dựng dữ liệu', async () => {
            const base = buildMockMetricDetail('#30')
            const detail = {...base, sourceFacts: []}
            const wrapper = mount(MetricDetailWorkspace, {
                props: {
                    open: true,
                    detail,
                    definitions: MOCK_METRIC_DEFINITIONS_LIST,
                    activeTab: 'source',
                },
            })
            expect(wrapper.text()).toContain(i18n.vi.TSXMD_NO_SOURCE_FACTS)
            expect(wrapper.text()).not.toContain('0001652044-25-000014')
        })
    })
})
