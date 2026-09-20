/// <reference path="../../reference.ts"/>

module nts.uk.ui.jqueryExtentions {
    export module ntsFileUpload {
        $.widget("custom.ntsMultiFileUpload", {
            // --- Options máº·c Ä‘á»‹nh ---
            options: {
                multiple: false,
                accept: "",
                onUploadComplete: null,
                maxFiles: -1,
                onRemove: null,
                stereoType: "samplefile",
                require: false,
                name: "",
                fileType: '',
                fileSubType: '',
                needEncrypt: false,
                height: null,
                width: null,
                showInvalidFileAlert: true,
                invalidFileMessageId: 'Hcs_0000280',
                listPdfUploadedPreview: [],
                disableUpload: false,
                ExposeDisplayed: false,
                allowDownloadWhenDisabled: true,
                maxFileSizeMB: 10,
				onFail: null,
                overMaxFileMessageId: 'Msg_0000449',
                overMaxSizeMessageId: 'Msg_0000448',
                onPreview: null,
                enablePdfPreview: true 
            },
            _create: function () {
                const self = this;
                self._files = [];
                self.acceptList = [];
                self.uploadedFiles = [];
                self._disableUpload = false;
                self._disableUploadSub = null;
                const acc = self.options.accept;
                if (Array.isArray(acc)) {
                    self.acceptList = acc;
                } else if (typeof acc === 'string' && acc.length > 0) {
                    self.acceptList = acc.split(',');
                } else {
                    self.acceptList = [];
                }
                self._buildUI();
                self.acceptList = (self.acceptList || [])
                    .map(x => (x || '').trim().toLowerCase())
                    .filter(x => !!x)
                    .map(x => (x.startsWith('.') || x.includes('/')) ? x : ('.' + x));
                if (typeof (window as any).ko !== 'undefined' && (window as any).ko.isObservable(self.options.disableUpload)) {
                    const obs = self.options.disableUpload;
                    self._applyDisableUpload(!!obs());

                    self._disableUploadSub = obs.subscribe((v: boolean) => {
                        self.option('disableUpload', !!v);
                    });
                } else {
                    self._applyDisableUpload(!!self.options.disableUpload);
                }

                self._bindEvents();
                if (self.options.listPdfUploadedPreview && self.options.listPdfUploadedPreview.length > 0) {
                    self._loadUploadedFiles(self.options.listPdfUploadedPreview);
                }
                self._updatePreviewButtonState();
            },
            _applyDisableUpload: function (disable: boolean) {
                const self = this;
                self._disableUpload = !!disable;

                if (self.input) self.input.prop("disabled", self._disableUpload);

                if (self.fileAdd) {
                    self.fileAdd.toggleClass("is-disabled", self._disableUpload);
                    self.fileAdd.find("label.add-file-label")
                        .toggleClass("is-disabled", self._disableUpload)
                        .attr("aria-disabled", self._disableUpload ? "true" : "false");
                }

                if (self.dropArea) {
                    self.dropArea.toggleClass("upload-disabled", self._disableUpload);

                    const allow = !!self.options.allowDownloadWhenDisabled;
                    self.dropArea.toggleClass("allow-download-when-disabled", self._disableUpload && allow);
                }

                self.$list && self.$list.toggleClass("upload-disabled", self._disableUpload);

                self._updateDropLabelVisibility();
            },
            _setOption: function (key: string, value: any) {
                const self = this;

                if (key === "disableUpload" || key === "allowDownloadWhenDisabled") {
                    self._applyDisableUpload(!!self.options.disableUpload);
                }

                $.Widget.prototype._setOption.call(self, key, value);
            },
            _updateDropLabelVisibility: function () {
                const self = this;

                if (!self.$dropLabel) return;

                const hasAnyItem = !!(self.$list && self.$list.find(".nts-upload-item").length > 0);
                if (hasAnyItem) self.$dropLabel.addClass("hidden");
                else self.$dropLabel.removeClass("hidden");
            },
            _updatePreviewButtonState: function() {
                const self = this;
                const hasPdf = (self._files || []).some((f: any) => f.name.toLowerCase().endsWith('.pdf')) ||
                             (self.options.listPdfUploadedPreview || []).length > 0;
                
                if (self.btnPreview) {
                    if (hasPdf) {
                        self.btnPreview.removeAttr("disabled").removeClass("is-disabled");
                    } else {
                        self.btnPreview.attr("disabled", "disabled").addClass("is-disabled");
                    }
                }
            },

            _downloadFile(file: any) {
                const self = this;

                if (file.isUploaded) {
                    self._downloadUploadedFile(file.id, file.name);
                } else {
                    const url = URL.createObjectURL(file);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = file.name;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                }
            },
            _downloadUploadedFile: function(fileId: string, fileName?: string) {
                const url = `${nts.uk.request.location.appRoot.rawUrl}${nts.uk.request.location.ajaxRootDir}share/file/adl/${fileId}`;
                const a = document.createElement("a");
                a.href = url;
                if (fileName) a.download = fileName;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
            },
            _ukUploadFile: function (file: File) {
                const self = this;
                let dfd = $.Deferred();
                var formData = new FormData();
                formData.append("stereotype", self.options.stereoType);
                formData.append("userfile", file);
                formData.append("filename", file.name);
                nts.uk.request.uploadFile(formData).done(function(data, textStatus, jqXHR) {
                    if (nts.uk.util.exception.isBusinessError(data)) {
                        dfd.reject(data);
                    }
                    dfd.resolve(data.id);
                }).fail((data: any) => dfd.reject(data));

                return dfd.promise();
            },
            _hcUploadFiles: function () {
                const self = this;
                const dfd = $.Deferred<string[]>();

                nts.uk.request
                    .ajax(
                        "hc",
                        `share/file/ack/${self.options.fileType}/${self.options.fileSubType ? self.options.fileSubType : "none"}?${Date.now()}`
                    )
                    .done((ack: any) => {
                        const formData = new FormData();
                        formData.append("key", ack.key);

                        self._files.forEach((f: File) => {
                            formData.append("names", f.name);
                        });

                        self._files.forEach((f: File) => {
                            formData.append("file[]", f, f.name);
                        });

                        const doUpload = () => {
                            nts.uk.request
                                .uploadFile(formData)
                                .done((uploaded: any[]) => dfd.resolve(_.map(uploaded, (r: any) => r.id)))
                                .fail((err: any) => dfd.reject(err));
                        };

                        if (self.options.needEncrypt) {
                            encryptFile(self._files)
                                .done((enc: any) => {
                                    formData.append("encryptedCommonKey", enc.encryptedCommonKey);
                                    formData.append("iv", enc.iv);
                                    formData.append("fileEncrypted", "true");
                                    doUpload();
                                })
                                .fail((err: any) => dfd.reject(err));
                        } else {
                            doUpload();
                        }
                    })
                    .fail((err: any) => dfd.reject(err));

                return dfd.promise();
            },
            _destroy: function () {
                const self = this;

                if (self._disableUploadSub) {
                    self._disableUploadSub.dispose();
                    self._disableUploadSub = null;
                }

                self.element.removeClass("nts-file-upload-wrapper").empty();
                self._files = [];
                self.id = null;
            },
            _buildUI: function() {
                const self = this;
                self.element.addClass("nts-file-upload-wrapper");

                self.dropArea = $("<div>", {
                    class: "drop-area"
                }).appendTo(self.element);
                self.$list = $("<div>", {
                    class: "file-list"
                }).appendTo(self.dropArea);
                self.$dropLabel = $("<div>", {
                    class: "drop-label-area"
                }).appendTo(self.dropArea);
                self.$dropLabel.append($("<label>", {
                    text: nts.uk.resource.getTextOrMes("Name_0001228"),
                    class: "drop-label"
                })).append($("<label>", {
                    text: nts.uk.resource.getTextOrMes("Name_0001229"),
                    class: "use-add-file-label"
                }));
                self.fileUpload = $("<div>", {
                    class: "file-upload"
                }).appendTo(self.element);

                self.fileAdd = $("<div>", {
                    class: "file-add"
                }).appendTo(self.element);

                self.id = nts.uk.util.randomId();

                if (self.options.width) {
                    let width = self._getWH(self.options.width);
                    self.element.css({ width: width});
                }
                if (self.options.height) {
                    let height = self._getWH(self.options.height);
                    height = (parseInt(height.split("px")[0]) - 50) + "px";
                    self.dropArea.css({ height: height, 'max-height': height});
                }

                self.input = $("<input>", {
                    type: "file",
                    accept: self.options.accept,
                    multiple: self.options.multiple,
                    class: "hidden",
                    id: self.id
                }).appendTo(self.fileAdd);
                self.fileAdd.append($("<label>", {
                    text: nts.uk.resource.getTextOrMes("Name_0001241"),
                    for: self.id,
                    class: "add-file-label"
                }));

                if (self.options.enablePdfPreview) {
                    self.btnPreview = $("<button>", {
                        text: nts.uk.resource.getTextOrMes("Name_0000324"),
                        class: "nts-btn-preview",
                        type: "button"
                    }).appendTo(self.fileAdd);
                }
            },
            _getWH(target: any) {
                let n = "";
                if (nts.uk.ntsNumber.isNumber(target)) {
                    n = target + "px";
                } else {
                    if (!target.contain("px")) {
                        n = target + "px";
                    } else {
                        n = target;
                    }
                }
                return n;
            },
            _bindEvents: function () {
                const self = this;
                self.fileAdd.on("click", "label.add-file-label", function (e: any) {
                    if (self._disableUpload) {
                        e.preventDefault();
                        e.stopPropagation();
                        return false;
                    }
                });
                self.dropArea
                    .on("dragover", function (e: any) {
                        e.preventDefault();
                        e.stopPropagation();
                        if (self._disableUpload) return;
                        self.dropArea.addClass("dragover");
                    })
                    .on("dragleave", function (e: any) {
                        e.preventDefault();
                        e.stopPropagation();
                        self.dropArea.removeClass("dragover");
                    })
                    .on("drop", function (e: any) {
                        e.preventDefault();
                        e.stopPropagation();
                        self.dropArea.removeClass("dragover");
                        if (self._disableUpload) return;

                        const files = e.originalEvent.dataTransfer.files;
                        self._handleFiles(files);
                    });

                self.input.on("change", function () {
                    if (self._disableUpload) {
                        (this as HTMLInputElement).value = "";
                        return;
					}
                    self._handleFiles((this as HTMLInputElement).files as any);
                    (this as HTMLInputElement).value = "";
                });

                self.element.on('validate', () => {
                    if (self.options.require) {
                        if (nts.uk.util.isNullOrEmpty(self._files)) {
                            self.element.addClass('error')
                                .ntsError("set", nts.uk.resource.getMessage("MsgB_2", [ko.toJS(self.options.name)]), "MsgB_2");
                        } else {
                            self.element.removeClass('error').ntsError("clear");
                        }
                    }
                    self._handleFiles((this as HTMLInputElement).files as any);
                    (this as HTMLInputElement).value = "";
                });

                if (self.btnPreview) {
                    self.btnPreview.on("click", function() {
                       self._previewFiles();
                    });
                }
            },
            _handleFiles: function(fileList: FileList) {
                const self = this;
                const newFiles = Array.from(fileList);
                if (newFiles.length === 0) return;

                // 1. Check max count first (Total selection must fit)
                const currentCount = self._files.length + (self.options.listPdfUploadedPreview || []).length;
                if (self.options.maxFiles !== -1 && (currentCount + newFiles.length) > self.options.maxFiles) {
                    nts.uk.ui.dialog.error({ messageId: self.options.overMaxFileMessageId || 'Msg_0000449' });
                    return;
                }

                // 2. Validate files individually
                const validationPromises = newFiles.map(file => {
                    const dfd = $.Deferred();
                    if (self._isOverMaxSize(file)) {
                        dfd.resolve({ file, error: 'overSize' });
                    } else if (!self._isValidExtension(file)) {
                        dfd.resolve({ file, error: 'invalid' });
                    } else {
                        self._checkRealPdf(file).done((isPdf: boolean) => {
                            if (isPdf) dfd.resolve({ file });
                            else dfd.resolve({ file, error: 'invalid' });
                        });
                    }
                    return dfd.promise();
                });

                $.when.apply($, validationPromises).done(function() {
                    const results = (newFiles.length === 1) ? [arguments[0]] : Array.from(arguments);
                    let hasInvalid = false;
                    let hasOverSize = false;

                    results.forEach((res: any) => {
                        if (!res.error) {
                            // Valid file -> Add it
                            if (!res.file.id) res.file.id = nts.uk.util.randomId();
                            self._files.push(res.file);
                            self._renderFile(res.file);
                        } else {
                            // Invalid file -> Record error to show later
                            if (res.error === 'overSize') hasOverSize = true;
                            else hasInvalid = true;
                        }
                    });

                    self._updateDropLabelVisibility();
                    self._updatePreviewButtonState();

                    // 3. Show standard system alerts if any files were skipped
                    if (hasOverSize) {
                        nts.uk.ui.dialog.error({ messageId: self.options.overMaxSizeMessageId || 'Msg_0000448' });
                    } else if (hasInvalid) {
                        const supportedText = nts.uk.resource.getText("Name_0001131");
                        nts.uk.ui.dialog.error({ 
                            messageId: self.options.invalidFileMessageId || 'Hcs_0000280',
                            messageParams: [supportedText]
                        });
                    }
                });
            },
            _isValidExtension(file: File) {
                const self = this;

                const name = (file?.name || '').toLowerCase();
                const ext = name.includes('.') ? name.slice(name.lastIndexOf('.')) : '';
                const type = (file?.type || '').toLowerCase();
                return (self.acceptList || []).includes(ext) || (type && (self.acceptList || []).includes(type));
            },
            _renderFile: function(file: File) {
                const self = this;
                const $item = $(`
                    <div class="nts-upload-item">
                        <div class="upload-file-icon delete-icon"></div>
                        <div class="upload-file-icon attach-icon"></div>
                        <div class="upload-file-info">
                            <span class="limited-label">${file.name}</span>
                            <span>${self._formatFileSize(file.size)}</span>
                        </div>
                        <div class="upload-file-icon download-icon"></div>
                    </div>
                `);

                $item.find(".delete-icon").on("click", function(e) {
                    if (self._disableUpload) {
                        e.preventDefault();
                        e.stopPropagation();
                        return;
                    }
                    $item.remove();
                    self._removeFile(file);
                    self._updateDropLabelVisibility();
                    self._updatePreviewButtonState();
                });
                $item.find(".download-icon").on("click", function() {
                    if (self._disableUpload && !self.options.allowDownloadWhenDisabled) {
                        return;
                    }
                    self._downloadFile(file);
                });

                self.$list.append($item);
            },
            _formatFileSize(bytes: number): string {
                if (bytes === 0) return "0 B";
                const k = 1024;
                const sizes = ["B", "KB", "MB", "GB", "TB"];
                const i = Math.floor(Math.log(bytes) / Math.log(k));
                const size = parseFloat((bytes / Math.pow(k, i)).toFixed(2));
                return `${size} ${sizes[i]}`;
            },
            _removeFile: function(file: any) {
                const self = this;
                if (file && file.id) {
                    self._files = (self._files || []).filter((f: any) => f && f.id !== file.id);
                } else {
                    self._files = (self._files || []).filter((f: any) => f !== file);
                }
                if (file && file.id) {
                    self.options.listPdfUploadedPreview = (self.options.listPdfUploadedPreview || [])
                        .filter((id: string) => id !== file.id);
                }
                if (typeof self.options.onRemove === "function") {
                    self.options.onRemove(file);
                }
            },
            getFiles: function() {
                const self = this;
                return self._files;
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
            uploadFiles: function(): JQueryPromise<string[]>  {
                const self = this;
                let process: JQueryPromise<string>[] = [];
                let dfd = $.Deferred<string[]>();
                if (nts.uk.util.isNullOrEmpty(self._files)) {
                    dfd.resolve([]);
                } else {
                    if (!nts.uk.request.location.isHcWeb()) {
                        _.forEach(self._files, (file: File) => {
                            process.push(self._ukUploadFile(file));
                        });
                        $.when(...process).done((...ids: string[]) => {
                            self._files = [];
                            self.$list.empty();
                            const currentIds = self.options.listPdfUploadedPreview || [];
                            self.options.listPdfUploadedPreview = [...currentIds, ...ids];
                            self._loadUploadedFiles(self.options.listPdfUploadedPreview);
                            dfd.resolve(ids);
                        }).fail((err: any) => {
                            dfd.reject(err);
                        });
                    } else {
                        if (nts.uk.util.isNullOrEmpty(self.options.fileType)) {
                            nts.uk.ui.dialog.alert("ãƒ•ã‚¡ã‚¤ãƒ«ç¨®é¡žè¨­å®šã—ã¦ãã ã•ã„");
                            dfd.reject();
                        }
                        self._hcUploadFiles().done((ids: string[]) => {
                            self._files = [];
                            self.$list.empty();
                            const currentIds = self.options.listPdfUploadedPreview || [];
                            self.options.listPdfUploadedPreview = [...currentIds, ...ids];
                            self._loadUploadedFiles(self.options.listPdfUploadedPreview);
                            dfd.resolve(ids);
                        }).fail((err: any) => {
                            dfd.reject(err);
                        });
                    }
                }
                return dfd.promise();
            },
            getAllFileIds: function(): string[] {
                const self = this;
                return self.options.listPdfUploadedPreview || [];
            },
            clear: function() {
                const self = this;
                self._files = [];
                self.options.listPdfUploadedPreview = [];
                self.$list.empty();
                self._updateDropLabelVisibility();
                self._updatePreviewButtonState();
            },
            _previewFiles: function() {
                const self = this;
                const pdfFiles = (self._files || []).filter((f: any) => f.name.toLowerCase().endsWith('.pdf'));
                const pdfIds = self.options.listPdfUploadedPreview || [];

                if (pdfFiles.length === 0 && pdfIds.length === 0) return;

                if (typeof self.options.onPreview === 'function') {
                    self.options.onPreview(pdfFiles, pdfIds);
                    return;
                }

                let $dialog = $("#nts-pdf-preview-dialog");
                if ($dialog.length === 0) {
                    $dialog = $("<div>", { id: "nts-pdf-preview-dialog" }).appendTo("body");
                } else {
                    if ($dialog.hasClass("ui-dialog-content")) {
                        ($dialog as any).dialog("destroy");
                    }
                }
                const pdfLocalData = pdfFiles.map(f => ({ name: f.name, url: URL.createObjectURL(f) }));
                const pdfUrls = pdfLocalData.map(d => d.url);

                $dialog.empty().ntsPdfPreview({
                    fileIds: pdfIds,
                    files: pdfLocalData
                });

                const dialogWidth = Math.min(1000, window.innerWidth - 10);
                const dialogHeight = Math.min(800, window.innerHeight - 10);

                ($dialog as any).ntsError("clear");
                ($dialog as any).dialog({
                    modal: true,
                    width: dialogWidth,
                    height: dialogHeight,
                    resizable: true,
                    open: function() {
                        const $uiDialog = $(this).closest(".ui-dialog");
                        $uiDialog.find(".ui-dialog-titlebar-close").hide();
                        $uiDialog.find(".ui-dialog-buttonpane").css("border-top", "1px solid #ccc");

                        // Ensure dialog content is a flex container that fills space
                        $(this).css({
                            "overflow": "hidden",
                            "display": "flex",
                            "flex-direction": "column",
                            "padding": "0" // Remove default padding to fill better
                        });
                    },
                    buttons: [{
                        text: nts.uk.resource.getText("Com_Close"),
                        class: "large",
                        click: function() {
                            $(this).dialog("close");
                        }
                    }],
                    close: function() {
                        pdfUrls.forEach(url => URL.revokeObjectURL(url));
                        $dialog.remove();
                    }
                });
            },
            _loadUploadedFiles: function(fileIds: string[]) {
                const self = this;

                if (nts.uk.util.isNullOrEmpty(fileIds)) {
                    return;
                }

                let loadPromises: JQueryPromise<any>[] = [];

                _.forEach(fileIds, (fileId: string) => {
                    let dfd = $.Deferred();

                    if (nts.uk.request.location.isHcWeb()) {
                        nts.uk.request.ajax('hc', "/share/file/meta/" + fileId)
                            .done((res: any) => {
                                const fakeFile: any = {
                                    id: fileId,
                                    name: res?.name || res?.fileName || fileId,
                                    size: res?.size || res?.fileSize || 0,
                                    isUploaded: true,
                                    type: 'application/pdf'
                                };

                                self._renderFile(fakeFile);
                                dfd.resolve();
                            })
                            .fail((err) => {
                                console.error('Failed to load file meta:', fileId, err);
                                const fakeFile: any = {
                                    id: fileId,
                                    name: fileId,
                                    size: 0,
                                    isUploaded: true,
                                    type: 'application/pdf'
                                };
                                self._renderFile(fakeFile);
                                dfd.resolve();
                            });
                    } else {
                        nts.uk.request.ajax("/shr/infra/file/storage/infor/" + fileId)
                            .done((res: any) => {
                                const fakeFile: any = {
                                    id: fileId,
                                    name: res?.originalName || res?.name || res?.fileName || fileId,
                                    size: res?.size || res?.fileSize || 0,
                                    isUploaded: true,
                                    type: 'application/pdf'
                                };
                                self._renderFile(fakeFile);
                                dfd.resolve();
                            })
                            .fail((err) => {
                                console.error('Failed to load file info:', fileId, err);
                                const fakeFile: any = {
                                    id: fileId,
                                    name: fileId,
                                    size: 0,
                                    isUploaded: true,
                                    type: 'application/pdf'
                                };
                                self._renderFile(fakeFile);
                                dfd.resolve();
                            });
                    }

                    loadPromises.push(dfd.promise());
                });

                $.when(...loadPromises).done(() => {
                    self._updateDropLabelVisibility();
                    self._updatePreviewButtonState();
                });
            },
            getDisplayedKeys: function(): string[] {
                const self = this;
                const uploaded = (self.options.listPdfUploadedPreview || []).map((id: string) => `uploaded:${id}`);
                if (!self.options.ExposeDisplayed) {
                    return uploaded;
                }
                const local = (self._files || []).map((f: any) => `local:${f.id || ''}`).filter(x => x !== 'local:');
                return [...uploaded, ...local];
            },
            _isOverMaxFiles(nextAddCount: number = 1): boolean {
                const self = this;
                if (self.options.maxFiles == null || self.options.maxFiles === -1) return false;
                const currentCount = self._files.length + (self.options.listPdfUploadedPreview || []).length;
                return (currentCount + nextAddCount) > self.options.maxFiles;
            },

            _isOverMaxSize(file: File): boolean {
                const self = this;

                const limitMB = Number((self.options as any).maxFileSizeMB);
                if (!limitMB || limitMB <= 0) return false;

                const limitBytes = limitMB * 1024 * 1024;
                return (file && typeof file.size === 'number') ? file.size >= limitBytes : false; // >= 10MB
            },
        });
    }
}