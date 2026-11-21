import {describe, expect, it} from 'vitest'
import type {EChartsOption} from 'echarts'
import {mergeScenarioOption, type ScenarioSeries} from './finoraScenario'

const baseOption = (): EChartsOption => ({
    xAxis: {type: 'category', data: ['2024', '2025', '2026']},
    yAxis: {type: 'value'},
    legend: {data: ['FCFF cơ sở']},
    series: [
        {
            name: 'FCFF cơ sở',
            type: 'line',
            data: [100, 120, 150],
        },
    ],
})

const scenario = (name = 'WACC +100 bps'): ScenarioSeries => ({
    name,
    series: {
        type: 'line',
        data: [95, 110, 130],
    },
})

describe('finoraScenario — gộp lớp overlay kịch bản', () => {
    it('giữ nguyên series gốc và thêm series kịch bản', () => {
        const merged = mergeScenarioOption(baseOption(), scenario())
        const series = merged.series as Array<{name?: string}>
        expect(series).toHaveLength(2)
        expect(series[0].name).toBe('FCFF cơ sở')
        expect(series[1].name).toBe('WACC +100 bps')
    })

    it('không mutate option gốc', () => {
        const base = baseOption()
        const before = JSON.stringify(base)
        mergeScenarioOption(base, scenario())
        expect(JSON.stringify(base)).toBe(before)
    })

    it('series overlay kiểu line được vẽ đường đứt để phân biệt với base', () => {
        const merged = mergeScenarioOption(baseOption(), scenario())
        const series = merged.series as Array<{name?: string; lineStyle?: {type?: string}}>
        expect(series[1].lineStyle?.type).toBe('dashed')
    })

    it('thêm tên kịch bản vào legend (dedup)', () => {
        const merged = mergeScenarioOption(baseOption(), scenario())
        const legend = merged.legend as {data: string[]}
        expect(legend.data).toContain('WACC +100 bps')
        expect(legend.data).toHaveLength(2)
    })

    it('không thêm trùng tên vào legend', () => {
        const merged = mergeScenarioOption(baseOption(), scenario('FCFF cơ sở'))
        const legend = merged.legend as {data: string[]}
        expect(legend.data).toHaveLength(1)
    })

    it('scenario = null → trả option sao chép, không thêm series', () => {
        const merged = mergeScenarioOption(baseOption(), null)
        expect(merged.series).toHaveLength(1)
    })

    it('hỗ trợ scenario nhiều series', () => {
        const sc: ScenarioSeries = {
            name: 'Kịch bản lạc quan',
            series: [
                {type: 'line', data: [1, 2, 3]},
                {type: 'bar', data: [3, 2, 1]},
            ],
        }
        const merged = mergeScenarioOption(baseOption(), sc)
        expect(merged.series).toHaveLength(3)
    })
})
