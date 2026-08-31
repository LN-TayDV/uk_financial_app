/**
 * ntsgrid ? igGrid options to TGridOptions convertVue engine)
 */
import type {TGridFeature} from '../types';
import {FEATURE} from '../types';
import {IG_FEATURE, NTS_FEATURE} from './constants';
import type {NtsGridFeature, NtsGridOptions, NtsGridVueOptions} from './types';

function mapFeature(f: NtsGridFeature): NtsGridFeature | null {
    const {name, ...rest} = f;
    switch (name) {
        case IG_FEATURE.COLUMN_FIX:
            return {...rest, name: FEATURE.COLUMN_FIX};
        case IG_FEATURE.PAGING:
            return {...rest, name: FEATURE.PAGING};
        case IG_FEATURE.SHEET:
            return {...rest, name: FEATURE.SHEET};
        case NTS_FEATURE.COPY_PASTE:
            return {...rest, name: FEATURE.COPY};
        case IG_FEATURE.RESIZING:
            return {...rest, name: FEATURE.RESIZING};
        case NTS_FEATURE.STORAGE:
            return {...rest, name: FEATURE.WIDTH_SAVE, reset: (rest as { reset?: boolean }).reset ?? false};
        case 'Sorting':
            return {...rest, name: FEATURE.SORTING};
        case 'Summaries':
            return {...rest, name: FEATURE.SUMMARIES};
        case 'Filtering':
            return {...rest, name: FEATURE.FILTERING};
        case NTS_FEATURE.DEMAND_LOAD:
            return {...rest, name: NTS_FEATURE.DEMAND_LOAD};
        default:
            return f;
    }
}

function mergeFeatures(options: NtsGridOptions): NtsGridFeature[] {
    const raw = [...(options.features ?? []), ...(options.ntsFeatures ?? [])];
    const mapped: NtsGridFeature[] = [];
    raw.forEach((f) => {
        const m = mapFeature(f);
        if (m) mapped.push(m);
    });
    return mapped;
}

/** ntsGrid NtsTGrid fornormalize */
export function toTGridOptions(options: NtsGridOptions): NtsGridVueOptions {
    const columns = (options.columns ?? []).map((col: NtsGridOptions['columns'][number]) => {
        const c = {...col};
        if (col.showHeaderCheckbox && !col.checkbox) {
            c.checkbox = true;
        }
        return c;
    });

    return {
        primaryKey: options.primaryKey,
        gridId: options.gridId ?? (options as { id?: string }).id,
        columns,
        dataSource: [...(options.dataSource ?? [])],
        ntsControls: options.ntsControls ? [...options.ntsControls] : undefined,
        features: mergeFeatures(options) as TGridFeature[],
        width: options.width,
        height: options.height,
        autoFitWindow: options.autoFitWindow,
        enter: (options as { enter?: string }).enter,
        notice: options.notice as NtsGridVueOptions['notice'],
        errorOccurred: options.errorOccurred as (() => void) | undefined,
        errorResolved: options.errorResolved as (() => void) | undefined,
    };
}

/** Global export surface */
export const common_ui_ntsgrid_adapter_to_tgrid_options = {
    toTGridOptions,
} as const;
