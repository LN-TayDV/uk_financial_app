/// <reference path="../../reference.ts"/>

module nts.uk.ui.jqueryExtentions {

    export module ntsPdfPreview {
        $.widget("custom.ntsPdfPreview", {
            // --- Options máº·c Ä‘á»‹nh ---
            options: {
                fileIds: [],
                files: [],
                height: -1,
                width: -1
            },
            _create: function () {
                const self = this;
                self.element.css({
                    "height": "100%",
                    "display": "flex",
                    "flex-direction": "column",
                    "min-height": "0"
                });
                self._ensurePdfJs().done(() => {
                    self.pdfjsLib = (window as any).pdfjsLib;
                    self.files = [];
                    self.showIdx = 0;
                    self._loadErrors = [];
                    nts.uk.ui.block.grayout();
                    self._processFile().done(() => {
                        self._buildUI();
                        self._bindEvents();
                        self._showLoadErrors();
                    }).always(() => {
                        nts.uk.ui.block.clear();
                    });
                });
            },
            _ensurePdfJs: function() {
                const dfd = $.Deferred();
                if ((window as any).pdfjsLib) {
                    dfd.resolve();
                    return dfd.promise();
                } else {
                    const scriptUrl = nts.uk.request.location.siteRoot
                        .mergeRelativePath(nts.uk.request.WEB_APP_NAME['comjs'] + '/')
                        .mergeRelativePath('lib/generic/pdfjs/pdf.js').rawUrl;
                    $.getScript(scriptUrl)
                        .done(() => {
                            // Check if loaded successfully (sometimes getScript resolves even if 404/broken if not handled)
                            if ((window as any).pdfjsLib) {
                                dfd.resolve();
                            } else {
                                dfd.reject();
                            }
                        })
                        .fail(() => dfd.reject());
                }
                return dfd.promise();
            },
            _destroy: function () {
                const self = this;
                if (self.id) {
                    $(document).off("mousedown." + self.id);
                }
                if (self.fileNameTooltip) {
                    self.fileNameTooltip.remove();
                    self.fileNameTooltip = null;
                }
                self.element.removeClass("nts-pdf-preview-wrapper").empty();
                self.id = null;
            },
            _processFile() {
                let self = this;
                const dfd = $.Deferred<void>();
                const tasks: JQueryPromise<any>[] = [];
                _.forEach(self.options.files, (f) => {
                    self.files.push({
                        fileName: self._getFileName(f),
                        file: f,
                        fileId: nts.uk.util.randomId()
                    });
                });

                // fileIds[] giá»¯ thá»© tá»±
                const ordered: any[] = new Array(self.options.fileIds.length);
                _.forEach(self.options.fileIds, (id, idx) => {
                    let t: JQueryPromise<any>;

                    if (nts.uk.request.location.isHcWeb()) {
                        t = nts.uk.request.ajax('hc', "/share/file/meta/" + id)
                            .done((res: any) => {
                                if (!res) {
                                    self._loadErrors.push({ fileId: id, reason: "NO_CONTENT" });
                                    return;
                                }

                                const name = res?.name;
                                if (!name) {
                                    self._loadErrors.push({ fileId: id, reason: "EMPTY_META" });
                                    return;
                                }

                                ordered[idx] = {
                                    fileName: name,
                                    file: `${nts.uk.request.location.appRoot.rawUrl}${nts.uk.request.location.ajaxRootDir}share/file/adl/${id}`,
                                    fileId: id
                                };
                            })
                            .fail((err: any) => {
                                self._loadErrors.push({ fileId: id, reason: "AJAX_FAIL", raw: err });
                            });
                    } else {
                        t = nts.uk.request.ajax("/shr/infra/file/storage/infor/" + id)
                            .done((res: any) => {
                                const name = res?.originalName;
                                if (!name) {
                                    self._loadErrors.push({ fileId: id, reason: "EMPTY_INFO" });
                                    return;
                                }
                                ordered[idx] = {
                                    fileName: name,
                                    file: nts.uk.request.liveView(id),
                                    fileId: id
                                };
                            })
                            .fail((err: any) => {
                                self._loadErrors.push({ fileId: id, reason: "AJAX_FAIL", raw: err });
                            });
                    }

                    tasks.push(t);
                });
                if (tasks.length === 0) {
                    dfd.resolve();
                    return dfd.promise();
                }

                $.when(...tasks).always(() => {
                    ordered.filter(x => !!x).forEach(x => self.files.push(x));
                    dfd.resolve();
                });
                return dfd.promise();
            },
            _showLoadErrors: function () {
                const self = this;

                if (!self._loadErrors || self._loadErrors.length === 0) {
                    return;
                }

                const failedIds = _.uniq(self._loadErrors.map(x => x.fileId).filter(x => !!x));
                if (failedIds.length === 0) return;

                const failedText = failedIds.join(", ");

                nts.uk.ui.dialog.error({
                    messageId: "Msg_001",
                    message: `File with Id "${failedText}" not found`
                });
            },
        _getFileName(f: any) {
                
                if (typeof f == 'string') {
                    /** URL */
                    return f.split('/').pop();
                }
                /** FILE upload */
                return f.name;
            },
            _checkRealPdf: function(file: File): JQueryPromise<boolean> {
                const dfd = $.Deferred<boolean>();
                const reader = new FileReader();
                reader.onload = function(e: any) {
                    try {
                        const arr = new Uint8Array(e.target.result as ArrayBuffer);
                        const isPdf =
                            arr.length >= 5 &&
                            arr[0] === 0x25 && 
                            arr[1] === 0x50 && 
                            arr[2] === 0x44 && 
                            arr[3] === 0x46 &&
                            arr[4] === 0x2D;
                        dfd.resolve(isPdf);
                    } catch {
                        dfd.resolve(false);
                    }
                };
                reader.onerror = function() {
                    dfd.resolve(false);
                };
                reader.readAsArrayBuffer(file.slice(0, 5));
                return dfd.promise();
            },
            _buildUI: function() {
                const self = this;
                self.id = nts.uk.util.randomId();
                self.element.addClass("nts-pdf-preview-wrapper").css({
                    "height": "100% !important",
                    "min-height": 0,
                    "box-sizing": "border-box",
                    "display": "flex !important",
                    "flex-direction": "column !important"
                });
                self.wrapper = $("<div>", {
                    class: "nts-pdf-preview",
                    css: {
                        "width": '100%',
                        "height": '100%',
                        "display": "flex",
                        "flex-direction": "column",
                        "min-height": 0
                    }
                }).appendTo(self.element);

                self.actions = $("<div>", {
                    class: "pdf-action",
                    css: {
                        display: "flex",
                        "align-items": "center",
                        "justify-content": "space-between",
                        padding: "10px 55px",
                        gap: "10px",
                        width: "100%",
                        "box-sizing": "border-box"
                    }
                }).appendTo(self.wrapper);

                self.pdfNames = $("<div>", {
                    class: "pdf-name-list",
                    css: { width: "300px", "flex-shrink": "0" }
                }).appendTo(self.actions);

                const comboOptions = _.map(self.files, (file: any) => ({
                    fileId: file.fileId,
                    fileName: file.fileName
                }));

                self.pdfNameSelect = $("<div>", {
                    class: "pdf-name-select",
                    css: { width: "100%" }
                }).appendTo(self.pdfNames);

                const $comboShow = $("<div>", {
                    class: "nts-combo-show",
                    css: {
                        color: "#000",
                        height: "30px",
                        "padding-left": "3px",
                        "white-space": "nowrap",
                        "overflow": "hidden",
                        "text-overflow": "ellipsis",
                        "line-height": "30px",
                        position: "absolute",
                        left: "0px",
                        right: "30px",
                        top: "0px"
                    }
                });

                self.pdfNameSelect.igCombo({
                    dataSource: comboOptions,
                    textKey: "fileName",
                    valueKey: "fileId",
                    mode: "dropdown",
                    enableClearButton: false,
                    dropDownWidth: "auto",
                    visibleItemsCount: 5,
                    dropDownAttachedToBody: false,
                    rendered: function(evt: any, ui: any) {
                        self.pdfNameSelect
                            .find('.ui-igcombo')
                            .css('background', '#fff')
                            .find('.ui-igcombo-fieldholder').hide();
                            
                        self.pdfNameSelect
                            .find(".ui-igcombo-hidden-field")
                            .parent()
                            .prepend($comboShow)
                            .css({ position: "relative" })
                            .find('.ui-igcombo-button')
                            .css({
                                'float': 'none',
                                'width': '100%',
                                'border': '1px solid #ccc',
                                'padding': '0px',
                                'position': 'absolute',
                                'box-sizing': 'border-box',
                                'background-color': 'transparent'
                            })
                            .find('.ui-igcombo-buttonicon')
                            .html('â–¼')
                            .css({
                                'right': '0px',
                                'font-size': '0.85rem',
                                'top': '0px',
                                'bottom': '0px',
                                'display': 'block',
                                'background-color': '#ececec',
                                'width': '30px',
                                'text-align': 'center',
                                'line-height': '30px',
                                'margin': '-1px',
                                'border': '1px solid #ccc'
                            })
                            .removeClass('ui-icon')
                            .removeClass('ui-icon-triangle-1-s');
                            
                        if (comboOptions.length > 0) {
                            $comboShow.text(comboOptions[0].fileName || "");
                        }
                    },
                    selectionChanged: function(evt: any, ui: any) {
                        if (!_.size(ui.items)) return;
                        const data = ui.items[0]["data"];
                        if (data) {
                            $comboShow.text(data.fileName || "");
                        }
                        const fileId = String(data["fileId"]);
                        const idx = _.findIndex(self.files, (x: any) => String(x.fileId) === fileId);
                        if (idx < 0) return;
                        self.showIdx = idx;
                        self._updateFileNameLabel(self.files[idx]);
                        self._renderPdf(self.files[idx]);
                        self._togglePdfAction();
                    },
                    dropDownOpening: function(evt: any, ui: any) {
                        $(ui.list).css('min-width', self.pdfNameSelect.width() + 'px');
                    }
                });

                if (comboOptions.length > 0) {
                    setTimeout(() => {
                        if (self.pdfNameSelect.data("igCombo")) {
                            self.pdfNameSelect.igCombo("value", comboOptions[0].fileId);
                        }
                    }, 50);
                }

                var getTextResource = nts.uk.resource.getText;
                self.fileNameRow = $("<div>", {
                    class: "pdf-filename-row",
                    css: {
                        display: "flex",
                        "align-items": "center",
                        padding: "2px 55px 6px 55px",
                        gap: "8px",
                        width: "100%",
                        "box-sizing": "border-box"
                    }
                }).appendTo(self.wrapper);
                $("<span>", {
                    class: "pdf-filename-label",
                    text: getTextResource("Com_FileName") + ": ",
                    css: {
                        "white-space": "nowrap",
                        "flex-shrink": "0"
                    }
                }).appendTo(self.fileNameRow);
                self.fileNameDisplay = $("<span>", {
                    class: "pdf-filename-value",
                    css: {
                        "max-width": "50%",
                        "min-width": "0",
                        "white-space": "nowrap",
                        "overflow": "hidden",
                        "text-overflow": "ellipsis",
                        "cursor": "default"
                    }
                }).appendTo(self.fileNameRow);
                
                self.pages = $("<div>", {
                    class: "page-numbers",
                    css: {
                        "margin-left": "auto",
                        display: "flex",
                        "align-items": "center",
                        gap: "4px",
                        "white-space": "nowrap"
                    }
                }).appendTo(self.fileNameRow);
                $("<span>", {
                    class: "space-page",
                    text: "ãƒšãƒ¼ã‚¸ï¼š"
                }).appendTo(self.pages);
                self.currentPage = $("<span>", {
                    class: "current-page",
                    text: "1"
                }).appendTo(self.pages);
                $("<span>", {
                    class: "space-page",
                    text: "/"
                }).appendTo(self.pages);
                self.totalPage = $("<span>", {
                    class: "total-page",
                    text: "1"
                }).appendTo(self.pages);

                self.fileNameTooltip = $("<div>", {
                    class: "pdf-filename-tooltip limited-label-view",
                    css: { display: "none", position: "fixed", "z-index": 100 }
                }).appendTo(self.element);

                self.fileNameDisplay
                    .on("mouseenter", function(e: any) {
                        const el = (self.fileNameDisplay[0] as HTMLElement);
                        if (el.scrollWidth > el.clientWidth) {
                            self.fileNameTooltip
                                .text(self.fileNameDisplay.attr("data-fullname") || "")
                                .css({
                                    display: "block",
                                    top: (e.clientY + 14) + "px",
                                    left: (e.clientX + 8) + "px"
                                });
                        }
                    })
                    .on("mouseleave", function() {
                        self.fileNameTooltip.css({ display: "none" });
                    })
                    .on("mousemove", function(e: any) {
                        if (self.fileNameTooltip.css("display") !== "none") {
                            self.fileNameTooltip.css({
                                top: (e.clientY + 14) + "px",
                                left: (e.clientX + 8) + "px"
                            });
                        }
                    });

                if (self.files.length > 0) {
                    self._updateFileNameLabel(self.files[0]);
                }

                self.pdfViewWraper = $("<div>", {
                    class: "pdf-content-view",
                    css: {
                        display: "flex",
                        flex: 1,
                        "min-height": 0,
                        gap: "10px",
                        "align-items": "stretch",
                        padding: "0 10px 10px"
                    }
                }).appendTo(self.wrapper);

                self.prevPdf = $("<span>", {
                    class: "prev-pdf",
                    css: {
                        "background-image": self._getBackgroundUrl("prev-arrow.png"),
                        "background-size": "contain",
                        "background-repeat": "no-repeat",
                        display: "inline-block",
                        "min-width": "35px",
                        "flex-shrink": "0",
                        width: "35px",
                        height: "30px",
                        cursor: "pointer",
                        "align-self": "center"
                    }
                }).appendTo(self.pdfViewWraper);
                self.pdfContainer = $("<div>", {
                    class: "pdf-container",
                    css: {
                        border: "1px solid grey",
                        overflow: "auto",
                        display: "flex",
                        'flex-direction': 'column',
                        gap: '10px',
                        flex: 1,
                        "min-height": 0,
                        width: self.options.width > 0 ? `${self.options.width}px` : '100%',
                        "background-color": 'grey',
                        padding: '10px'
                    }
                }).appendTo(self.pdfViewWraper);
                self.nextPdf = $("<span>", {
                    class: "next-pdf",
                    css: {
                        "background-image": self._getBackgroundUrl("next-arrow.png"),
                        "background-size": "contain",
                        "background-repeat": "no-repeat",
                        display: "inline-block",
                        "min-width": "35px",
                        "flex-shrink": "0",
                        width: "35px",
                        height: "30px",
                        cursor: "pointer",
                        "align-self": "center"
                    }
                }).appendTo(self.pdfViewWraper);

                self.innerColumn = $("<div>", {
                    class: "pdf-inner-column",
                    css: {
                        display: "flex",
                        "flex-direction": "column",
                        "flex": "1",
                        "min-width": "0",
                        "min-height": "0"
                    }
                }).insertAfter(self.prevPdf);

                self.actions.prependTo(self.innerColumn).css({
                    "padding": "10px 0 10px 0"
                });
                self.fileNameRow.insertAfter(self.actions).css({
                    "padding": "0 0 6px 0"
                });
                self.pdfContainer.insertAfter(self.fileNameRow).css({
                    "width": "100%", 
                    "box-sizing": "border-box",
                    "flex": "1",
                    "min-height": 0
                });

                self.pdfViewWraper.css({ 
                    "justify-content": "center" 
                });

                if (self.pdfjsLib && self.pdfjsLib.GlobalWorkerOptions) {
                    self.pdfjsLib.GlobalWorkerOptions.workerSrc = nts.uk.request.location.siteRoot
                        .mergeRelativePath(nts.uk.request.WEB_APP_NAME['comjs'] + '/')
                        .mergeRelativePath('lib/generic/pdfjs/pdf.worker.js').rawUrl;
                }
            },
            _bindEvents: function() {
                const self = this;

                self.pdfDoc = null;
                self.pdfPage = 1;
                self.pageRendering = false;

                // igCombo selection is handled via selectionChanged callback in _buildUI
                self.prevPdf.on("click", function (e: Event) {
                    e.preventDefault();
                    self._toPrevPdf();
                });
                self.nextPdf.on("click", function (e: Event) {
                    e.preventDefault();
                    self._toNextPdf();
                });
                if (self.showIdx < self.files.length) {
                    self._renderPdf(self.files[self.showIdx]);
                }
                self.pageOffsets = [];
                self.pdfContainer.on("scroll", () => {
                    self._calcCurrentPage();
                });
                $(document).on("mousedown." + self.id, (e: any) => {
                    if (self.pdfNameSelect && self.pdfNameSelect.data("igCombo") && self.pdfNameSelect.igCombo("dropDownOpened")) {
                        const $target = $(e.target);
                        if (!$target.closest(".pdf-name-select").length && !$target.closest(".ui-igcombo-dropdown").length) {
                             self.pdfNameSelect.igCombo("closeDropDown");
                        }
                    }
                });
            },
            _updateFileNameLabel: function(file: any) {
                const self = this;
                if (!self.fileNameDisplay) return;
                const name = (file && file.fileName) ? file.fileName : "";
                self.fileNameDisplay
                    .text(name)
                    .attr("data-fullname", name);
            },
            _calcCurrentPage() {
                let self = this;
                const scrollTop = self.pdfContainer.scrollTop();
                const mid = scrollTop + self.pdfContainer.height() / 2;

                let currentPage = 1;
                for (let i = 0; i < self.pageOffsets.length; i++) {
                    if (mid >= self.pageOffsets[i] && mid < (self.pageOffsets[i + 1] || Infinity)) {
                    currentPage = i + 1;
                    break;
                    }
                }

                self.currentPage.text(currentPage);
            },
            _getBackgroundUrl(img: string) {
                let url = nts.uk.request.location.siteRoot
                        .mergeRelativePath(request.WEB_APP_NAME['comjs'] + '/')
                        .mergeRelativePath(`lib/nittsu/ui/style/stylesheets/images/icons/${img}`);
                return `url('${url.rawUrl}')`;
            },
            _renderPdf(file: any) {
                let self = this;
                nts.uk.ui.block.grayout();
                self._togglePdfPreview(false);
                self.pdfContainer.empty();

                const checkPromise = $.Deferred();
                if (file.file instanceof File || file.file instanceof Blob) {
                    self._checkRealPdf(file.file).done(isPdf => checkPromise.resolve(isPdf));
                } else if (typeof file.file === 'string') {
                    // It's a URL, fetch first 5 bytes
                    fetch(file.file, { headers: { 'Range': 'bytes=0-4' } })
                        .then(response => response.arrayBuffer())
                        .then(buffer => {
                            const arr = new Uint8Array(buffer);
                            const isPdf = arr.length >= 5 && arr[0] === 0x25 && arr[1] === 0x50 && arr[2] === 0x44 && arr[3] === 0x46 && arr[4] === 0x2D;
                            checkPromise.resolve(isPdf);
                        }).catch(() => checkPromise.resolve(true));
                } else {
                    checkPromise.resolve(true);
                }

                checkPromise.done((isValid) => {
                        if (!isValid) {
                            nts.uk.ui.block.clear();
                            nts.uk.ui.dialog.error({
                                messageId: "Msg_0000570",
                                message: "ãƒ•ã‚¡ã‚¤ãƒ«ãŒç ´æã—ã¦ã„ã‚‹ã‹ã€æ­£ã—ã„PDFå½¢å¼ã§ã¯ã‚ã‚Šã¾ã›ã‚“ã€‚"
                            });
                            return;
                        }

                    self.pdfjsLib.getDocument(file.file).promise.then(function(pdf: any) {
                        self.totalPage.text(pdf.numPages);
                        let process: JQueryPromise<string>[] = [];
                        for(let i = 1; i <= pdf.numPages; i++) {
                            let pageView = $("<div>", {
                                class: "page-view",
                                css: {}
                            }).appendTo(self.pdfContainer);
                            let pdfView = $("<canvas>", {
                                class: "pdf-page",
                                css: {
                                    width: '100%'
                                }
                            }).appendTo(pageView);
                            self.pdfDoc = pdf;
                            self.pdfPage = pdf.numPages;
                            process.push(self._renderPage(i, pdfView[0]));
                        }
                        $.when(...process).done((...ids: string[]) => {
                            self.pageOffsets = self.pdfContainer.find(".pdf-page").map(function() {
                                return $(this).position().top;
                            }).get();
                            self._updateUIForCurrentIdx();
                            self._togglePdfPreview(true);
                            self._togglePdfAction();
                        }).always(() => {
                            nts.uk.ui.block.clear();
                        });
                    }).catch((err: any) => {
                        nts.uk.ui.block.clear();
                        nts.uk.ui.dialog.error({
                            messageId: "Msg_0000570",
                            message: "ãƒ•ã‚¡ã‚¤ãƒ«ãŒç ´æã—ã¦ã„ã‚‹ã‹ã€æ­£ã—ã„PDFå½¢å¼ã§ã¯ã‚ã‚Šã¾ã›ã‚“ã€‚"
                        });
                    });
                });
            },
            _renderPage(num: any, canvas: HTMLCanvasElement) {
                let self = this;
                let dfd = $.Deferred();
                self.pageRendering = true;
                self.pdfDoc.getPage(num).then(function(page: any) {
                    const viewport = page.getViewport({ scale: 2.0 });
                    canvas.height = viewport.height;
                    canvas.width = viewport.width;

                    const renderContext = {
                        canvasContext: canvas.getContext('2d'),
                        viewport: viewport
                    };
                    const renderTask = page.render(renderContext);
                    renderTask.promise.then(() => {
                        self.pageRendering = false;
                        dfd.resolve();
                    });
                });
                return dfd.promise();
            },
            _toNextPdf() {
                const self = this;
                if (self.showIdx < self.files.length - 1) {
                    self.showIdx++;
                    self._updateUIForCurrentIdx();
                    self._renderPdf(self.files[self.showIdx]);
                }
            },

            _toPrevPdf() {
                const self = this;
                if (self.showIdx > 0) {
                    self.showIdx--;
                    self._updateUIForCurrentIdx();
                    self._renderPdf(self.files[self.showIdx]);
                }
            },
            _updateUIForCurrentIdx() {
                const self = this;
                const file = self.files[self.showIdx];
                if (!file) return;

                if (self.pdfNameSelect && self.pdfNameSelect.data("igCombo")) {
                    self.pdfNameSelect.igCombo("value", file.fileId);
                    // Update the fake combo label directly for instant response
                    self.pdfNameSelect.find(".nts-combo-show").text(file.fileName || "");
                }
                self._updateFileNameLabel(file);
                self._togglePdfAction();
            },
            _togglePdfPreview(show: boolean) {
                let self = this;
                if (show) {
                    self.pdfViewWraper.css({ visibility: 'visible' });
                } else {
                    self.pdfViewWraper.css({ visibility: 'hidden' });
                    self.nextPdf.css({ visibility: 'hidden' });
                    self.prevPdf.css({ visibility: 'hidden' });
                }
            },
            _togglePdfAction() {
                let self = this;
                if (self.files.length <= 1) {
                    self.nextPdf.css({
                        visibility: 'hidden'
                    });
                    self.prevPdf.css({
                        visibility: 'hidden'
                    });
                    return;
                }
                if (self.showIdx == 0) {
                    self.prevPdf.css({
                        visibility: 'hidden'
                    });
                } else {
                    self.prevPdf.css({
                        visibility: 'visible'
                    });
                }
                if (self.showIdx >= self.files.length - 1) {
                    self.nextPdf.css({
                        visibility: 'hidden'
                    });
                } else {
                    self.nextPdf.css({
                        visibility: 'visible'
                    });
                }
            },
        });
    }
}