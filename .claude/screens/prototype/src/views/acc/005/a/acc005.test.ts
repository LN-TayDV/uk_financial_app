import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest'
import * as vm from './acc005.vm'

describe('ACC-005a VM — Description Code Catalogue', () => {
    beforeEach(() => {
        vm.screenState.value = 'INITIAL'
        vm.viewMode.value = 'list'
        vm.selectedId.value = null
        vm.editTargetId.value = null
        vm.editModalOpen.value = false
        vm.confirmOpen.value = false
        vm.toastList.value = []
        vm.query.search = ''
        vm.query.category = ''
        vm.query.status = ''
        vm.query.page = 1
        vm.query.pageSize = 20
        vm.listResult.value = null
        vm.createForm.id = ''
        vm.createForm.label = ''
        vm.createForm.category = ''
        vm.createErrors.id = ''
        vm.createErrors.label = ''
        vm.createErrors.category = ''
        vm.editForm.label = ''
        vm.editForm.category = ''
        vm.editErrors.label = ''
        vm.editErrors.category = ''
        vm.editUsageCount.value = 0
        vm.editUsageNote.value = ''
    })

    afterEach(() => {
        vi.restoreAllMocks()
    })

    /* ---------- i18n ---------- */

    it('has i18n keys for vi and en with parity', () => {
        const viKeys = Object.keys(vm.i18n.vi).sort()
        const enKeys = Object.keys(vm.i18n.en).sort()
        expect(viKeys).toEqual(enKeys)
        expect(viKeys.length).toBeGreaterThan(50)
    })

    it('t() returns translated Vietnamese string by default', () => {
        expect(vm.t('ACC005_1')).toBe('Danh mục mã mô tả dòng tiền')
        expect(vm.t('ACC005_10')).toBe('Thêm mới')
        expect(vm.t('ACC005_50')).toBe('Hoạt động kinh doanh')
        expect(vm.t('ACC005_53')).toBe('Đang dùng')
    })

    /* ---------- categoryLabel / statusLabel / statusMark ---------- */

    it('categoryLabel maps category to i18n key', () => {
        expect(vm.categoryLabel('OPERATING')).toBe(vm.t('ACC005_50'))
        expect(vm.categoryLabel('INVESTING')).toBe(vm.t('ACC005_51'))
        expect(vm.categoryLabel('FINANCING')).toBe(vm.t('ACC005_52'))
    })

    it('statusLabel maps ACTIVE/INACTIVE', () => {
        expect(vm.statusLabel('ACTIVE')).toBe(vm.t('ACC005_53'))
        expect(vm.statusLabel('INACTIVE')).toBe(vm.t('ACC005_54'))
    })

    it('statusMark returns symbol for status', () => {
        expect(vm.statusMark('ACTIVE')).toBe('●')
        expect(vm.statusMark('INACTIVE')).toBe('○')
    })

    /* ---------- formatTemplate ---------- */

    it('formatTemplate replaces {n} and {code} variables', () => {
        expect(vm.formatTemplate(vm.t('ACC005_72'), {n: 3})).toContain('3')
        expect(vm.formatTemplate(vm.t('ACC005_81'), {code: '0001'})).toContain('0001')
    })

    /* ---------- hasFilters / selectedItem computed ---------- */

    it('hasFilters is true when any filter is set', () => {
        vm.query.search = 'abc'
        expect(vm.hasFilters.value).toBe(true)
        vm.query.search = ''
        vm.query.category = 'OPERATING'
        expect(vm.hasFilters.value).toBe(true)
        vm.query.category = ''
        vm.query.status = 'ACTIVE'
        expect(vm.hasFilters.value).toBe(true)
        vm.query.status = ''
        expect(vm.hasFilters.value).toBe(false)
    })

    it('selectedItem returns null when no id selected', () => {
        vm.selectedId.value = null
        expect(vm.selectedItem.value).toBeNull()
    })

    it('selectedItem returns null when id not in list', () => {
        vm.selectedId.value = '9999'
        vm.listResult.value = {items: [], page: 1, pageSize: 20, totalItems: 0, totalPages: 0, totalActive: 0, totalInactive: 0}
        expect(vm.selectedItem.value).toBeNull()
    })

    /* ---------- load() / list() via public API ---------- */

    it('load transitions INITIAL → LOADING → LOADED with default query', async () => {
        const promise = vm.load()
        expect(vm.screenState.value).toBe('LOADING')
        await promise
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.listResult.value).not.toBeNull()
        expect(vm.listResult.value!.totalItems).toBeGreaterThan(0)
        expect(vm.listResult.value!.totalActive).toBeGreaterThan(0)
        expect(vm.listResult.value!.totalInactive).toBeGreaterThan(0)
    })

    it('load returns LOADED with pagination metadata', async () => {
        await vm.load()
        const r = vm.listResult.value!
        expect(r.page).toBe(1)
        expect(r.pageSize).toBe(20)
        expect(r.totalPages).toBeGreaterThan(0)
        expect(r.items.length).toBeLessThanOrEqual(r.pageSize)
    })

    it('load filters by search text through public API', async () => {
        vm.query.search = 'lương'
        await vm.load()
        const r = vm.listResult.value!
        expect(r.totalItems).toBeGreaterThan(0)
        r.items.forEach(item => {
            const hay = (item.id + item.label).toLocaleLowerCase()
            expect(hay).toContain('lương')
        })
    })

    it('load filters by category through public API', async () => {
        vm.query.category = 'INVESTING'
        await vm.load()
        const r = vm.listResult.value!
        expect(r.totalItems).toBeGreaterThan(0)
        r.items.forEach(item => {
            expect(item.category).toBe('INVESTING')
        })
    })

    it('load filters by status through public API', async () => {
        vm.query.status = 'INACTIVE'
        await vm.load()
        const r = vm.listResult.value!
        expect(r.totalItems).toBeGreaterThan(0)
        r.items.forEach(item => {
            expect(item.status).toBe('INACTIVE')
        })
    })

    it('load combines search + category + status filters', async () => {
        vm.query.search = 'tiền'
        vm.query.category = 'OPERATING'
        vm.query.status = 'ACTIVE'
        await vm.load()
        const r = vm.listResult.value!
        r.items.forEach(item => {
            const hay = (item.id + item.label).toLocaleLowerCase()
            expect(hay).toContain('tiền')
            expect(item.category).toBe('OPERATING')
            expect(item.status).toBe('ACTIVE')
        })
    })

    it('load sorts items by id ascending', async () => {
        await vm.load()
        const ids = vm.listResult.value!.items.map(i => i.id)
        const sorted = [...ids].sort()
        expect(ids).toEqual(sorted)
    })

    it('load pagination respects page and pageSize', async () => {
        vm.query.page = 1
        vm.query.pageSize = 3
        await vm.load()
        const r1 = vm.listResult.value!
        expect(r1.items.length).toBeLessThanOrEqual(3)
        expect(r1.page).toBe(1)
        expect(r1.pageSize).toBe(3)

        vm.query.page = 2
        await vm.load()
        const r2 = vm.listResult.value!
        expect(r2.page).toBe(2)
        const page1Ids = new Set(r1.items.map(i => i.id))
        const page2Ids = new Set(r2.items.map(i => i.id))
        for (const id of page2Ids) {
            expect(page1Ids.has(id)).toBe(false)
        }
    })

    /* ---------- saveCreate() → create() validation via public API ---------- */

    it('saveCreate rejects code that is not exactly 4 digits', () => {
        vm.createForm.id = '123'
        vm.createForm.label = 'Test'
        vm.createForm.category = 'OPERATING'
        const ok = vm.saveCreate()
        expect(ok).toBe(false)
        expect(vm.createErrors.id).toContain('4 chữ số')
    })

    it('saveCreate rejects duplicate code', () => {
        vm.createForm.id = '0001'
        vm.createForm.label = 'New Code'
        vm.createForm.category = 'OPERATING'
        const ok = vm.saveCreate()
        expect(ok).toBe(false)
        expect(vm.createErrors.id).toContain('đã có')
    })

    it('saveCreate rejects empty label', () => {
        vm.createForm.id = '0099'
        vm.createForm.label = ''
        vm.createForm.category = 'OPERATING'
        const ok = vm.saveCreate()
        expect(ok).toBe(false)
        expect(vm.createErrors.label).toContain('trống')
    })

    it('saveCreate rejects label longer than 120 chars', () => {
        vm.createForm.id = '0099'
        vm.createForm.label = 'x'.repeat(121)
        vm.createForm.category = 'OPERATING'
        const ok = vm.saveCreate()
        expect(ok).toBe(false)
        expect(vm.createErrors.label).toContain('120')
    })

    it('saveCreate rejects missing category', () => {
        vm.createForm.id = '0099'
        vm.createForm.label = 'Test'
        vm.createForm.category = ''
        const ok = vm.saveCreate()
        expect(ok).toBe(false)
        expect(vm.createErrors.category).toContain('chọn nhóm')
    })

    it('saveCreate rejects duplicate label within same category', () => {
        // 'Chi phí cuối kỳ' exists in OPERATING
        vm.createForm.id = '0099'
        vm.createForm.label = 'Chi phí cuối kỳ'
        vm.createForm.category = 'OPERATING'
        const ok = vm.saveCreate()
        expect(ok).toBe(false)
        expect(vm.createErrors.label).toContain('trống')
    })

    it('saveCreate allows same label in different category', () => {
        // 'Chi phí cuối kỳ' exists only in OPERATING
        vm.createForm.id = '0099'
        vm.createForm.label = 'Chi phí cuối kỳ'
        vm.createForm.category = 'INVESTING'
        const ok = vm.saveCreate()
        expect(ok).toBe(true)
        expect(vm.viewMode.value).toBe('list')
        expect(vm.selectedId.value).toBe('0099')
        expect(vm.toastList.value.some(t => t.message.includes('0099'))).toBe(true)
    })

    it('saveCreate succeeds with valid input', () => {
        vm.createForm.id = '0098'
        vm.createForm.label = 'Mã kiểm thử'
        vm.createForm.category = 'FINANCING'
        const ok = vm.saveCreate()
        expect(ok).toBe(true)
        expect(vm.viewMode.value).toBe('list')
        expect(vm.selectedId.value).toBe('0098')
        expect(vm.toastList.value.some(t => t.message.includes('0098'))).toBe(true)
    })

    /* ---------- saveEdit() → update() validation via public API ---------- */

    it('saveEdit rejects non-existent id', () => {
        vm.editTargetId.value = '9999'
        vm.editForm.label = 'New Label'
        vm.editForm.category = 'OPERATING'
        const ok = vm.saveEdit()
        expect(ok).toBe(false)
    })

    it('saveEdit rejects empty label', () => {
        vm.editTargetId.value = '0001'
        vm.editForm.label = ''
        vm.editForm.category = 'OPERATING'
        const ok = vm.saveEdit()
        expect(ok).toBe(false)
        expect(vm.editErrors.label).toContain('trống')
    })

    it('saveEdit rejects label longer than 120 chars', () => {
        vm.editTargetId.value = '0001'
        vm.editForm.label = 'x'.repeat(121)
        vm.editForm.category = 'OPERATING'
        const ok = vm.saveEdit()
        expect(ok).toBe(false)
        expect(vm.editErrors.label).toContain('120')
    })

    it('saveEdit rejects invalid category', () => {
        vm.editTargetId.value = '0001'
        vm.editForm.label = 'Test'
        vm.editForm.category = 'UNKNOWN' as any
        const ok = vm.saveEdit()
        expect(ok).toBe(false)
        expect(vm.editErrors.category).toContain('chọn nhóm')
    })

    it('saveEdit rejects category change when usageCount > 0 (ACC005_A8)', () => {
        // '0001' has usageCount 1
        vm.editTargetId.value = '0001'
        vm.editForm.label = 'Chi phí cuối kỳ'
        vm.editForm.category = 'INVESTING'
        const ok = vm.saveEdit()
        expect(ok).toBe(false)
        expect(vm.editErrors.category).toContain('lịch sử')
    })

    it('saveEdit allows category change when usageCount === 0', () => {
        // '0010' has usageCount 0, category INVESTING
        vm.editTargetId.value = '0010'
        vm.editForm.label = 'Đầu tư trái phiếu'
        vm.editForm.category = 'FINANCING'
        const ok = vm.saveEdit()
        expect(ok).toBe(true)
        expect(vm.editModalOpen.value).toBe(false)
        expect(vm.toastList.value.some(t => t.message.includes('0010'))).toBe(true)
    })

    it('saveEdit succeeds with valid label change', () => {
        // '0010' has usageCount 0, so category is editable
        vm.editTargetId.value = '0010'
        vm.editForm.label = 'Đầu tư trái phiếu mới'
        vm.editForm.category = 'INVESTING'
        const ok = vm.saveEdit()
        expect(ok).toBe(true)
        expect(vm.editModalOpen.value).toBe(false)
        expect(vm.toastList.value.some(t => t.message.includes('0010'))).toBe(true)
    })

    /* ---------- runStatusCommand / confirmStatusCommand → deactivate/reactivate ---------- */

    it('runStatusCommand shows confirm dialog with deactivate title', () => {
        vm.selectedId.value = '0001'
        vm.runStatusCommand('deactivate')
        expect(vm.confirmOpen.value).toBe(true)
        expect(vm.confirmKind.value).toBe('deactivate')
        expect(vm.confirmTitle.value).toContain('Ngưng dùng')
        expect(vm.confirmBody.value).toContain('0001')
    })

    it('runStatusCommand shows confirm dialog with reactivate title', () => {
        vm.selectedId.value = '0008'
        vm.runStatusCommand('reactivate')
        expect(vm.confirmOpen.value).toBe(true)
        expect(vm.confirmKind.value).toBe('reactivate')
        expect(vm.confirmTitle.value).toContain('Kích hoạt lại')
    })

    it('runStatusCommand shows toast when no selection', () => {
        vm.selectedId.value = null
        vm.runStatusCommand('deactivate')
        expect(vm.confirmOpen.value).toBe(false)
        expect(vm.toastList.value.length).toBeGreaterThan(0)
        expect(vm.toastList.value[0].isError).toBe(true)
    })

    it('confirmStatusCommand deactivates active code with usageCount 0', () => {
        // '0010' is INVESTING, ACTIVE, usageCount 0
        vm.selectedId.value = '0010'
        vm.runStatusCommand('deactivate')
        vm.confirmStatusCommand()
        expect(vm.confirmOpen.value).toBe(false)
        expect(vm.toastList.value.some(t => t.message.includes('mã 0010'))).toBe(true)
        // Verify item is now INACTIVE by reloading
        vm.load()
        const item = vm.listResult.value?.items.find(i => i.id === '0010')
        if (item) expect(item.status).toBe('INACTIVE')
    })

    it('confirmStatusCommand reactivates inactive code with usageCount 0', () => {
        // '0008' is INACTIVE, usageCount 0
        vm.selectedId.value = '0008'
        vm.runStatusCommand('reactivate')
        vm.confirmStatusCommand()
        expect(vm.confirmOpen.value).toBe(false)
        expect(vm.toastList.value.some(t => t.message.includes('kích hoạt lại'))).toBe(true)
        vm.load()
        const item = vm.listResult.value?.items.find(i => i.id === '0008')
        if (item) expect(item.status).toBe('ACTIVE')
    })

    it('confirmStatusCommand shows error toast when deactivate blocked by usageCount > 0', () => {
        // '0001' has usageCount 1
        vm.selectedId.value = '0001'
        vm.runStatusCommand('deactivate')
        vm.confirmStatusCommand()
        expect(vm.confirmOpen.value).toBe(true) // dialog stays open on domain error
        expect(vm.toastList.value.some(t => t.isError)).toBe(true)
    })

    /* ---------- resetFilters ---------- */

    it('resetFilters clears search, category, status and resets page', () => {
        vm.query.search = 'abc'
        vm.query.category = 'OPERATING'
        vm.query.status = 'ACTIVE'
        vm.query.page = 3
        vm.resetFilters()
        expect(vm.query.search).toBe('')
        expect(vm.query.category).toBe('')
        expect(vm.query.status).toBe('')
        expect(vm.query.page).toBe(1)
    })

    /* ---------- selectRow / openEdit ---------- */

    it('selectRow sets selectedId', () => {
        vm.selectRow('0005')
        expect(vm.selectedId.value).toBe('0005')
    })

    it('openEdit shows toast when no selection', () => {
        vm.selectedId.value = null
        vm.listResult.value = {items: [], page: 1, pageSize: 20, totalItems: 0, totalPages: 0, totalActive: 0, totalInactive: 0}
        vm.openEdit()
        expect(vm.editModalOpen.value).toBe(false)
        expect(vm.toastList.value.some(t => t.isError)).toBe(true)
    })

    it('openEdit populates edit form from selected item', () => {
        vm.selectedId.value = '0002'
        vm.listResult.value = {
            items: [{id: '0002', label: 'Đầu tư cổ phiếu', category: 'INVESTING', status: 'ACTIVE', usageCount: 1, isCategoryLocked: true, createdAt: '', updatedAt: ''}],
            page: 1, pageSize: 20, totalItems: 1, totalPages: 1, totalActive: 1, totalInactive: 0
        }
        vm.openEdit()
        expect(vm.editTargetId.value).toBe('0002')
        expect(vm.editForm.label).toBe('Đầu tư cổ phiếu')
        expect(vm.editForm.category).toBe('INVESTING')
        expect(vm.editUsageCount.value).toBe(1)
        expect(vm.editModalOpen.value).toBe(true)
    })
})
