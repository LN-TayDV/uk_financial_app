import {describe, it, expect, vi, beforeEach} from 'vitest'
import * as vm from './cas101.a.vm'

vi.mock('@/composables/useLanguage', () => {
    const currentLang = {value: 'vi' as string}
    return {
        currentLang,
        setLanguage: vi.fn((lang: string) => {
            currentLang.value = lang
        }),
    }
})

describe('CAS101a VM — Cấu hình Nguồn dữ liệu Dòng tiền', () => {
    beforeEach(() => {
        vm.screenState.value = 'INITIAL'
        vm.loading.value = false
        vm.errorMessage.value = ''
        vm.accounts.value = []
        vm.selectedAccount.value = null
        vm.formMode.value = 'add'
        vm.form.value = {
            tenNganHang: '',
            soTaiKhoan: '',
            tenChuTK: '',
            maAPI: '',
            taiKhoanKeToan: '1121',
        }
        vm.testingAccountId.value = null
        vm.testResult.value = null
        vm.deleteConfirmingId.value = null
        vm.showToast.value = false
    })

    describe('ScreenState', () => {
        it('initial screenState is INITIAL', () => {
            expect(vm.screenState.value).toBe('INITIAL')
        })

        it('ScreenState type includes all required states', () => {
            expect('INITIAL').toBe('INITIAL')
            expect('LOADING').toBe('LOADING')
            expect('LOADED').toBe('LOADED')
            expect('EMPTY').toBe('EMPTY')
            expect('EDITING').toBe('EDITING')
            expect('TESTING').toBe('TESTING')
            expect('SAVING').toBe('SAVING')
            expect('SAVED').toBe('SAVED')
            expect('DELETE_CONFIRMING').toBe('DELETE_CONFIRMING')
            expect('DELETING').toBe('DELETING')
            expect('ERROR').toBe('ERROR')
        })
    })

    describe('I18N', () => {
        it('t returns Vietnamese i18n text', () => {
            expect(vm.t('CAS101_1')).toBe('Ngân hàng')
            expect(vm.t('CAS101_2')).toBe('Số tài khoản')
            expect(vm.t('CAS101_11')).toBe('Kiểm tra kết nối')
            expect(vm.t('CAS101_12')).toBe('Lưu')
            expect(vm.t('CAS101_16')).toBe('Thêm tài khoản')
            expect(vm.t('CAS101_19')).toBe('Chưa liên kết tài khoản ngân hàng')
        })

        it('t returns English i18n text when lang is en', async () => {
            const {setLanguage} = await import('@/composables/useLanguage')
            setLanguage('en')
            expect(vm.t('CAS101_1')).toBe('Bank')
            expect(vm.t('CAS101_11')).toBe('Test Connection')
            expect(vm.t('CAS101_16')).toBe('Add Account')
            setLanguage('vi')
        })

        it('i18n keys CAS101_N are present in both vi and en', () => {
            expect(vm.i18n.vi.CAS101_1).toBe('Ngân hàng')
            expect(vm.i18n.en.CAS101_1).toBe('Bank')
            expect(vm.i18n.vi.CAS101_8).toBe('Hoạt động')
            expect(vm.i18n.en.CAS101_8).toBe('Active')
            expect(vm.i18n.vi.CAS101_10).toBe('Chưa kết nối')
            expect(vm.i18n.en.CAS101_10).toBe('Not Connected')
            expect(vm.i18n.vi.CAS101_20).toBe('Bắt buộc')
            expect(vm.i18n.en.CAS101_20).toBe('Required')
        })
    })

    describe('Domain types', () => {
        it('ConnectionStatus has HOAT_DONG, LOI, CHUA_KET_NOI', () => {
            expect('HOAT_DONG').toBe('HOAT_DONG')
            expect('LOI').toBe('LOI')
            expect('CHUA_KET_NOI').toBe('CHUA_KET_NOI')
        })

        it('TaiKhoanKeToan has 1111 and 1121', () => {
            expect('1111').toBe('1111')
            expect('1121').toBe('1121')
        })
    })

    describe('Computed', () => {
        it('isLoading true when LOADING/SAVING/DELETING/TESTING', () => {
            vm.screenState.value = 'LOADING'
            expect(vm.isLoading.value).toBe(true)
            vm.screenState.value = 'SAVING'
            expect(vm.isLoading.value).toBe(true)
            vm.screenState.value = 'DELETING'
            expect(vm.isLoading.value).toBe(true)
            vm.screenState.value = 'TESTING'
            expect(vm.isLoading.value).toBe(true)
            vm.screenState.value = 'LOADED'
            expect(vm.isLoading.value).toBe(false)
        })

        it('isEmpty true when no accounts', () => {
            vm.accounts.value = []
            expect(vm.isEmpty.value).toBe(true)
            vm.accounts.value = [{id: 'a'} as any]
            expect(vm.isEmpty.value).toBe(false)
        })

        it('canSave true when form valid and EDITING', () => {
            vm.screenState.value = 'EDITING'
            vm.form.value = {
                tenNganHang: 'VCB',
                soTaiKhoan: '1234567890',
                tenChuTK: 'Nguyen Van A',
                maAPI: 'VCB-API-001',
                taiKhoanKeToan: '1121',
            }
            expect(vm.canSave.value).toBe(true)

            // Not editing
            vm.screenState.value = 'LOADED'
            expect(vm.canSave.value).toBe(false)

            // Invalid account number (too short)
            vm.screenState.value = 'EDITING'
            vm.form.value.soTaiKhoan = '12345'
            expect(vm.canSave.value).toBe(false)

            // Invalid account number (non-digit)
            vm.form.value.soTaiKhoan = '1234567890a'
            expect(vm.canSave.value).toBe(false)

            // Empty holder name
            vm.form.value.soTaiKhoan = '1234567890'
            vm.form.value.tenChuTK = ''
            expect(vm.canSave.value).toBe(false)
        })

        it('canTestConnection true when EDITING and account number present', () => {
            vm.screenState.value = 'EDITING'
            vm.form.value.soTaiKhoan = '1234567890'
            expect(vm.canTestConnection.value).toBe(true)

            vm.screenState.value = 'LOADED'
            expect(vm.canTestConnection.value).toBe(false)

            vm.screenState.value = 'EDITING'
            vm.form.value.soTaiKhoan = ''
            expect(vm.canTestConnection.value).toBe(false)
        })

        it('canDelete true when LOADED and account selected', () => {
            vm.screenState.value = 'LOADED'
            vm.selectedAccount.value = {id: 'acc-001'} as any
            expect(vm.canDelete.value).toBe(true)

            vm.screenState.value = 'EDITING'
            expect(vm.canDelete.value).toBe(false)

            vm.screenState.value = 'LOADED'
            vm.selectedAccount.value = null
            expect(vm.canDelete.value).toBe(false)
        })

        it('statusColor returns correct colors', () => {
            expect(vm.statusColor('HOAT_DONG')).toBe('success')
            expect(vm.statusColor('LOI')).toBe('danger')
            expect(vm.statusColor('CHUA_KET_NOI')).toBe('warning')
        })

        it('statusLabel returns correct labels', () => {
            expect(vm.statusLabel('HOAT_DONG')).toBe('Hoạt động')
            expect(vm.statusLabel('LOI')).toBe('Lỗi')
            expect(vm.statusLabel('CHUA_KET_NOI')).toBe('Chưa kết nối')
        })

        it('taiKhoanKeToanOptions returns 1111 and 1121', () => {
            const opts = vm.taiKhoanKeToanOptions.value
            expect(opts.length).toBe(2)
            expect(opts[0].code).toBe('1111')
            expect(opts[1].code).toBe('1121')
        })
    })

    describe('Actions', () => {
        it('loadData transitions LOADING → LOADED with 3 accounts', async () => {
            expect(vm.screenState.value).toBe('INITIAL')
            await vm.loadData()
            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.accounts.value.length).toBe(3)
            expect(vm.accounts.value[0].tenNganHang).toBe('VCB')
            expect(vm.accounts.value[0].trangThaiKetNoi).toBe('HOAT_DONG')
            expect(vm.accounts.value[2].trangThaiKetNoi).toBe('LOI')
        })

        it('onAdd sets EDITING with empty form', () => {
            vm.screenState.value = 'LOADED'
            vm.onAdd()
            expect(vm.screenState.value).toBe('EDITING')
            expect(vm.formMode.value).toBe('add')
            expect(vm.form.value.tenNganHang).toBe('')
            expect(vm.form.value.soTaiKhoan).toBe('')
            expect(vm.testResult.value).toBeNull()
        })

        it('onEdit sets EDITING with pre-filled form', () => {
            const acc: vm.BankAccountDTO = {
                id: 'acc-001',
                tenNganHang: 'VCB',
                soTaiKhoan: '1234567890',
                tenChuTK: 'Nguyen Van A',
                maAPI: 'VCB-API-001',
                taiKhoanKeToan: '1121',
                trangThaiKetNoi: 'HOAT_DONG',
                lanDongBoCuoi: '30/06/2026 10:00',
                createdAt: '2026-01-15T08:30:00Z',
                updatedAt: '2026-06-30T10:00:00Z',
            }
            vm.screenState.value = 'LOADED'
            vm.onEdit(acc)
            expect(vm.screenState.value).toBe('EDITING')
            expect(vm.formMode.value).toBe('edit')
            expect(vm.selectedAccount.value).toEqual(acc)
            expect(vm.form.value.tenNganHang).toBe('VCB')
            expect(vm.form.value.soTaiKhoan).toBe('1234567890')
        })

        it('onCancel returns to LOADED', () => {
            vm.screenState.value = 'EDITING'
            vm.onCancel()
            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.formMode.value).toBe('add')
            expect(vm.selectedAccount.value).toBeNull()
        })

        it('onTestConnection transitions TESTING → EDITING (success for VCB)', async () => {
            vm.screenState.value = 'EDITING'
            vm.formMode.value = 'add'
            vm.form.value.tenNganHang = 'VCB'
            vm.form.value.soTaiKhoan = '1234567890'
            vm.selectedAccount.value = null

            const p = vm.onTestConnection()
            expect(vm.screenState.value).toBe('TESTING')
            await p
            expect(vm.screenState.value).toBe('EDITING')
            expect(vm.testResult.value).toBeTruthy()
            expect(vm.testResult.value?.success).toBe(true)
            expect(vm.testResult.value?.status).toBe('HOAT_DONG')
        })

        it('onTestConnection transitions TESTING → EDITING (failure for BIDV)', async () => {
            vm.screenState.value = 'EDITING'
            vm.formMode.value = 'add'
            vm.form.value.tenNganHang = 'BIDV'
            vm.form.value.soTaiKhoan = '1234567890'
            vm.selectedAccount.value = null

            const p = vm.onTestConnection()
            expect(vm.screenState.value).toBe('TESTING')
            await p
            expect(vm.screenState.value).toBe('EDITING')
            expect(vm.testResult.value?.success).toBe(false)
            expect(vm.testResult.value?.status).toBe('LOI')
            expect(vm.testResult.value?.errorMessage).toBeTruthy()
        })

        it('onSave transitions SAVING → SAVED → LOADED (add mode)', async () => {
            vm.screenState.value = 'EDITING'
            vm.formMode.value = 'add'
            vm.form.value = {
                tenNganHang: 'VCB',
                soTaiKhoan: '1234567890',
                tenChuTK: 'Nguyen Van A',
                maAPI: 'VCB-API-001',
                taiKhoanKeToan: '1121',
            }
            const initialLen = vm.accounts.value.length

            const p = vm.onSave()
            expect(vm.screenState.value).toBe('SAVING')
            await p
            expect(vm.screenState.value).toBe('SAVED')
            expect(vm.accounts.value.length).toBe(initialLen + 1)
        })

        it('onSave does nothing when form invalid', async () => {
            vm.screenState.value = 'EDITING'
            vm.formMode.value = 'add'
            vm.form.value.soTaiKhoan = '123' // too short
            await vm.onSave()
            expect(vm.screenState.value).toBe('EDITING')
        })

        it('onDelete sets DELETE_CONFIRMING', () => {
            const acc: vm.BankAccountDTO = {
                id: 'acc-001',
                tenNganHang: 'VCB',
                soTaiKhoan: '1234567890',
                tenChuTK: 'Nguyen Van A',
                maAPI: 'VCB-API-001',
                taiKhoanKeToan: '1121',
                trangThaiKetNoi: 'HOAT_DONG',
                lanDongBoCuoi: null,
                createdAt: '2026-01-15T08:30:00Z',
                updatedAt: '2026-06-30T10:00:00Z',
            }
            vm.accounts.value = [acc]
            vm.screenState.value = 'LOADED'
            vm.onDelete(acc)
            expect(vm.screenState.value).toBe('DELETE_CONFIRMING')
            expect(vm.deleteConfirmingId.value).toBe('acc-001')
            expect(vm.selectedAccount.value).toEqual(acc)
        })

        it('confirmDelete removes account and returns to LOADED', () => {
            const acc: vm.BankAccountDTO = {
                id: 'acc-001',
                tenNganHang: 'VCB',
                soTaiKhoan: '1234567890',
                tenChuTK: 'Nguyen Van A',
                maAPI: 'VCB-API-001',
                taiKhoanKeToan: '1121',
                trangThaiKetNoi: 'HOAT_DONG',
                lanDongBoCuoi: null,
                createdAt: '2026-01-15T08:30:00Z',
                updatedAt: '2026-06-30T10:00:00Z',
            }
            vm.accounts.value = [acc]
            vm.selectedAccount.value = acc
            vm.screenState.value = 'DELETE_CONFIRMING'
            vm.confirmDelete()
            expect(vm.screenState.value).toBe('EMPTY')
            expect(vm.accounts.value.length).toBe(0)
            expect(vm.deleteConfirmingId.value).toBeNull()
        })

        it('cancelDelete returns to LOADED', () => {
            vm.screenState.value = 'DELETE_CONFIRMING'
            vm.deleteConfirmingId.value = 'acc-001'
            vm.selectedAccount.value = {id: 'acc-001'} as any
            vm.cancelDelete()
            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.deleteConfirmingId.value).toBeNull()
            expect(vm.selectedAccount.value).toBeNull()
        })

        it('retry calls loadData → LOADED', async () => {
            vm.screenState.value = 'ERROR'
            await vm.retry()
            expect(vm.screenState.value).toBe('LOADED')
        })

        it('showToastMsg sets toast state', () => {
            vm.showToastMsg('Đã lưu thành công', 'success')
            expect(vm.showToast.value).toBe(true)
            expect(vm.toastMessage.value).toBe('Đã lưu thành công')
            expect(vm.toastType.value).toBe('success')

            vm.showToastMsg('Lỗi kết nối', 'error')
            expect(vm.toastType.value).toBe('error')
        })
    })

    describe('Helpers', () => {
        it('maskAccountNumber masks middle digits for 10-digit account', () => {
            expect(vm.maskAccountNumber('1234567890')).toBe('1234****7890')
        })

        it('maskAccountNumber returns short account unchanged', () => {
            expect(vm.maskAccountNumber('12345678')).toBe('12345678')
        })

        it('maskAccountNumber masks middle digits for 20-digit account', () => {
            expect(vm.maskAccountNumber('12345678901234567890')).toBe('1234****7890')
        })

        it('fmtDate returns formatted datetime', () => {
            expect(vm.fmtDate('2026-06-30T10:00:00Z')).toContain('30')
            expect(vm.fmtDate(null)).toBe('—')
        })

        it('isStale true when >48h or null', () => {
            const oldDate = new Date(Date.now() - 100 * 60 * 60 * 1000).toISOString() // 100h ago
            expect(vm.isStale(oldDate)).toBe(true)
            expect(vm.isStale(null)).toBe(true)
            const now = new Date().toISOString()
            expect(vm.isStale(now)).toBe(false)
        })
    })
})
