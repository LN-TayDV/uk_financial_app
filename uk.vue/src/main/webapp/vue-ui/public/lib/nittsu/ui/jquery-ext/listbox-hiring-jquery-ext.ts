/// <reference path="../../reference.ts"/>

interface JQuery {
    ntsListboxHiring(action: string, param?: any): any;
}

module nts.uk.ui.jqueryExtentions {

    module ntsListboxHiring {
        $.fn.ntsListboxHiring = function (action: string): any {

            var $grid = $(this);

            switch (action) {
                case 'deselectAll':
                    deselectAll($grid);
                    break;
                case 'selectAll':
                    selectAll($grid);
                    break;
                default:
                    break;
            }
        };

        function selectAll($list: JQuery) {
            let $grid = $list.find(".ntsListboxHiring");
            let options = $grid.igGrid("option", "dataSource");
            let primaryKey = $grid.igGrid("option", "primaryKey");
            _.forEach(options, function (option) {
                $grid.igGridSelection("selectRowById", option[primaryKey]);
            });
            $grid.triggerHandler('selectionchanged');
        }

        function deselectAll($list: JQuery) {
            let $grid = $list.find(".ntsListboxHiring");
            $grid.igGridSelection('clearSelection');
            $grid.triggerHandler('selectionchanged');
        }
    }
}
