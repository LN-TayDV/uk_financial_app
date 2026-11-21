/**
 * DAT007_A — test ViewModel không DOM.
 * Scope: lifecycle, lọc observation, BR-DAT007-001 provenance,
 * BR-DAT007-002 nhãn phân loại, BR-DAT007-003 dataset BLOCKED,
 * BR-DAT007-004 EMPTY khi không khớp, series theo kỳ.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Dat007A, MATRIX_ROW_LIMIT, OBSERVATION_TOTAL} from './dat007.a.vm';

const realSetTimeout = globalThis.setTimeout;

const flush = () => new Promise((r) => realSetTimeout(r, 600));

async function loaded(): Promise<Dat007A> {
    const vm = new Dat007A();
    vm.mount();
    await flush();
    return vm;
}

describe('DAT007_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Dat007A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp nền dữ liệu → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isError.value, false);
        assert.equal(vm.isEmpty.value, false);
    });

    it('mặc định view ma trận, không filter', async () => {
        const vm = await loaded();

        assert.equal(vm.activeView.value, 'matrix');
        assert.equal(vm.isMatrix.value, true);
        assert.equal(vm.metricFilter.value, '');
        assert.equal(vm.entityFilter.value, '');
        assert.equal(vm.periodFilter.value, '');
    });

    it('options có "Tất cả" ở đầu mỗi danh sách', async () => {
        const vm = await loaded();

        assert.equal(vm.metricOptions.value[0].value, '');
        assert.equal(vm.entityOptions.value[0].value, '');
        assert.equal(vm.periodOptions.value[0].value, '');
    });

    it('metricOptions sinh từ metric thật', async () => {
        const vm = await loaded();
        const ids = vm.metricOptions.value.map((o) => o.value).filter(Boolean);

        assert.ok(ids.length > 0);
        assert.ok(ids.includes('MTX-RISK-007'));
        assert.ok(ids.every((id) => vm.foundation.value.metrics.some((m) => m.metricId === id)));
    });

    it('entityOptions sinh từ observation thật', async () => {
        const vm = await loaded();
        const entities = vm.entityOptions.value.map((o) => o.value).filter(Boolean);

        assert.ok(entities.includes('Albania'));
        assert.ok(!entities.includes('ALL'));
    });

    it('periodOptions sinh từ observation thật', async () => {
        const vm = await loaded();
        const periods = vm.periodOptions.value.map((o) => o.value).filter(Boolean);

        assert.deepEqual(periods, ['2026']);
    });
});

describe('DAT007_A — lọc observation', () => {
    it('không filter → toàn bộ observation', async () => {
        const vm = await loaded();

        assert.equal(vm.observationCount.value, vm.totalObservations.value);
    });

    it('lọc theo metric', async () => {
        const vm = await loaded();

        await vm.onMetricChange('MTX-RISK-007');

        assert.equal(vm.metricFilter.value, 'MTX-RISK-007');
        assert.ok(vm.observations.value.every((o) => o.metricId === 'MTX-RISK-007'));
        assert.ok(vm.observationCount.value < vm.totalObservations.value);
    });

    it('lọc theo entity', async () => {
        const vm = await loaded();

        await vm.onEntityChange('Albania');

        assert.ok(
            vm.observations.value.every(
                (o) => o.geographicScope === 'Albania' || o.industryScope === 'Albania',
            ),
        );
    });

    it('kết hợp metric + entity thu hẹp thêm', async () => {
        const vm = await loaded();

        await vm.onMetricChange('MTX-RISK-007');
        const byMetric = vm.observationCount.value;

        await vm.onEntityChange('Albania');
        assert.ok(vm.observationCount.value <= byMetric);
        assert.ok(vm.observations.value.every((o) => o.geographicScope === 'Albania'));
    });

    it('BR-DAT007-004 — không khớp → EMPTY, không ERROR', async () => {
        const vm = await loaded();

        await vm.onEntityChange('Không-tồn-tại');

        assert.equal(vm.isEmpty.value, true);
        assert.equal(vm.isError.value, false);
        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.observationCount.value, 0);
    });

    it('resetFilters xóa toàn bộ filter', async () => {
        const vm = await loaded();

        await vm.onMetricChange('MTX-RISK-007');
        await vm.onPeriodChange('2026');
        vm.onResetFilters();

        assert.equal(vm.metricFilter.value, '');
        assert.equal(vm.entityFilter.value, '');
        assert.equal(vm.periodFilter.value, '');
        assert.equal(vm.observationCount.value, vm.totalObservations.value);
    });

    it('visibleObservations giới hạn theo MATRIX_ROW_LIMIT', async () => {
        const vm = await loaded();

        assert.ok(vm.visibleObservations.value.length <= MATRIX_ROW_LIMIT);
        assert.ok(vm.visibleObservations.value.length <= vm.observationCount.value);
    });
});

describe('DAT007_A — BR-DAT007-001 provenance', () => {
    it('mọi observation có chuỗi truy xuất workbook → sheet → cell', async () => {
        const vm = await loaded();

        for (const obs of vm.foundation.value.observations) {
            assert.equal(obs.provenanceChain.length, 3, `thiếu chain cho ${obs.metricId}/${obs.geographicScope}`);
            assert.match(obs.provenanceChain[0], /^workbook:/);
            assert.match(obs.provenanceChain[1], /^sheet:/);
            assert.match(obs.provenanceChain[2], /^cell:/);
        }
    });

    it('provenanceLabel nối bằng mũi tên', async () => {
        const vm = await loaded();
        const obs = vm.observations.value[0];

        const label = vm.provenanceLabel(obs);
        assert.ok(label.includes(' → '));
        assert.equal(label.split(' → ').length, 3);
    });

    it('nguồn có observation đều có provenance', async () => {
        const vm = await loaded();

        for (const source of vm.sourceRegistry.value) {
            if (source.ingested) {
                assert.ok(source.provenance.length > 0, `${source.sourceId} thiếu provenance`);
            }
        }
    });
});

describe('DAT007_A — BR-DAT007-002 nhãn phân loại', () => {
    it('classificationLabelOf trả nguyên giá trị enum', async () => {
        const vm = await loaded();

        assert.equal(vm.classificationLabelOf('QUAN_SAT'), 'QUAN_SAT');
        assert.equal(vm.classificationLabelOf('TINH_TOAN'), 'TINH_TOAN');
        assert.equal(vm.classificationLabelOf('MOCK'), 'MOCK');
        assert.equal(vm.classificationLabelOf('NHAP'), 'NHAP');
    });

    it('classificationClassOf map 4 nhãn sang 4 class khác nhau', async () => {
        const vm = await loaded();
        const classes = new Set([
            vm.classificationClassOf('QUAN_SAT'),
            vm.classificationClassOf('TINH_TOAN'),
            vm.classificationClassOf('MOCK'),
            vm.classificationClassOf('NHAP'),
        ]);

        assert.equal(classes.size, 4);
    });

    it('layerClassOf map 3 lớp sang 3 class khác nhau', async () => {
        const vm = await loaded();
        const classes = new Set([
            vm.layerClassOf('RAW'),
            vm.layerClassOf('REFERENCE'),
            vm.layerClassOf('CALCULATED'),
        ]);

        assert.equal(classes.size, 3);
    });

    it('nguồn CALCULATED mang nhãn TINH_TOAN, RAW/REFERENCE mang QUAN_SAT', async () => {
        const vm = await loaded();

        for (const source of vm.sourceRegistry.value) {
            if (source.layer === 'CALCULATED') {
                assert.equal(source.classification, 'TINH_TOAN');
            } else {
                assert.equal(source.classification, 'QUAN_SAT');
            }
        }
    });
});

describe('DAT007_A — BR-DAT007-003 dataset BLOCKED', () => {
    it('canOpenDataset chỉ nhận QUERYABLE', async () => {
        const vm = await loaded();

        assert.equal(vm.canOpenDataset('damodaran_country_erp'), true);
        assert.equal(vm.canOpenDataset('damodaran_industry_averages'), false);
        assert.equal(vm.canOpenDataset('không-tồn-tại'), false);
    });

    it('dataset BLOCKED không nằm trong ingestedDatasets', async () => {
        const vm = await loaded();
        const ids = vm.ingestedDatasets.value.map((d) => d.datasetId);

        assert.ok(ids.includes('damodaran_country_erp'));
        assert.ok(!ids.includes('damodaran_industry_averages'));
    });
});

describe('DAT007_A — KPI / trạng thái', () => {
    it('totalObservations khớp nền dữ liệu', async () => {
        const vm = await loaded();

        assert.equal(vm.totalObservations.value, OBSERVATION_TOTAL);
        assert.equal(vm.totalObservations.value, vm.foundation.value.observations.length);
    });

    it('registryStatus dạng ingested/total', async () => {
        const vm = await loaded();
        const total = vm.foundation.value.datasets.length;
        const ingested = vm.ingestedDatasets.value.length;

        assert.equal(vm.registryStatus.value, `${ingested}/${total}`);
    });

    it('certClass draft khi có rule chất lượng fail', async () => {
        const vm = await loaded();

        assert.ok(vm.failedQualityCount.value > 0);
        assert.equal(vm.certClass.value, 'cert--draft');
    });

    it('failedQualityCount đếm đúng rule pass=false', async () => {
        const vm = await loaded();

        assert.equal(
            vm.failedQualityCount.value,
            vm.qualityRules.value.filter((q) => !q.pass).length,
        );
    });
});

describe('DAT007_A — series theo kỳ', () => {
    it('seriesByPeriod chỉ gồm metric đang chọn', async () => {
        const vm = await loaded();

        await vm.onMetricChange('MTX-RISK-007');

        assert.ok(vm.seriesByPeriod.value.length > 0);
        for (const row of vm.seriesByPeriod.value) {
            assert.equal(row.period, '2026');
            assert.ok(row.count > 0);
        }
    });

    it('value là trung bình các observation trong kỳ', async () => {
        const vm = await loaded();

        await vm.onMetricChange('MTX-RISK-007');

        const rows = vm.observations.value.filter((o) => o.period === '2026');
        const expected = rows.reduce((sum, o) => sum + o.value, 0) / rows.length;
        const point = vm.seriesByPeriod.value.find((p) => p.period === '2026');

        assert.ok(point);
        assert.equal(point?.count, rows.length);
        assert.ok(Math.abs((point?.value ?? 0) - expected) < 1e-9);
    });

    it('series rỗng khi filter không khớp', async () => {
        const vm = await loaded();

        await vm.onEntityChange('Không-tồn-tại');

        assert.equal(vm.observations.value.length, 0);
        assert.deepEqual(vm.seriesByPeriod.value, []);
    });
});

describe('DAT007_A — helpers hiển thị', () => {
    it('formatValue giữ 4 chữ số cho PERCENT/RATIO', async () => {
        const vm = await loaded();

        const percent = {value: 0.75, unit: 'PERCENT' as const};
        const number = {value: 1250000, unit: 'NUMBER' as const};

        assert.equal(vm.formatValue(percent as never), '0.7500');
        assert.equal(vm.formatValue(number as never), '1.250.000');
    });

    it('setView đổi cách trình bày', async () => {
        const vm = await loaded();

        vm.setView('time-series');
        assert.equal(vm.isTimeSeries.value, true);
        assert.equal(vm.isMatrix.value, false);

        vm.setView('matrix');
        assert.equal(vm.isMatrix.value, true);
    });

    it('openObservations set metric + sang time-series', async () => {
        const vm = await loaded();

        vm.openObservations('MTX-RISK-008');

        assert.equal(vm.metricFilter.value, 'MTX-RISK-008');
        assert.equal(vm.activeView.value, 'time-series');
        assert.ok(vm.observations.value.every((o) => o.metricId === 'MTX-RISK-008'));
    });
});