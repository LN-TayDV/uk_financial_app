/// <reference path="../viewcontext.d.ts" />

module nts.uk.ui.layout {

    @handler({
        bindingName: 'vm'
    })
    export class MasterUIViewModelBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): { controlsDescendantBindings: boolean; } {
            const content = valueAccessor();

            element.removeAttribute('data-bind');

            element.setAttribute('id', 'master-wrapper');

            ko.applyBindingsToDescendants(bindingContext.extend({ $vm: content, $data: content }), element);

            return { controlsDescendantBindings: true };
        }
    }

    @handler({
        bindingName: 'kb'
    })
    export class KibanUIViewModelBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): { controlsDescendantBindings: boolean; } {
            const content = valueAccessor();
            const { errorDialogViewModel } = content;

            element.removeAttribute('data-bind');

            element.classList.add('view');
            element.setAttribute('id', 'kiban-wrapper');

            ko.applyBindingsToDescendants(bindingContext.extend({ $vm: errorDialogViewModel, $data: errorDialogViewModel }), element);

            return { controlsDescendantBindings: true };
        }
    }

    @handler({
        bindingName: 'ui-master-notification',
        validatable: true,
        virtual: false
    })
    export class MasterUINotificationBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): { controlsDescendantBindings: boolean; } {
            element.classList.add('hidden');
            element.removeAttribute('data-bind');

            element.setAttribute('id', 'operation-info');

            if (ko.components.isRegistered('ui-notification')) {
                ko.applyBindingsToNode(element, { component: 'ui-notification' });
            }

            return { controlsDescendantBindings: true };
        }
    }

    @handler({
        bindingName: 'ui-master-header',
        validatable: true,
        virtual: false
    })
    export class MasterUIHeaderBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): { controlsDescendantBindings: boolean; } {
            element.id = "header";
            element.classList.add('header');
            
            const kvm = nts.uk.ui._viewModel.kiban;
            if (kvm.mode() !== 'view' || kvm.header() !== true) {
                element.classList.add('hidden');
            }
            
            element.removeAttribute('data-bind');

            if (ko.components.isRegistered('ui-header')) {
                ko.applyBindingsToNode(element, { component: 'ui-header' });
            }

            return { controlsDescendantBindings: true };
        }
    }

    ko.bindingHandlers.stopBinding = {
        init: function() {
            return { controlsDescendantBindings: true }
        }
    };

    @handler({
        bindingName: 'ui-master-content',
        validatable: true,
        virtual: false
    })
    export class MasterUIBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): { controlsDescendantBindings: boolean; } {
            element.classList.add('master-content');
            element.removeAttribute('data-bind');

            if (!element.id) {
                element.id = 'master-content';
            }

            ko.applyBindingsToDescendants(bindingContext, element);

            let $functionsArea = $(element).find('div[id^=functions-area]'); 
            if ($functionsArea.length > 0) {
                $functionsArea.each((__: number, e: HTMLElement) => {
                    ko.applyBindingsToNode(e,
                        {
                            'ui-function-bar': e.id.match(/bottom$/) ? 'bottom' : 'top',
                            title: e.getAttribute('data-title') || true,
                            back: e.getAttribute('data-url')
                        }, bindingContext);

                    e.removeAttribute('data-url');
                    e.removeAttribute('data-title');
                });
            } else {
                $(element)
                    .find('.sidebar-content-header')
                    .each((__: number, e: HTMLElement) => {
                        ko.applyBindingsToNode(e, { 'ui-function-bar': 'top' }, bindingContext);
                    });
            }

            $(element)
                .find('div[id^=contents-area]')
                .each((__: number, e: HTMLElement) => {
                    ko.applyBindingsToNode(e, { 'ui-contents': 0 }, bindingContext);
                });

            return { controlsDescendantBindings: true };
        }
    }

    @handler({
        bindingName: 'pg-name'
    })
    export class PGNameBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => KnockoutObservable<string | boolean>, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext & { $vm: nts.uk.ui.vm.ViewModel }): { controlsDescendantBindings: boolean; } {
            const vm = new ko.ViewModel();
            const pgName = valueAccessor();
            const title = ko.observable('');
            const back = allBindingsAccessor.get('back');

            const $title = $(element);
            const $span = $('<span>').get(0);

            const text = ko.computed({
                read: () => {
                    const $pg = ko.unwrap(pgName);
                    const $title = ko.unwrap(title);

                    if (_.isString($pg)) {
                        return vm.$i18n($pg);
                    }

                    if ($pg) {
                        return $title.trim();
                    }

                    return '';
                },
                disposeWhenNodeIsRemoved: element
            });

            ko.applyBindingsToNode($span, { text }, bindingContext);

            vm
                .$ajax('com', '/sys/portal/webmenu/program')
                .then((response: { name: string }[]) => {
                    const [first] = response;

                    if (first) {
                        const { name } = first;

                        if (name) {
                            title(name);
                        }
                    }
                });

            $title
                .append($span)
                .addClass('pg-name')
                .removeAttr('data-bind');

            if (back) {
                $title.addClass('navigator');

                const svg = document.createElement('svg');

                ko.applyBindingsToNode(svg, { 'svg-icon': 'ARROW_LEFT_SQUARE', size: 20 });

                $($title)
                    .prepend(svg)
                    .on('click', () => vm.$jump(back));
            }

            return { controlsDescendantBindings: false };
        }




    }

    // Handler for fixed functional area on top or bottom page
    @handler({
        bindingName: 'ui-function-bar',
        validatable: true,
        virtual: false
    })
    export class MasterUIFunctionalBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => 'top' | 'bottom', allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext & { $vm: nts.uk.ui.vm.ViewModel }): { controlsDescendantBindings: boolean; } {
            const position: 'top' | 'bottom' = valueAccessor();
            const back: string = allBindingsAccessor.get('back');
            const title: boolean | string = allBindingsAccessor.get('title');
            const root: nts.uk.ui.RootViewModel = bindingContext.$root;
            const mode = ko.unwrap<'view' | 'modal'>(root.kiban.mode);

            if (!element.classList.contains('sidebar-content-header')) {
                element.classList.add('functions-area');
            }

            // top area
            if (!$(element).prev().length && position === 'top') {
                if (!element.id && !element.classList.contains('sidebar-content-header')) {
                    element.id = "functions-area";
                }

                /*if (title && mode === 'view') {
                    const pgName = $(element).find('.pg-name');
                    const $title = pgName.get(0) || document.createElement('div');

                    if (!pgName.length) {
                        ko.applyBindingsToNode($title, { 'pg-name': title, back }, bindingContext);
                    }

                    $(element).prepend($title);

                    if (element.childNodes.length > 1) {
                        const $btnGroup = document.createElement('div');
                        $btnGroup.classList.add('button-group');
                        const $pgName = $(element).find('.pg-name');

                        $(element).children().each((__: null, e: HTMLElement) => {
                            if (!e.classList.contains('pg-name') && !e.classList.contains('floating-btn')) {
                                $($btnGroup).append(e);
                            }
                        });

                        $($btnGroup).insertAfter($pgName);

                        ko.applyBindingsToNode($btnGroup, null, bindingContext);
                    }
                }*/

                // button error in function bar
                ko.applyBindingsToNode($('<button>').appendTo(element).get(0), { 'c-error': '' }, bindingContext);
            } else {
                if (!element.id) {
                    element.id = "functions-area-bottom";
                }

                if (!ko.dataFor(element)) {
                    ko.applyBindingsToDescendants(bindingContext, element);
                }

                // button error in function bar
                ko.applyBindingsToNode($('<button>').prependTo(element).get(0), { 'c-error': '' }, bindingContext);
            }

            element.removeAttribute('data-bind');

            let ntsFunctionPanel = $(element).find(".ntsFunctionPanel");
            if (ntsFunctionPanel.length > 0) {
                $("#master-content").addClass("overflow-visible");
            }

            return { controlsDescendantBindings: false };
        }
    }


    @handler({
        bindingName: 'ui-contents',
        validatable: true,
        virtual: false
    })
    export class MasterUIContentBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => number, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): { controlsDescendantBindings: boolean; } {
            if (!element.id) {
                element.id = 'contents-area';
            }

            element.classList.add('contents-area');
            element.removeAttribute('data-bind');

            // element.style.height = `calc(100vh - ${element.getBoundingClientRect().top + (valueAccessor() || ($(element).parent().hasClass('master-content') ? 0 : 20))}px)`;

            return { controlsDescendantBindings: false };
        }
        update(element: HTMLElement, valueAccessor: () => number, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext) {
            const root: nts.uk.ui.RootViewModel = bindingContext.$root;
            const size = ko.unwrap<nts.uk.ui.WindowSize>(root.kiban.size);

            $.Deferred()
                .resolve({ size })
                .then(() => {
                    element.classList.add('padding-0');
                    element.classList.add('overflow-hidden');
                    element.style.height = '1px';
                })
                .then(() => {
                    const mb = $(element).next();
                    const md = $(element).closest('.modal');
                    const zero = $(element).closest('#master-wrapper.modal').length || $(element).parent().hasClass('master-content');

                    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
                    const MIN_TOUCH_POINTS_FOR_TABLET = 2;
                    let isIpad = false;
                    let isTablet = false;
                    if (/ipad/.test(userAgent && userAgent.toLowerCase())
                        || (/Version\/[\d._]+.*Safari/.test(userAgent) && navigator.maxTouchPoints && navigator.maxTouchPoints > MIN_TOUCH_POINTS_FOR_TABLET)) {
                        isIpad = true;
                    }
                    // list device tablet
                    if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(userAgent && userAgent.toLowerCase()) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(userAgent.substr(0, 4))) {
                        isTablet = true;
                    }

                    if (!mb.length) {
                        const height = element.getBoundingClientRect().top + (valueAccessor() || (zero ? 0 : (md.length ? 0 : 20))) - 2;
                        const viewportHeight =
                            window.visualViewport?.height ?? window.innerHeight;
                        if (isIpad || isTablet) {
                            element.style.height = `${Math.floor(viewportHeight - height)}px`;
                        } else {
                            element.style.height = `calc(100vh - ${Math.floor(Math.max(0, height))}px)`;
                        }
                    } else {
                        const bd = mb.get(0).getBoundingClientRect();
                        const height = element.getBoundingClientRect().top + (valueAccessor() || (zero ? (bd.height || 0) : 20)) - 2;

                        element.style.height = `calc(100vh - ${Math.floor(Math.max(0, height))}px)`;
                    }
                })
                .always(() => {
                    element.classList.remove('hidden');
                    element.classList.remove('padding-0');
                    element.classList.remove('overflow-hidden');

                    element.style.display = '';
                });
        }
    }

    @handler({
        bindingName: 'floating'
    })
    export class FloatingButtonsBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => KnockoutObservable<boolean>, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): void | { controlsDescendantBindings: boolean; } {
            const float = valueAccessor();
            const top = allBindingsAccessor.get('top');
            const left = allBindingsAccessor.get('left');
            const right = allBindingsAccessor.get('right');
            const bottom = allBindingsAccessor.get('bottom');
            const replacer = ($t: string | number) => `${$t}px`.replace(/(px){2,}/, 'px').replace(/ptpx/, 'pt').replace(/%px/, '%');

            ko.computed({
                read: () => {
                    const $f = ko.unwrap(float);

                    if ($f !== false) {
                        element.classList.add('floating-btn');
                    } else {
                        element.classList.remove('floating-btn');
                    }
                },
                disposeWhenNodeIsRemoved: element
            });

            ko.computed({
                read: () => {
                    const $t = ko.unwrap(top);

                    if (_.isNil($t)) {
                        element.style.top = '';
                    } else {
                        element.style.top = replacer($t);
                    }
                },
                disposeWhenNodeIsRemoved: element
            });

            ko.computed({
                read: () => {
                    const $l = ko.unwrap(left);

                    if (_.isNil($l)) {
                        element.style.left = '';
                    } else {
                        element.style.left = replacer($l);
                    }
                },
                disposeWhenNodeIsRemoved: element
            });

            ko.computed({
                read: () => {
                    const $r = ko.unwrap(right);

                    if (_.isNil($r)) {
                        element.style.right = '';
                    } else {
                        element.style.right = replacer($r);
                    }
                },
                disposeWhenNodeIsRemoved: element
            });

            ko.computed({
                read: () => {
                    const $b = ko.unwrap(bottom);

                    if (_.isNil($b)) {
                        element.style.bottom = '';
                    } else {
                        element.style.bottom = replacer($b);
                    }
                },
                disposeWhenNodeIsRemoved: element
            });

            element.removeAttribute('data-bind');
        }
    }

}