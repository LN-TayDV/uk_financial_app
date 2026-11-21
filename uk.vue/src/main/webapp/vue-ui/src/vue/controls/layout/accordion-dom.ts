/**
 * accordion-ko-ext.ts — jQuery UI .accordion 1:1 (gốm animation)
 */
import {isNumber} from '@/number';

export interface AccordionDomUi {
    oldHeader?: unknown;
    newHeader?: unknown;
    oldPanel: unknown;
    newPanel: unknown;
    panel?: unknown;
    header?: unknown;
}

export interface AccordionDomOptions {
    active: number | false;
    animate?: boolean | Record<string, unknown>;
    collapsible?: boolean;
    event?: string;
    header?: string;
    heightStyle?: string;
    enable?: boolean;
    activate?: (event: unknown, ui: AccordionDomUi) => void;
    create?: (event: unknown, ui: AccordionDomUi) => void;
    onActiveChange?: (active: number | false) => void;
}

export interface AccordionDomController {
    refresh(): void;

    update(options: Partial<AccordionDomOptions>): void;

    destroy(): void;
}

function resolveRealActive(active: number | false): number | false {
    return isNumber(active) ? Number(active) : active;
}

function buildAccordionOptions(
    $container: JQuery,
    options: AccordionDomOptions,
): Record<string, unknown> {
    return {
        active: resolveRealActive(options.active),
        animate: options.animate !== undefined ? options.animate : {},
        collapsible: options.collapsible !== undefined ? options.collapsible : true,
        event: options.event !== undefined ? options.event : 'click',
        header: options.header !== undefined ? options.header : '> li > :first-child,> :not(li):even',
        heightStyle: options.heightStyle !== undefined ? options.heightStyle : 'content',
        disabled: options.enable !== undefined ? !options.enable : false,
        beforeActivate(_event: unknown, ui: { newPanel: JQuery }) {
            ui.newPanel.removeClass('disappear');
            ui.newPanel.stop(false, false);
        },
        activate(event: unknown, ui: { oldPanel: JQuery; newPanel: JQuery }) {
            if (options.onActiveChange) {
                const current = $container.accordion('option', 'active') as unknown as number | false;
                options.onActiveChange(current);
            }
            ui.oldPanel.addClass('disappear');
            ui.newPanel.removeClass('disappear');
            options.activate?.(event, ui as AccordionDomUi);
        },
        create(event: unknown, ui: { panel: JQuery }) {
            $container.find('.nts-accordion-content').addClass('disappear');
            ui.panel.removeClass('disappear');
            options.create?.(event, ui as AccordionDomUi);
        },
        icons: {header: 'ui-icon-caret-1-s', activeHeader: 'ui-icon-caret-1-n'},
        classes: {
            'ui-accordion': 'ntsAccordion',
            'ui-accordion-content': 'ui-corner-bottom nts-accordion-content',
        },
    };
}

/** KO binding init — container.accordion({ ... }) */
export function mountNtsAccordionDom(
    root: HTMLElement,
    initial: AccordionDomOptions,
): AccordionDomController {
    let options: AccordionDomOptions = {...initial};
    const $container = $(root);

    $container.accordion(buildAccordionOptions($container, options));

    return {
        refresh() {
            $container.accordion('refresh');
        },
        update(patch: Partial<AccordionDomOptions>) {
            options = {...options, ...patch};
            const currentOption = $container.accordion('option');

            if (patch.active !== undefined && currentOption.active !== patch.active) {
                $container.accordion('option', 'active', Number(patch.active));
            }
            if (patch.animate !== undefined && currentOption.animate !== patch.animate) {
                $container.accordion('option', 'animate', patch.animate);
            }
            if (patch.collapsible !== undefined && currentOption.collapsible !== patch.collapsible) {
                $container.accordion('option', 'collapsible', patch.collapsible);
            }
            if (patch.event !== undefined && currentOption.event !== patch.event) {
                $container.accordion('option', 'event', patch.event);
            }
            if (patch.heightStyle !== undefined && currentOption.heightStyle !== patch.heightStyle) {
                $container.accordion('option', 'heightStyle', patch.heightStyle);
            }
            if (patch.enable !== undefined && currentOption.disabled !== !patch.enable) {
                $container.accordion('option', 'disabled', !patch.enable);
            }
        },
        destroy() {
            try {
                $container.accordion('destroy');
            } catch {
                /* đã destroy rồi */
            }
        },
    };
}

/** Bề mặt global công khai */
export const common_ui_controls_layout_accordion_dom = {
    mountNtsAccordionDom,
} as const;
