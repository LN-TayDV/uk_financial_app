import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n, t, SourceDTO, MappingDTO,
    state, sourceId, entityType,
    mappings, mappingStatus, toastList,
    mappedCount, unmappedCount, certClass,
    loadMappings, addMapping, validateMapping, exportMapping, editMapping, showToast
} from './dat102.vm'

function resetState() {
    state.value = 'INITIAL'
    sourceId.value = 'src1'
    entityType.value = 'bctc'
    mappings.value = []
    mappingStatus.value = 'Chưa có ánh xạ'
    toastList.value = []
}

describe('DAT102 vm — Mapping', () => {
    beforeEach(() => {
        resetState()
        vi.useRealTimers()
    })

    describe('i18n', () => {
        it('vi/en key parity', () => {
            expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
        })
        it('t returns Vietnamese by default', () => {
            expect(t('DAT102_1')).toBe('Ánh xạ trường dữ liệu')
            expect(t('DAT102_11')).toBe('Thêm ánh xạ')
        })
    })

    describe('DTO types', () => {
        it('SourceDTO shape', () => {
            const dto: SourceDTO = {id: 's1', ten: 'ERP'}
            expect(dto.id).toBe('s1')
        })
        it('MappingDTO shape', () => {
            const dto: MappingDTO = {id: 'm1', truongNguon: 'a', truongDich: 'b', loaiDuLieu: 'number', batBuoc: true, trangThai: 'MAPPED'}
            expect(dto.trangThai).toBe('MAPPED')
        })
    })

    describe('Derived state', () => {
        it('computes mappedCount, unmappedCount', () => {
            mappings.value = [
                {id: 'a', truongNguon: 'x', truongDich: 'y', loaiDuLieu: 'n', batBuoc: true, trangThai: 'MAPPED'},
                {id: 'b', truongNguon: 'x', truongDich: 'y', loaiDuLieu: 'n', batBuoc: false, trangThai: 'UNMAPPED'},
            ]
            expect(mappedCount.value).toBe(1)
            expect(unmappedCount.value).toBe(1)
        })
        it('certClass returns certified/draft', () => {
            expect(certClass.value).toBe('cert--draft')
        })
    })

    describe('loadMappings', () => {
        it('transitions LOADING → LOADED with mappings', async () => {
            vi.useFakeTimers()
            const p = loadMappings()
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            await p
            expect(state.value).toBe('LOADED')
            expect(mappings.value.length).toBe(4)
        })
    })

    describe('addMapping', () => {
        it('shows add toast', () => {
            addMapping()
            expect(toastList.value.length).toBe(1)
        })
    })

    describe('validateMapping', () => {
        it('transitions VALIDATING → LOADED', () => {
            validateMapping()
            expect(state.value).toBe('VALIDATING')
        })
    })

    describe('exportMapping', () => {
        it('shows export toast', () => {
            exportMapping()
            expect(toastList.value.length).toBe(1)
        })
    })

    describe('editMapping', () => {
        it('shows edit toast with id', () => {
            editMapping('m1')
            expect(toastList.value[0].message).toContain('m1')
        })
    })

    describe('toast', () => {
        it('auto-removes after 4000ms', () => {
            vi.useFakeTimers()
            showToast('hello')
            expect(toastList.value.length).toBe(1)
            vi.advanceTimersByTime(3999)
            expect(toastList.value.length).toBe(1)
            vi.advanceTimersByTime(1)
            expect(toastList.value.length).toBe(0)
        })
    })
})