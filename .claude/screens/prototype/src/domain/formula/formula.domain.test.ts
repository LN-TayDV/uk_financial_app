import {describe, it, expect, beforeEach} from 'vitest'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {calculateFormula, validateExpression, tokenize} from '@/domain/formula/engine'
import {
    cloneFormula,
    formulas,
    getFormulaById,
    upsertFormula,
} from '@/domain/formula/catalog'
import {
    createVariable,
    deleteVariable,
    systemVariables,
    updateVariable,
} from '@/domain/formula/variables'

const KNOWN = () => systemVariables.value.map(v => v.maBienSo)

describe('FRM engine — tokenizer / validator (ALGO-002)', () => {
    it('tokenizes numbers, variables, operators and functions', () => {
        const {tokens, errors} = tokenize('SUM(A, B) / 2 ^ 3')
        expect(errors).toHaveLength(0)
        expect(tokens.map(t => t.type)).toContain('FUNCTION')
        expect(tokens.map(t => t.type)).toContain('VARIABLE')
        expect(tokens.map(t => t.type)).toContain('NUMBER')
    })

    it('rejects an empty expression', () => {
        const result = validateExpression('')
        expect(result.isValid).toBe(false)
        expect(result.errors[0].code).toBe('EMPTY_EXPRESSION')
    })

    it('rejects unbalanced parentheses', () => {
        const result = validateExpression('(A + B')
        expect(result.isValid).toBe(false)
        expect(result.errors.some(e => e.code === 'UNBALANCED_PARENTHESES')).toBe(true)
    })

    it('rejects a missing right operand', () => {
        const result = validateExpression('A +')
        expect(result.isValid).toBe(false)
        expect(result.errors.some(e => e.code === 'MISSING_OPERAND')).toBe(true)
    })

    it('rejects an undefined variable', () => {
        const result = validateExpression('NotAVariable / 2', {knownVariables: KNOWN()})
        expect(result.isValid).toBe(false)
        expect(result.errors.some(e => e.code === 'UNDEFINED_VARIABLE')).toBe(true)
    })

    it('detects division by zero in a constant expression', () => {
        const result = validateExpression('1 / 0')
        expect(result.isValid).toBe(false)
        expect(result.errors.some(e => e.code === 'DIV_ZERO')).toBe(true)
    })

    it('warns when the expression has no variables', () => {
        const result = validateExpression('2 * 3')
        expect(result.isValid).toBe(true)
        expect(result.warnings.some(w => w.code === 'CONSTANT_EXPRESSION')).toBe(true)
    })

    it('warns when a declared variable is not used', () => {
        const result = validateExpression('NetIncome / ShareholdersEquity', {
            knownVariables: KNOWN(),
            declaredVariables: ['Revenue'],
        })
        expect(result.warnings.some(w => w.code === 'UNUSED_VARIABLE')).toBe(true)
    })
})

describe('FRM engine — calculation (ALGO-003)', () => {
    it('evaluates a ratio formula', () => {
        const response = calculateFormula({
            formulaCode: 'DERIVED-roe-simple',
            expression: 'NetIncome / ShareholdersEquity',
            parameters: {NetIncome: 100, ShareholdersEquity: 200},
            knownVariables: KNOWN(),
        })
        expect(response.isValid).toBe(true)
        expect(response.result).toBeCloseTo(0.5)
        expect(response.inputs).toHaveLength(2)
    })

    it('respects operator precedence and parentheses', () => {
        const response = calculateFormula({
            formulaCode: 'X',
            expression: '(2 + 3) * 4',
            parameters: {},
        })
        expect(response.result).toBe(20)
    })

    it('supports functions', () => {
        const response = calculateFormula({
            formulaCode: 'X',
            expression: 'SUM(1, 2, 3) + MAX(4, 9)',
            parameters: {},
        })
        expect(response.result).toBe(15)
    })

    it('fails with an explainable error on division by zero', () => {
        const response = calculateFormula({
            formulaCode: 'X',
            expression: 'NetIncome / ShareholdersEquity',
            parameters: {NetIncome: 10, ShareholdersEquity: 0},
            knownVariables: KNOWN(),
        })
        expect(response.isValid).toBe(false)
        expect(response.result).toBeNull()
        expect(response.validationErrors[0]).toMatch(/zero/i)
    })

    it('fails with an explainable error when a variable is missing', () => {
        const response = calculateFormula({
            formulaCode: 'X',
            expression: 'NetIncome / ShareholdersEquity',
            parameters: {NetIncome: 10},
            knownVariables: KNOWN(),
        })
        expect(response.isValid).toBe(false)
        expect(response.validationErrors.join(' ')).toMatch(/ShareholdersEquity/)
    })

    it('rejects non-numeric parameters', () => {
        const response = calculateFormula({
            formulaCode: 'X',
            expression: 'NetIncome',
            parameters: {NetIncome: Number.NaN},
            knownVariables: KNOWN(),
        })
        expect(response.isValid).toBe(false)
        expect(response.validationErrors[0]).toMatch(/numeric/)
    })

    it('never evaluates with eval (INV-006) — no global eval usage', () => {
        const raw = readFileSync(resolve(__dirname, 'engine.ts'), 'utf8')
        // strip comments so the doc reference to `eval()` does not trip the check
        const source = raw
            .replace(/\/\*[\s\S]*?\*\//g, '')
            .replace(/\/\/.*$/gm, '')
        expect(source).not.toMatch(/\beval\s*\(/)
        expect(source).not.toMatch(/new\s+Function\s*\(/)
    })
})

describe('FRM catalog — clone independence (SPEC FRM-002 AC-5)', () => {
    beforeEach(() => {
        formulas.value = formulas.value.map(f => ({...f}))
    })

    it('clone produces an independent copy', () => {
        const source = getFormulaById('DERIVED-roe-simple')!
        const clone = cloneFormula(source)
        expect(clone.id).not.toBe(source.id)
        expect(clone.tenCongThuc).toBe(source.tenCongThuc)
        expect(clone.bieuThuc).toBe(source.bieuThuc)
    })

    it('editing the clone does not change the source formula', () => {
        const source = getFormulaById('DERIVED-roe-simple')!
        const clone = cloneFormula(source)
        clone.bieuThuc = 'Revenue / TotalAssets'
        clone.tenCongThuc = 'ROA đã sửa'
        clone.bienSo = ['Revenue', 'TotalAssets']
        upsertFormula(clone)

        const sourceAfter = getFormulaById('DERIVED-roe-simple')!
        expect(sourceAfter.bieuThuc).toBe('NetIncome / ShareholdersEquity')
        expect(sourceAfter.tenCongThuc).toBe(source.tenCongThuc)
        expect(sourceAfter.bienSo).toEqual(['NetIncome', 'ShareholdersEquity'])
    })

    it('clone is DRAFT and bumps the version', () => {
        const source = getFormulaById('DERIVED-roe-simple')!
        const clone = cloneFormula(source)
        expect(clone.trangThai).toBe('DRAFT')
        expect(clone.phienBan).toBe('v1.1')
        expect(source.trangThai).toBe('ACTIVE')
        expect(source.phienBan).toBe('1.0')
    })
})

describe('FRM catalog — provenance markers', () => {
    it('every formula carries a provenance marker', () => {
        for (const f of formulas.value) {
            expect(['VERIFIED', 'DERIVED', 'FINANCIAL_REFERENCE', 'MOCK', 'DOMAIN_GAP']).toContain(f.provenance)
        }
    })

    it('WACC and ROE are VERIFIED, EBITDA margin is DERIVED', () => {
        expect(getFormulaById('DERIVED-wacc')!.provenance).toBe('VERIFIED')
        expect(getFormulaById('DERIVED-roe-simple')!.provenance).toBe('DERIVED')
        expect(getFormulaById('DERIVED-ebitda-margin')!.provenance).toBe('DERIVED')
    })

    it('VERIFIED formulas carry an evidence note', () => {
        for (const f of formulas.value.filter(x => x.provenance === 'VERIFIED')) {
            expect(f.provenanceNote).toBeTruthy()
        }
    })
})

describe('FRM variable library (FRM-101 domain invariants)', () => {
    it('every variable exposes metadata and BCTC mapping where applicable', () => {
        for (const v of systemVariables.value) {
            expect(v.maBienSo).toBeTruthy()
            expect(v.tenBienSo).toBeTruthy()
            expect(v.loaiBienSo).toBeTruthy()
            expect(v.nguonDuLieu).toBeTruthy()
            expect(v.donVi).toBeTruthy()
            expect(v.readOnlyFields).toContain('maBienSo')
        }
        const revenue = systemVariables.value.find(v => v.maBienSo === 'Revenue')!
        expect(revenue.maChiTieuBCTC).toBe('01')
    })

    it('SYSTEM variable cannot change maBienSo / loaiBienSo / nguonDuLieu', () => {
        const result = updateVariable('NetIncome', {nguonDuLieu: 'MANUAL'} as never)
        expect(result.ok).toBe(false)
        expect(result.error).toMatch(/read-only/)
    })

    it('CALCULATED variable only allows its source expression to change', () => {
        const ok = updateVariable('EBITDA', {congThucNguon: 'EBIT + D&A + X'})
        expect(ok.ok).toBe(true)
        const blocked = updateVariable('EBITDA', {tenBienSo: 'Khác'} as never)
        expect(blocked.ok).toBe(false)
    })

    it('USER variable can be edited freely', () => {
        const result = updateVariable('TaxRate', {tenBienSo: 'Thuế suất TNDN', donVi: 'PCT'})
        expect(result.ok).toBe(true)
    })

    it('SYSTEM variable cannot be deleted', () => {
        const result = deleteVariable('NetIncome')
        expect(result.ok).toBe(false)
    })

    it('rejects a duplicate variable code', () => {
        const result = createVariable({
            maBienSo: 'Revenue',
            tenBienSo: 'X',
            loaiBienSo: 'USER',
            nguonDuLieu: 'MANUAL',
            donVi: 'VND',
        })
        expect(result.ok).toBe(false)
    })
})
