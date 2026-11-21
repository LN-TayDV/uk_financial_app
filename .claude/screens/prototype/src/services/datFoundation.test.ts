import {describe, expect, it} from 'vitest'
import {
    buildDatFoundation,
    filterObservations,
    getDatasetRecords,
    getDatFoundation,
    type DataClassification,
} from '@/services/datFoundation'

describe('datFoundation — DAT data foundation (WP4)', () => {
    it('builds from real SoT data (no fabricated numbers)', () => {
        const f = buildDatFoundation()
        // Metric registry: 43 metrics with provenance
        expect(f.metrics.length).toBe(43)
        // Historical observations: 250
        expect(f.observations.length).toBe(250)
        // Dataset registry contains the ingested ERP dataset
        const erp = f.datasets.find(d => d.datasetId === 'damodaran_country_erp')
        expect(erp).toBeDefined()
        expect(erp!.ingested).toBe(true)
        expect(erp!.status).toBe('QUERYABLE')
    })

    it('every ingested observation traces to a workbook sheet/cell (provenance chain)', () => {
        const f = buildDatFoundation()
        for (const o of f.observations) {
            expect(o.provenanceChain.length).toBeGreaterThanOrEqual(3)
            expect(o.provenanceChain[0]).toMatch(/^workbook:/)
            expect(o.provenanceChain[1]).toMatch(/^sheet:/)
            expect(o.provenanceChain[2]).toMatch(/^cell:/)
            expect(o.verificationStatus).toBe('VERIFIED')
        }
    })

    it('source registry: each entry carries a provenance ref (workbook/sheet/cell)', () => {
        const f = buildDatFoundation()
        expect(f.sources.length).toBeGreaterThan(0)
        for (const s of f.sources) {
            expect(s.classification).toBe('QUAN_SAT')
            expect(s.provenance.length).toBeGreaterThan(0)
            expect(s.provenance[0].workbook).toBeTruthy()
            expect(s.provenance[0].sheet).toBeTruthy()
            expect(s.provenance[0].cell).toBeTruthy()
        }
    })

    it('ingestion history logs source, timestamp, rows, errors (audit trail)', () => {
        const f = buildDatFoundation()
        expect(f.ingestion.length).toBeGreaterThanOrEqual(2)
        for (const run of f.ingestion) {
            expect(run.runId).toBeTruthy()
            expect(run.source).toBeTruthy()
            expect(run.startedAt).toMatch(/T\d{2}:\d{2}/)
            expect(typeof run.rowOut).toBe('number')
            expect(Array.isArray(run.errors)).toBe(true)
            expect(['SUCCESS', 'PARTIAL', 'FAILED']).toContain(run.status)
        }
        // The ERP ingest ingested the real 192 records
        const erpRun = f.ingestion.find(r => r.datasetId === 'damodaran_country_erp')
        expect(erpRun!.rowIn).toBe(192)
        expect(erpRun!.rowOut).toBe(192)
        expect(erpRun!.status).toBe('SUCCESS')
    })

    it('quality rules are per dataset with threshold/severity', () => {
        const f = buildDatFoundation()
        expect(f.quality.length).toBeGreaterThanOrEqual(4)
        const qr = f.quality.find(q => q.ruleId === 'QR-003')
        expect(qr).toBeDefined()
        expect(qr!.pass).toBe(false) // industry averages still BLOCKED
        expect(qr!.severity).toBe('WARNING')
    })

    it('coverage flags missing periods/datasets (industry averages = gap)', () => {
        const f = buildDatFoundation()
        const gap = f.coverage.find(c => c.datasetId === 'damodaran_industry_averages')
        expect(gap!.present).toBe(false)
        expect(gap!.count).toBe(0)
        // MTX-RISK-007 has real coverage for period 2026
        const hit = f.coverage.find(c => c.metricId === 'MTX-RISK-007')
        expect(hit!.present).toBe(true)
        expect(hit!.count).toBeGreaterThan(0)
    })

    it('classification labels are a closed set (no unlabeled data)', () => {
        const f = buildDatFoundation()
        const allowed: DataClassification[] = ['QUAN_SAT', 'TINH_TOAN', 'MOCK', 'NHAP']
        for (const s of f.sources) expect(allowed).toContain(s.classification)
        for (const d of f.datasets) expect(allowed).toContain(d.classification)
        for (const r of f.ingestion) expect(allowed).toContain(r.classification)
    })

    it('getDatFoundation is deterministic across calls', () => {
        const a = getDatFoundation()
        const b = getDatFoundation()
        expect(a.metrics).toEqual(b.metrics)
        expect(a.observations.length).toBe(b.observations.length)
    })

    it('filterObservations filters by entity/period/value range', () => {
        const f = getDatFoundation()
        const all = filterObservations(f, {})
        expect(all.length).toBe(250)
        const byMetric = filterObservations(f, {metricId: 'MTX-RISK-007'})
        expect(byMetric.length).toBe(154)
        // Value range (unit PERCENT, values stored 0–15): narrow band mid-range
        const band = filterObservations(f, {metricId: 'MTX-RISK-007', min: 0.5, max: 2.0})
        expect(band.length).toBeGreaterThan(0)
        for (const o of band) {
            expect(o.value).toBeGreaterThanOrEqual(0.5)
            expect(o.value).toBeLessThanOrEqual(2.0)
        }
        // Bound check
        expect(filterObservations(f, {metricId: 'MTX-RISK-008', min: 1.3}).length).toBeGreaterThan(0)
        // no country matches a nonsense entity
        expect(filterObservations(f, {metricId: 'MTX-RISK-007', entity: 'Xyzland'}).length).toBe(0)
    })

    it('getDatasetRecords returns real ERP records only for the ingested dataset', () => {
        const f = getDatFoundation()
        const recs = getDatasetRecords(f, 'damodaran_country_erp')
        expect(recs.length).toBe(192)
        expect(typeof recs[0].equity_risk_premium).toBe('number')
        expect(getDatasetRecords(f, 'damodaran_industry_averages').length).toBe(0)
    })
})
