import { describe, it, expect, beforeEach, vi } from 'vitest'
import { i18n, t, allSecurities, loading, searchQuery, exchange, assetType, watchlist, results, loadData, search, addToWatchlist, formatCurrency, formatVolume, showToast, toastList } from './sec001.vm'

function getSec(ticker: string) {
    return allSecurities.value.find(s => s.ticker === ticker)!
}

describe('SEC001 vm — Securities Search', () => {
    beforeEach(() => {
        searchQuery.value = ''
        exchange.value = ''
        assetType.value = ''
        watchlist.value = []
        toastList.value = []
        loading.value = false
        vi.useRealTimers()
    })

    it('i18n vi/en parity', () => {
        expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
    })

    it('t returns Vietnamese by default', () => {
        expect(t('SEC001_2')).toBe('Tìm kiếm chứng khoán')
    })

    it('results has all 10 securities with no filter', () => {
        expect(results.value.length).toBe(allSecurities.value.length)
    })

    it('searchQuery filters by ticker case-insensitively', () => {
        searchQuery.value = 'vnm'
        expect(results.value.map(s => s.ticker)).toEqual(['VNM'])
    })

    it('searchQuery filters by name', () => {
        searchQuery.value = 'Vinamilk'
        expect(results.value.map(s => s.ticker)).toEqual(['VNM'])
    })

    it('searchQuery filters by partial name', () => {
        searchQuery.value = 'techcombank'
        expect(results.value.map(s => s.ticker)).toEqual(['TCB'])
    })

    it('exchange filter restricts to HOSE', () => {
        exchange.value = 'HOSE'
        expect(results.value.every(s => s.exchange === 'HOSE')).toBe(true)
        expect(results.value.length).toBe(allSecurities.value.filter(s => s.exchange === 'HOSE').length)
    })

    it('assetType filter restricts to etf', () => {
        assetType.value = 'etf'
        expect(results.value.map(s => s.ticker)).toEqual(['E1VFVN30'])
    })

    it('combined search + exchange + assetType filters', () => {
        searchQuery.value = 'fpt'
        exchange.value = 'HOSE'
        assetType.value = 'stock'
        expect(results.value.map(s => s.ticker)).toEqual(['FPT'])
    })

    it('searchQuery with no match yields empty results', () => {
        searchQuery.value = 'ZZZNOSUCHTICKER'
        expect(results.value.length).toBe(0)
    })

    it('exchange filter with no matching sector yields empty', () => {
        exchange.value = 'HNX'
        // allSecurities has no HNX entries
        expect(results.value.length).toBe(0)
    })

    it('clearing filter restores all results', () => {
        searchQuery.value = 'vnm'
        expect(results.value.length).toBe(1)
        searchQuery.value = ''
        exchange.value = ''
        assetType.value = ''
        expect(results.value.length).toBe(allSecurities.value.length)
    })

    it('loadData transitions loading state', async () => {
        vi.useFakeTimers()
        const p = loadData()
        expect(loading.value).toBe(true)
        vi.advanceTimersByTime(300)
        await p
        expect(loading.value).toBe(false)
    })

    it('search() calls loadData', async () => {
        vi.useFakeTimers()
        const p = search()
        expect(loading.value).toBe(true)
        vi.advanceTimersByTime(300)
        await p
        expect(loading.value).toBe(false)
    })

    it('addToWatchlist pushes row and shows success toast', () => {
        const vnm = getSec('VNM')
        addToWatchlist(vnm)
        expect(watchlist.value.length).toBe(1)
        expect(watchlist.value[0].ticker).toBe('VNM')
        expect(toastList.value.length).toBe(1)
        expect(toastList.value[0].isError).toBe(false)
        expect(toastList.value[0].message).toBe(t('SEC001_56'))
    })

    it('addToWatchlist duplicate shows error toast and does not push again', () => {
        const vnm = getSec('VNM')
        addToWatchlist(vnm)
        addToWatchlist(vnm)
        expect(watchlist.value.length).toBe(1)
        expect(toastList.value.length).toBe(2)
        expect(toastList.value[1].isError).toBe(true)
        expect(toastList.value[1].message).toBe(t('SEC001_30'))
    })

    it('showToast auto-removes after 4000ms', () => {
        vi.useFakeTimers()
        showToast('hello')
        expect(toastList.value.length).toBe(1)
        vi.advanceTimersByTime(3999)
        expect(toastList.value.length).toBe(1)
        vi.advanceTimersByTime(1)
        expect(toastList.value.length).toBe(0)
    })

    it('formatCurrency formats trillion-scale VND', () => {
        const out = formatCurrency(149000000000000)
        expect(out).toContain('nghìn tỷ')
    })

    it('formatCurrency formats billion-scale VND', () => {
        const out = formatCurrency(520000000000)
        expect(out).toContain('tỷ')
    })

    it('formatCurrency formats below billion with locale', () => {
        const out = formatCurrency(85000)
        expect(out).toContain('85.000')
    })

    it('formatVolume formats million-scale', () => {
        expect(formatVolume(4820000)).toContain('M')
    })

    it('formatVolume formats thousand-scale', () => {
        expect(formatVolume(5600)).toContain('K')
    })

    it('formatVolume formats below thousand with locale', () => {
        expect(formatVolume(850)).toContain('850')
    })
})