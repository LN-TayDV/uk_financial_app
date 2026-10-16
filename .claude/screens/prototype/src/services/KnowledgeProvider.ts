import {FormulaRegistryEntry, HistoricalObservation, KnowledgeProvider, MetricRegistryEntry} from '@/types/knowledge';
import metricData from '@/assets/data/metric_registry.json' assert {type: 'json'};
import historicalData from '@/assets/data/phase6_3_historical_data_domain.json' assert {type: 'json'};
import formulaData from '@/assets/data/phase6_4_formula_registry.json' assert {type: 'json'};

// Helper to deep copy (if needed)
function deepClone<T>(obj: T): T {
    return JSON.parse(JSON.stringify(obj));
}

export class DataSourceClass implements KnowledgeProvider {
    private metrics: MetricRegistryEntry[];
    private historicalObservations: HistoricalObservation[];
    private formulas: FormulaRegistryEntry[];

    constructor() {
        // Cast the imported data to appropriate types
        this.metrics = metricData as MetricRegistryEntry[];
        this.historicalObservations = historicalData as HistoricalObservation[];
        this.formulas = formulaData as FormulaRegistryEntry[];
    }

    // Metrics
    getMetric(id: string): MetricRegistryEntry | undefined {
        return this.metrics.find(m => m.metricId === id);
    }

    getMetrics(): MetricRegistryEntry[] {
        return deepClone(this.metrics);
    }

    // Historical Observations
    getHistoricalObservations(metricId?: string, filters?: Partial<HistoricalObservation>): HistoricalObservation[] {
        let result = [...this.historicalObservations];
        if (metricId) {
            result = result.filter(obs => obs.metricId === metricId);
        }
        if (filters) {
            for (const [key, value] of Object.entries(filters)) {
                // @ts-ignore: we assume key exists on HistoricalObservation
                result = result.filter(obs => obs[key as keyof HistoricalObservation] === value);
            }
        }
        return deepClone(result);
    }

    // Formulas
    getFormula(id: string): FormulaRegistryEntry | undefined {
        return this.formulas.find(f => f.formulaId === id);
    }

    getFormulas(): FormulaRegistryEntry[] {
        return deepClone(this.formulas);
    }
}


