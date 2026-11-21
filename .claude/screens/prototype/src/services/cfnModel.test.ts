import {describe, it, expect} from 'vitest'
import {
    CalculationSpec,
    CalculationResult,
    FinancialModel,
    evaluateCalculation,
    runCalculation,
    runModel,
    buildLineage,
    applyScenario,
    npvOf,
    irrOf,
    paybackOf,
    evidence,
    derived,
    Unit
} from './cfnModel'

describe('cfnModel kernel', () => {
    it('evidence() returns EVIDENCE provenance with id', () => {
        const p = evidence('BR-02-benninga5-IRR-001', 'IRR = r* where NPV=0', 'p58')
        expect(p.kind).toBe('EVIDENCE')
        expect(p.evidenceId).toBe('BR-02-benninga5-IRR-001')
        expect(p.locator).toBe('p58')
    })

    it('derived() marks DERIVED provenance (no book record)', () => {
        const p = derived('Standard DCF — no book formula, do not trace')
        expect(p.kind).toBe('DERIVED')
        expect(p.evidenceId).toBeUndefined()
    })

    describe('evaluateCalculation — no output without input + formula', () => {
        const spec: CalculationSpec = {
            id: 'CFN-003-NPV',
            label: 'NPV',
            screen: 'CFN-003',
            formula: 'NPV = -I₀ + Σ CFt/(1+r)^t',
            formulaId: 'FKB-NPV-001',
            inputs: [
                {key: 'cf0', label: 'Chi phí đầu tư', unit: 'VND', source: 'user input', required: true, min: 1},
                {key: 'rate', label: 'Lãi suất chiết khấu', unit: '%', source: 'CFN/101 WACC', required: true, min: 0, max: 50}
            ],
            dependencies: [],
            unit: 'VND',
            period: 'ANNUAL',
            output: 'Giá trị hiện tại ròng',
            validation: [],
            provenance: evidence('BR-02-benninga5-IRR-001', 'NPV/IRR capital budgeting', 'p58'),
            compute: inp => npvOf(inp.cf0, inp.rate / 100, [1000, 1200, 1400])
        }

        it('returns a value when inputs are present and valid', () => {
            const r: CalculationResult = evaluateCalculation(spec, {cf0: 100, rate: 10})
            expect(r.status).toBe('OK')
            expect(r.value).not.toBeNull()
            expect(r.formula).toBe(spec.formula)
            expect(r.provenance.evidenceId).toBe('BR-02-benninga5-IRR-001')
        })

        it('returns UNRESOLVED (no value) when a required input is missing', () => {
            const r = evaluateCalculation(spec, {cf0: 100, rate: undefined})
            expect(r.status).toBe('UNRESOLVED_MISSING_INPUT')
            expect(r.value).toBeNull()
            expect(r.errors.length).toBeGreaterThan(0)
        })

        it('returns INVALID_INPUT when an input is out of its declared domain', () => {
            const r = evaluateCalculation(spec, {cf0: -50, rate: 10})
            expect(r.status).toBe('INVALID_INPUT')
            expect(r.value).toBeNull()
        })
    })

    describe('NPV / IRR / Payback — standard formulas (evidence-gated)', () => {
        it('npvOf = -cf0 + Σ CF/(1+r)^t', () => {
            // CF0=100, flows [100,100], r=0% → NPV = -100 + 100 + 100 = 100
            expect(npvOf(100, 0, [100, 100])).toBe(100)
            // r=10%: -100 + 100/1.1 + 100/1.21 ≈ -100 + 90.909 + 82.645 ≈ -26.446
            expect(npvOf(100, 0.1, [100, 100])).toBeCloseTo(-100 + 100 / 1.1 + 100 / 1.21, 6)
        })

        it('irrOf finds the rate where NPV=0', () => {
            // CF0=100, flows [130] → -100 + 130/(1+r) = 0 → r = 0.30
            const irr = irrOf(100, [130])
            expect(irr).not.toBeNull()
            expect(irr as number).toBeCloseTo(0.3, 4)
        })

        it('irrOf returns null when NPV never crosses zero (IRR does not exist)', () => {
            // All positive flows, huge initial outflow → NPV<0 for every r
            expect(irrOf(10000, [100])).toBeNull()
        })

        it('paybackOf returns the recovery year (fractional) or null', () => {
            // Recovery mid-year 2: cumulative after yr1 = 60, gap 40 / 60 = 0.667.
            expect(paybackOf(100, [60, 60, 60])).toBeCloseTo(1 + 40 / 60, 6)
            expect(paybackOf(100, [40, 40, 40])).toBeCloseTo(2.5, 6)
            expect(paybackOf(100, [10, 10])).toBeNull()
        })
    })

    describe('FinancialModel — assumptions, versions, scenarios, lineage', () => {
        const specNpv: CalculationSpec = {
            id: 'NPV',
            label: 'NPV',
            screen: 'CFN-003',
            formula: 'NPV = -I₀ + Σ CFt/(1+r)^t',
            inputs: [
                {key: 'cf0', label: 'Chi phí đầu tư', unit: 'VND', source: 'assumption', required: true, min: 1},
                {key: 'rate', label: 'Lãi suất', unit: '%', source: 'assumption', required: true, min: 0, max: 50}
            ],
            dependencies: [],
            unit: 'VND',
            period: 'ANNUAL',
            output: 'NPV',
            validation: [],
            provenance: derived('Standard DCF'),
            compute: inp => npvOf(inp.cf0, inp.rate / 100, [1000, 1200, 1400])
        }
        const specIrr: CalculationSpec = {
            id: 'IRR',
            label: 'IRR',
            screen: 'CFN-003',
            formula: 'IRR = r* where NPV(r*) = 0',
            inputs: [
                {key: 'cf0', label: 'Chi phí đầu tư', unit: 'VND', source: 'assumption', required: true, min: 1},
                {key: 'rate', label: 'Lãi suất', unit: '%', source: 'assumption', required: true, min: 0, max: 50}
            ],
            dependencies: [],
            unit: '%',
            period: 'ANNUAL',
            output: 'IRR',
            validation: [],
            provenance: evidence('BR-02-benninga5-IRR-001', 'IRR', 'p58'),
            compute: () => {
                // IRR over a fixed illustrative flow set for the unit test only.
                const v = irrOf(100, [130])
                return v === null ? 0 : v
            }
        }

        const model: FinancialModel = {
            id: 'M1',
            name: 'D dự án A',
            screen: 'CFN-003',
            assumptions: {
                id: 'v1',
                name: 'Base',
                version: '2026-12-19T00:00:00Z',
                author: 'CFO',
                values: {cf0: 100, rate: 10}
            },
            versions: [
                {
                    id: 'v0',
                    name: 'Historical',
                    version: '2026-12-01T00:00:00Z',
                    author: 'CFO',
                    values: {cf0: 100, rate: 12}
                }
            ],
            calculations: {NPV: specNpv, IRR: specIrr},
            scenarios: [{id: 'bear', name: 'Bear', overrides: {rate: 15}}]
        }

        it('applyScenario overrides base assumptions', () => {
            const v = applyScenario(model, model.scenarios[0])
            expect(v.rate).toBe(15)
            expect(v.cf0).toBe(100)
        })

        it('runModel resolves all calculations with valid assumptions', () => {
            const results = runModel(model)
            expect(results['NPV'].status).toBe('OK')
            expect(results['IRR'].status).toBe('OK')
        })

        it('runCalculation stays UNRESOLVED when a required input is absent from assumptions', () => {
            const empty: FinancialModel = {
                ...model,
                assumptions: {id: 'v0', name: 'Empty', version: 'x', author: 'CFO', values: {}}
            }
            const r = runCalculation(empty, 'NPV')
            expect(r.status).toBe('UNRESOLVED_MISSING_INPUT')
            expect(r.value).toBeNull()
        })

        it('runModel under a scenario recomputes from the overridden assumptions', () => {
            const base = runModel(model)['NPV'].value as number
            const bear = runModel(model, {scenario: model.scenarios[0]})['NPV'].value as number
            // Higher discount rate (15% vs 10%) → lower NPV.
            expect(bear).toBeLessThan(base)
        })

        it('buildLineage exposes formula + provenance per calculation', () => {
            const results = runModel(model)
            const lineage = buildLineage(model, results)
            const irrNode = lineage.find(n => n.calculationId === 'IRR')!
            expect(irrNode.formula).toBe('IRR = r* where NPV(r*) = 0')
            expect(irrNode.provenance.evidenceId).toBe('BR-02-benninga5-IRR-001')
            expect(irrNode.status).toBe('OK')
        })

        it('unit type is exported and usable (Unit label)', () => {
            const u: Unit = 'VND'
            expect(u).toBe('VND')
        })
    })
})
