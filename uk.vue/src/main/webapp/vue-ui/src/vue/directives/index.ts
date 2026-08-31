import type {App, Directive} from 'vue';
import {vI18n} from './vI18n';
import {vDraggable} from './vDraggable';
import {vClick} from './vClick';
import {vSortable} from './vSortable';
import {vFloating} from './vFloating';
import {vDate} from './vDate';
import {vTime} from './vTime';
import {vMutable} from './vMutable';
import {vLabelConstraint} from './vLabelConstraint';

const DIRECTIVES: Record<string, Directive> = {
    i18n: vI18n,
    draggable: vDraggable,
    /** SafeClick ? uk-click ?? khong xung ??t ten v?i @click c?a DOM */
    ukClick: vClick,
    sortable: vSortable,
    floating: vFloating,
    date: vDate,
    time: vTime,
    mutable: vMutable,
    'label-constraint': vLabelConstraint,
};

export function registerDirectives(app: App): void {
    for (const [name, dir] of Object.entries(DIRECTIVES)) {
        app.directive(name, dir);
    }
}

export {vI18n, vDraggable, vClick, vSortable, vFloating, vDate, vTime, vMutable, vLabelConstraint};

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_directives_index = {
    registerDirectives,
    vClick,
    vDate,
    vDraggable,
    vFloating,
    vI18n,
    vLabelConstraint,
    vMutable,
    vSortable,
    vTime,
} as const;
