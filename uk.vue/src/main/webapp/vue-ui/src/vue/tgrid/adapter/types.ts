/**
 * ntsgrid â€Etypes (igGrid $.fn.ntsGrid
 */
import type {TGridColumn, TGridFeature, TGridNtsControl, TGridOptions} from '../types';

export interface NtsGridColumn extends TGridColumn {
    showHeaderCheckbox?: boolean;
    hiddenRows?: any[];
    ntsType?: 'code' | 'comboCode' | string;
    headerIcon?: boolean;
    click?: (rowId: any, columnKey: string) => void;
}

export interface NtsGridStorageFeature {
    name: 'Storage';
    type?: 'Local' | 'Remote';
    loadPath?: string;
    savePath?: string;
}

export interface NtsGridLoadOnDemandFeature {
    name: 'LoadOnDemand';

    [key: string]: any;
}

export type NtsGridFeature =
    | TGridFeature
    | NtsGridStorageFeature
    | NtsGridLoadOnDemandFeature
    | { name: string; [key: string]: any };

export interface NtsGridOptions {
    primaryKey: string;
    columns: NtsGridColumn[];
    dataSource: Record<string, any>[];
    ntsControls?: TGridNtsControl[];
    features?: NtsGridFeature[];
    ntsFeatures?: NtsGridFeature[];
    width?: number | string;
    height?: number | string;
    rows?: number;
    hidePrimaryKey?: boolean;
    autoCommit?: boolean;
    autoFitWindow?: boolean;
    gridId?: string;
    virtualization?: boolean;

    [key: string]: any;
}

/** Vue to convert */
export type NtsGridVueOptions = TGridOptions;

export type NtsGridActionName =
    | 'errors'
    | 'updateRow'
    | 'setState'
    | 'updatedCells'
    | 'enableNtsControlAt'
    | 'enableNtsControls'
    | 'disableNtsControlAt'
    | 'disableNtsControls'
    | 'directEnter'
    | 'checkAll'
    | 'uncheckAll'
    | 'headerText'
    | 'selectedSheet'
    | 'clearRowStates'
    | 'resetOrigDataSource'
    | 'destroy';

/** NtsGrid Vue component expose API */
export interface NtsGridVueApi {
    updateRow?(rowId: any, object: Record<string, any>): void;

    setState?(rowId: any, key: string, states: string[]): void;

    errors?(allPages?: boolean): any[];

    updatedCells?(allSheets?: boolean): any[];

    enableNtsControlAt?(rowId: any, key: string, controlType?: string): void;

    disableNtsControlAt?(rowId: any, key: string, controlType?: string): void;

    enableNtsControls?(columnKey: string, controlType?: string, header?: boolean): void;

    disableNtsControls?(columnKey: string, controlType?: string, header?: boolean): void;

    checkAll?(columnKey: string): void;

    uncheckAll?(columnKey: string): void;

    clearRowStates?(rowIds: any[]): void;

    selectedSheet?(): string;

    destroy?(): void;

    directEnter?(to?: string | boolean): void;

    setHeaderText?(key: string, text: string, group?: string): void;

    resetOrigDataSource?(ds?: Record<string, any>[]): void;

    [key: string]: any;
}
