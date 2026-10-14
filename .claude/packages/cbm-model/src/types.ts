/** CBM Wave 0/1 runtime types — machine-readable extract + engine I/O */

export type PeriodKind = 'year' | 'month' | 'col';

export interface CbmPeriod {
  col: number;
  letter: string;
  label: string;
  kind: PeriodKind;
  headerRow: number | null;
}

export interface CbmInputCell {
  id: string;
  sheet: string;
  row: number;
  col: number;
  a1: string;
  name: string;
  value: number | null;
  periodLabel: string | null;
  rowHasFormulas?: boolean;
}

export interface CbmDepRef {
  sheet: string;
  col: string;
  row: number;
  a1: string;
}

export interface CbmFormulaTemplate {
  id: string;
  sheet: string;
  row: number;
  metric: string;
  shape: string;
  representative: {a1: string; formula: string; col: number};
  deps: CbmDepRef[];
  cellCount: number;
  colRange: [number, number];
  seriesCached: Array<{
    periodLabel: string | null;
    col: number;
    a1: string;
    value: number | null;
  }>;
}

export interface CbmWave1Model {
  schemaVersion: string;
  source: string;
  wave: number;
  scopeSheets: string[];
  extractedAt: string;
  sheets: Array<{
    name: string;
    periods: CbmPeriod[];
    inputCount: number;
    templateCount: number;
  }>;
  inputs: CbmInputCell[];
  formulaTemplates: CbmFormulaTemplate[];
  stats: Record<string, number>;
}

export interface CbmParitySample {
  schemaVersion: string;
  note: string;
  metrics: Array<{
    metricId: string;
    sheet: string;
    metric: string;
    representativeFormula: string;
    periods: Array<{
      periodLabel: string;
      col: number;
      a1: string;
      value: number;
    }>;
  }>;
  metricCount: number;
}

export interface CbmSnapshot {
  schemaVersion: string;
  source: string;
  cells: Record<string, number>;
  cellCount: number;
}

/** Engine output: metricId → values aligned to period labels */
export type SeriesMap = Record<string, number[]>;
