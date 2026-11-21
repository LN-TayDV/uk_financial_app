import {describe, expect, it} from 'vitest'
import {finora, fillTemplate, useFinoraI18n} from './finora'

describe('i18n finora — namespace tiếng Việt/English', () => {
    it('có cặp vi/en cân đối (đủ key hai phía)', () => {
        const viKeys = Object.keys(finora.vi).sort()
        const enKeys = Object.keys(finora.en).sort()
        expect(enKeys).toEqual(viKeys)
    })

    it('fillTemplate điền placeholder', () => {
        expect(fillTemplate(finora.vi.TABLE_A11Y_ANNOUNCE_PAGE, {page: 2, total: 10}))
            .toBe('Đang xem trang 2/10')
        expect(fillTemplate(finora.en.COMBOBOX_A11Y_SELECTED, {count: 3}))
            .toBe('3 selected')
    })

    it('useFinoraI18n().t trả chuỗi theo ngôn ngữ hiện tại', () => {
        const {t} = useFinoraI18n()
        expect(t('TABLE_EMPTY')).toBeDefined()
        expect(t('KHONG_CO_TRONG_DANH_SACH')).toBe('KHONG_CO_TRONG_DANH_SACH') // fallback = key
    })

    it('useFinoraI18n().fin có đầy đủ string theo ngôn ngữ hiện hành', () => {
        const {fin} = useFinoraI18n()
        expect(fin.value.TABLE_EMPTY).toBeTruthy()
        expect(fin.value.MATRIX_EMPTY).toBeTruthy()
    })

    it('hai ngôn ngữ không trùng chuỗi mặc định (vi khác en)', () => {
        expect(finora.vi.TABLE_EMPTY).not.toBe(finora.en.TABLE_EMPTY)
    })
})
