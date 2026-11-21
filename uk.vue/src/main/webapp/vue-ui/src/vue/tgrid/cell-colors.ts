/** tgrid.ts module color */

export const CELL_COLOR = {
    Error: 'mgrid-error',
    Alarm: 'mgrid-alarm',
    ManualEditTarget: 'mgrid-manual-edit-target',
    ManualEditOther: 'mgrid-manual-edit-other',
    Reflect: 'mgrid-reflect',
    Calculation: 'mgrid-calc',
    Disable: 'mgrid-disable',
    Lock: 'mgrid-lock',
    Hide: 'mgrid-hide',
    Hover: 'ui-state-hover',
} as const;

export const CELL_COLOR_ALL = [
    CELL_COLOR.Error,
    CELL_COLOR.Alarm,
    CELL_COLOR.ManualEditTarget,
    CELL_COLOR.ManualEditOther,
    CELL_COLOR.Reflect,
    CELL_COLOR.Calculation,
    CELL_COLOR.Disable,
] as const;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_cell_colors = {
    CELL_COLOR,
    CELL_COLOR_ALL,
} as const;
