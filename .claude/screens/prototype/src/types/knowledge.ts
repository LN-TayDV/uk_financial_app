// Knowledge provider types for Step 6 financial data

// Metric Registry Entry
export interface MetricRegistryEntry {
    metricId: string;
    canonicalName: string;
    aliases: string[];
    definition: string;
    unit: 'PERCENT' | 'RATIO' | 'CURRENCY' | 'NUMBER';
    valueType: 'PERCENT' | 'RATIO' | 'CURRENCY' | 'NUMBER';
    dataFrequency: 'ON_DEMAND' | 'DAILY' | 'MONTHLY' | 'ANNUAL';
    geographicScope: string;
    industryScope: string;
    measuredEntity: string;
    calculationMethod: 'INPUT' | 'FORMULA';
    references: Array<{
        sourceFile: string;
        sourceSheet: string;
        sourceCell: string;
        url?: string;
    }>;
    verificationStatus: 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'DERIVED' | 'PENDING' | 'FAILED';
    usageConstraints?: string[];
    relatedMetrics: {
        dependsOn: string[];
        dependedOn: string[];
    };
    step1FormulaId?: string;
    step2DomainConcept?: string;
    currentValue?: number | string; // Current value for quick access (resolved from historical observations)
    evidence: {
        source: string;
        excerpt: string;
        confidence: 'HIGH' | 'MEDIUM' | 'LOW';
    };
}

// Historical Observation
export interface HistoricalObservation {
    metricId: string;
    value: number;
    unit: 'PERCENT' | 'RATIO' | 'CURRENCY' | 'NUMBER';
    dataFrequency: 'ON_DEMAND' | 'DAILY' | 'MONTHLY' | 'ANNUAL';
    period: string; // e.g., '2026'
    effectiveDate: string; // ISO date
    geographicScope: string;
    industryScope: string;
    measuredEntity: string;
    sourceArtifact: string;
    sourceSheet: string;
    sourceCell: string;
    methodologyVersion: string;
    verificationStatus: 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'DERIVED' | 'PENDING' | 'FAILED';
    provenanceChain: string[];
}

// Formula Registry Entry
export interface FormulaRegistryEntry {
    formulaId: string;
    sourceFile: string;
    sourceSheet: string;
    sourceCell: string;
    rawFormula: string; // Excel formula string
    inputs: string[]; // cell references
    dependsOn: string[]; // metricIds
    financialMeaning: string;
    unit: 'PERCENT' | 'RATIO' | 'CURRENCY' | 'NUMBER';
    applicabilityConditions: string;
    missingDataHandling: string;
    expectedOutput: string;
    verificationStatus: 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'DERIVED' | 'PENDING' | 'FAILED';
    relatedMetricId: string;
}

// Knowledge Provider Interface
export interface KnowledgeProvider {
    // Metrics
    getMetric(id: string): MetricRegistryEntry | undefined;

    getMetrics(): MetricRegistryEntry[];

    // Historical Observations
    getHistoricalObservations(metricId?: string, filters?: Partial<HistoricalObservation>): HistoricalObservation[];

    // Formulas
    getFormula(id: string): FormulaRegistryEntry | undefined;

    getFormulas(): FormulaRegistryEntry[];
}


