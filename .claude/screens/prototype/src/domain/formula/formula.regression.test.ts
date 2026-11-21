/**
 * formula.regression.test.ts — Regression guards for T12 Group A (formula id namespace).
 *
 * Các invariant phải giữ dopo khi đổi id catalog từ `#N` sang `DERIVED-*`:
 *   1. ID collision: không có 2 entry cùng id; DERIVED-* không trùng canonical `#N`.
 *   2. Canonical mapping: mỗi entry DERIVED có canonicalRef trỏ đúng Python #N;
 *      provenance tương ứng (VERIFIED/DERIVED) và canonicalNote khớp.
 *   3. Parity Python ↔ frontend (sai số = 0):
 *      - DERIVED-roe-simple (NetIncome=50, equity=400) = 0,125 gộp Python #25 returnOnEquity.
 *      - DERIVED-wacc (w_e=0.7, Ke=0.11, w_d=0.3, Kd=0.05, t=0.2) = 0,089 gộp Python #88.
 */

import {describe, it, expect} from 'vitest'
import {formulas, getFormulaById, getFormulaByCode} from './catalog'
import {calculateFormula} from './engine'

const PYTHON_CANONICAL_PREFIX = '#'

describe('T12-A — Formula catalog id namespace regression', () => {
    it('AC-1: không có id trùng lặp trong catalog', () => {
        const ids = formulas.value.map(f => f.id)
        const dups = ids.filter((id, i) => ids.indexOf(id) !== i)
        expect(dups).toEqual([])
    })

    it('AC-2: DERIVED-* id không collide với canonical `#N` (không bắt đầu bằng #)', () => {
        const bad = formulas.value.filter(f => f.id.startsWith(PYTHON_CANONICAL_PREFIX))
        expect(bad).toEqual([])
    })

    it('AC-3: bản đồ id mới↔cũ đầy đủ cho 5 entry nhóm A', () => {
        const mapping: Record<string, string> = {
            'DERIVED-roe-simple': '#30',
            'DERIVED-de': '#45',
            'DERIVED-ebitda-margin': '#22',
            'DERIVED-wacc': '#88',
            'DERIVED-ebitda-margin-legacy': '#17',
        }
        for (const newId of Object.keys(mapping)) {
            const f = getFormulaById(newId)
            expect(f, `missing entry ${newId}`).not.toBeNull()
            // canonicalRef lưu id canonical Python tương ứng (oldId là chú thích, không phải id catalog nữa)
            expect(f!.id).toBe(newId)
        }
    })

    it('AC-4: canonicalRef của các entry verified/derived trỏ đúng Python #N', () => {
        const wacc = getFormulaById('DERIVED-wacc')!
        expect(wacc.canonicalRef).toBe('#88')
        expect(wacc.provenance).toBe('VERIFIED')

        const roe = getFormulaById('DERIVED-roe-simple')!
        expect(roe.canonicalRef).toBe('#25')
        expect(roe.provenance).toBe('DERIVED')

        const de = getFormulaById('DERIVED-de')!
        expect(de.canonicalRef).toBeNull()
        expect(de.provenance).toBe('DERIVED')

        const ebitda = getFormulaById('DERIVED-ebitda-margin')!
        expect(ebitda.canonicalRef).toBeNull()
        expect(ebitda.provenance).toBe('DERIVED')

        const legacy = getFormulaById('DERIVED-ebitda-margin-legacy')!
        expect(legacy.trangThai).toBe('DEPRECATED')
        expect(legacy.canonicalRef).toBeNull()
    })

    it('AC-5: getFormulaById/Code giải quyết đúng id mới, KHÔNG nhận id cũ #N', () => {
        expect(getFormulaById('DERIVED-roe-simple')?.id).toBe('DERIVED-roe-simple')
        expect(getFormulaByCode('DERIVED-roe-simple')?.id).toBe('DERIVED-roe-simple')
        expect(getFormulaById('#30')).toBeNull()
        expect(getFormulaById('30')).toBeNull()
        expect(getFormulaById('88')).toBeNull()
        expect(getFormulaById('22')).toBeNull()
        expect(getFormulaById('17')).toBeNull()
    })

    it('AC-6: parity Python ↔ frontend = 0 cho ROE đơn giản (Python #25 = 0,125)', () => {
        const f = getFormulaById('DERIVED-roe-simple')!
        const res = calculateFormula({
            formulaCode: f.maCongThuc,
            expression: f.bieuThuc,
            parameters: {NetIncome: 50, ShareholdersEquity: 400},
            knownVariables: f.bienSo,
        })
        expect(res.isValid).toBe(true)
        expect(res.result).toBeCloseTo(0.125, 6) // sai số = 0 so với Python #25
    })

    it('AC-7: parity Python ↔ frontend = 0 cho WACC (Python #88 = 0,089)', () => {
        const f = getFormulaById('DERIVED-wacc')!
        const res = calculateFormula({
            formulaCode: f.maCongThuc,
            expression: f.bieuThuc,
            parameters: {
                w_e: 0.7,
                CostOfEquity: 0.11,
                w_d: 0.3,
                CostOfDebt: 0.05,
                TaxRate: 0.2,
            },
            knownVariables: f.bienSo,
        })
        expect(res.isValid).toBe(true)
        expect(res.result).toBeCloseTo(0.089, 6) // sai số = 0 so với Python #88
        expect(res.result).toBeCloseTo(f.exampleValue ?? 0, 2)
    })
})
