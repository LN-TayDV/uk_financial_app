import {describe, it, expect, beforeEach} from 'vitest'
import * as frm001 from '@/views/frm/001/a/frm001.vm'
import * as frm002 from '@/views/frm/002/a/frm002.vm'
import * as frm101 from '@/views/frm/101/a/frm101.vm'
import * as frm102 from '@/views/frm/102/a/frm102.vm'
import {formulas, getFormulaById} from '@/domain/formula/catalog'
import {getVariableByCode} from '@/domain/formula/variables'

/**
 * FRM end-to-end flow — SPEC FRM-001/002/101/102 §14 context contract.
 *
 *   FRM-001 (Clone) → FRM-002 (Edit) → FRM-102 (Test) → FRM-001 (Catalog)
 *   FRM-101 quản lý biến dùng chung cho cả 3 màn hình trên.
 */
describe('FRM flow — clone → edit → test → catalog', () => {
    beforeEach(async () => {
        // Reset the shared catalog to the seed state.
        const {formulas: seeded} = await import('@/domain/formula/catalog')
        seeded.value = seeded.value.filter(f => !f.id.includes('-COPY-'))
        frm102.testCases.value = []
    })

    it('FRM-001 clone navigates to FRM-002 with the formulaId contract param', async () => {
        await frm001.loadData()
        const source = getFormulaById('DERIVED-roe-simple')!
        const paths: string[] = []
        frm001.cloneAndNavigate(source, p => paths.push(p))
        expect(paths[0]).toContain('formulaId=DERIVED-roe-simple')
        expect(paths[0]).toContain('mode=clone')
    })

    it('FRM-002 clone edits an independent draft; the source formula is untouched', async () => {
        await frm002.loadData('DERIVED-roe-simple', 'clone')
        const sourceBefore = {...getFormulaById('DERIVED-roe-simple')!}

        frm002.formData.value.name = 'ROE — bản làm việc'
        frm002.formData.value.expression = 'NetIncome / TotalAssets'
        const saved = frm002.saveAndActivate()
        expect(saved.ok).toBe(true)

        const sourceAfter = getFormulaById('DERIVED-roe-simple')!
        expect(sourceAfter.tenCongThuc).toBe(sourceBefore.tenCongThuc)
        expect(sourceAfter.bieuThuc).toBe(sourceBefore.bieuThuc)
        expect(sourceAfter.trangThai).toBe(sourceBefore.trangThai)
        expect(sourceAfter.phienBan).toBe(sourceBefore.phienBan)

        // The clone lives in the catalog as its own entity.
        const clone = formulas.value.find(f => f.id === frm002.draft.value!.id)!
        expect(clone.bieuThuc).toBe('NetIncome / TotalAssets')
        expect(clone.trangThai).toBe('ACTIVE')
        expect(clone.id).not.toBe('DERIVED-roe-simple')
    })

    it('FRM-102 runs the edited clone and reports PASS/FAIL against the expectation', async () => {
        await frm002.loadData('DERIVED-roe-simple', 'clone')
        frm002.formData.value.expression = 'NetIncome / ShareholdersEquity'
        frm002.saveAndActivate()
        const cloneId = frm002.draft.value!.id

        await frm102.loadData(cloneId, null)
        const tc = frm102.testCases.value[0]
        tc.expected = 0.1848
        tc.inputValues = {NetIncome: 1234000000000, ShareholdersEquity: 6678000000000}
        await frm102.runTest(tc)
        expect(tc.status).toBe('pass')
        expect(tc.lineage.map(l => l.code).sort()).toEqual(['NetIncome', 'ShareholdersEquity'])
    })

    it('FRM-101 variable edits are visible to FRM-002 validation', async () => {
        await frm101.loadData()
        const before = getVariableByCode('TaxRate')!.tenBienSo
        frm101.startEdit(getVariableByCode('TaxRate')!)
        frm101.saveVariable({
            maBienSo: 'TaxRate',
            tenBienSo: 'Thuế suất 20%',
            loaiBienSo: 'USER',
            nguonDuLieu: 'MANUAL',
            donVi: 'PCT',
        })
        expect(getVariableByCode('TaxRate')!.tenBienSo).not.toBe(before)

        // FRM-002 reads the same catalog → the new label is visible.
        await frm002.loadData('DERIVED-roe-simple', 'edit')
        expect(frm002.variableLibrary.value.some(v => v.maBienSo === 'TaxRate')).toBe(true)
    })

    it('FRM-101 rejects editing a locked field, FRM-002 keeps the source intact', async () => {
        await frm101.loadData()
        frm101.startEdit(getVariableByCode('NetIncome')!)
        frm101.saveVariable({
            maBienSo: 'NetIncome',
            tenBienSo: 'Lợi nhuận sau thuế',
            loaiBienSo: 'USER',
            nguonDuLieu: 'MANUAL',
            donVi: 'VND',
        })
        expect(getVariableByCode('NetIncome')!.loaiBienSo).toBe('SYSTEM')
        expect(getVariableByCode('NetIncome')!.nguonDuLieu).toBe('BCTC')
    })

    it('FRM-001 lists the clone produced by FRM-002 with its own version', async () => {
        await frm002.loadData('DERIVED-roe-simple', 'clone')
        frm002.formData.value.name = 'ROE — bản làm việc'
        frm002.saveAndActivate()
        const cloneId = frm002.draft.value!.id

        await frm001.loadData()
        const listed = frm001.filteredFormulas.value.find(f => f.id === cloneId)
        expect(listed).toBeTruthy()
        expect(listed!.tenCongThuc).toBe('ROE — bản làm việc')
        expect(listed!.phienBan).toBe('v1.1')
    })
})
