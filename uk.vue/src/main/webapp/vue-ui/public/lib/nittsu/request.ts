module nts.uk.request {

    module csrf {
        let STORAGE_KEY_CSRF_TOKEN = "nts.uk.request.csrf.STORAGE_KEY_CSRF_TOKEN";

        cookie.get("nts.arc.CSRF_TOKEN")
            .ifPresent(csrfToken => {
                uk.sessionStorage.setItem(STORAGE_KEY_CSRF_TOKEN, csrfToken);
            });

        export function getToken() {
            return uk.sessionStorage.getItem(STORAGE_KEY_CSRF_TOKEN).orElse("");
        }
    }

    export var STORAGE_KEY_TRANSFER_DATA = "nts.uk.request.STORAGE_KEY_TRANSFER_DATA";
    export var MENU_SET_KEY = "nts.uk.session.MENU_SET";
    export var IS_FROM_MENU = "nts.uk.ui.FROM_MENU"
    export type WebAppId = 'comjs' | 'com' | 'pr' | 'at' | 'hr' | 'cloud' | 'in' | 'hc' | 'lc';
    export const WEB_APP_NAME = {
        comjs: 'nts.uk.com.js.web',
        com: 'nts.uk.com.web',
        pr: 'nts.uk.pr.web',
        at: 'nts.uk.at.web',
        hr: 'nts.uk.hr.web',
        cloud: 'nts.uk.cloud.web',
        mobile: 'nts.uk.mobile.web',
        in: 'nts.uk.in.web',
        hc: 'nts.uk.hc.web',
		lc: 'nts.uk.lc.web'
    };

    export class QueryString {

        items: { [key: string]: any };

        constructor() {
            this.items = {};
        }

        static parseUrl(url: string): QueryString {
            var instance = new QueryString();
            var queryString = url.split('?')[1];
            if (queryString) {
                var queryEntries = queryString.split('&');
                for (var i = 0; i < queryEntries.length; i++) {
                    var entryParts = queryEntries[i].split('=');
                    instance.set(entryParts[0], entryParts[1]);
                }
            }
            return instance;
        }

        static build(entriesObj: { [key: string]: any }) {
            var instance = new QueryString();

            for (var key in entriesObj) {
                instance.set(key, entriesObj[key]);
            }

            return instance;
        }

        get(key: string): any {
            return this.items[key];
        }

        set(key: string, value: any) {
            if (key === null || key === undefined || key === '') {
                return;
            }
            this.items[key] = value;
        }

        remove(key: string) {
            delete this.items[key];
        }

        mergeFrom(otherObj: QueryString) {
            for (var otherKey in otherObj.items) {
                this.set(otherKey, otherObj.items[otherKey]);
            }
        }

        count() {
            var count = 0;
            for (var key in this.items) {
                count++;
            }
            return count;
        }

        hasItems() {
            return this.count() !== 0;
        }

        serialize() {
            var entryStrings = [];
            for (var key in this.items) {
                entryStrings.push(key + '=' + this.items[key]);
            }

            return entryStrings.join('&');
        }
    }

    /**
     * URL and QueryString
     */
    export class Locator {

        rawUrl: string;
        queryString: QueryString;
        isFromMenu: boolean;

        constructor(url: string) {
            this.rawUrl = url.split('?')[0];
            this.queryString = QueryString.parseUrl(url);
            if (!this.isFromMenu && localStorage.nativeStorage.hasOwnProperty(IS_FROM_MENU)) {
                this.isFromMenu = localStorage.getItem(IS_FROM_MENU).get() == "true";  
            }
            localStorage.setItem(IS_FROM_MENU, "false");
        }

        serialize() {
            if (this.queryString.hasItems()) {
                return this.rawUrl + '?' + this.queryString.serialize();
            } else {
                return this.rawUrl;
            }
        }

        isTimeoutPage() {
            return this.rawUrl.indexOf("sessiontimeout") >= 0;
        }

        mergeRelativePath(relativePath) {
            var stack = this.rawUrl.split('/');
            var parts = relativePath.split('?')[0].split('/');
            var queryStringToAdd = QueryString.parseUrl(relativePath);

            // æœ€å¾Œã®ãƒ•ã‚¡ã‚¤ãƒ«åã¯é™¤å¤–
            // (æœ€å¾ŒãŒãƒ•ã‚©ãƒ«ãƒ€åã§ã—ã‹ã‚‚ / ã§çµ‚ã‚ã£ã¦ã„ãªã„å ´åˆã¯è€ƒæ…®ã—ãªã„)
            stack.pop();

            // relativePathã®å…ˆé ­ãŒ '/' ã®å ´åˆã€ãã‚Œã‚’å–ã‚Šé™¤ã
            if (parts[0] === '') {
                parts.shift();
            }

            for (var i = 0; i < parts.length; i++) {
                if (parts[i] === '.')
                    continue;
                if (parts[i] === '..')
                    stack.pop();
                else
                    stack.push(parts[i]);
            }

            var queryStringParts = queryStringToAdd.hasItems()
                ? '?' + queryStringToAdd.serialize()
                : '';

            return new Locator(stack.join('/') + queryStringParts);
        }
    }

    export module location {
        export var current = new Locator(window.location.href);
        export var appRoot = current.mergeRelativePath(__viewContext.rootPath);
        export var siteRoot = appRoot.mergeRelativePath('../');
        export var ajaxRootDir = 'webapi/';

        var currentAppName = _.takeRight(appRoot.serialize().split('/'), 2)[0];
        export var currentAppId: WebAppId;
        for (var id in WEB_APP_NAME) {
            if (currentAppName === WEB_APP_NAME[id]) {
                currentAppId = <WebAppId>id;
                break;
            }
        }

        export function isHcWeb() {
            return currentAppId === <WebAppId>'hc';
        }
    };

    module csrf {
        let STORAGE_KEY_CSRF_TOKEN = "nts.uk.request.csrf.STORAGE_KEY_CSRF_TOKEN";

        let csrf = "nts.arc.CSRF_TOKEN"; /** UK CSRF*/
        if (nts.uk.request.location.isHcWeb()) {
            csrf = 'nts.cookie.csrfToken'; /** HC CSRF */
        }
        cookie.get(csrf)
            .ifPresent(csrfToken => {
                uk.sessionStorage.setItem(STORAGE_KEY_CSRF_TOKEN, csrfToken);
            });

        export function getToken() {
            return uk.sessionStorage.getItem(STORAGE_KEY_CSRF_TOKEN).orElse("");
        }
    }

    export function writeDynamicConstraint(codes: Array<string>){
        var dfd = $.Deferred();
        ajax("constraint/getlist", codes).done(function(data: Array<any>){
            if(nts.uk.util.isNullOrUndefined(__viewContext.primitiveValueConstraints)){
                __viewContext.primitiveValueConstraints = {};
            }
            _.forEach(data, function(item){
                __viewContext.primitiveValueConstraints[item.itemCode] = item;
            });
            dfd.resolve(data);
        }).fail(function(error){
            dfd.reject(error);
        });
        return dfd.promise();
    }

    export module subSession {
        const SubSessionIdKey = "nts.uk.request.subSessionId.";
        const SecondsToKeepSubSession = 30;
        const SecondsIntervalToReportAlive = 3;
        export let currentId;
        if (uk.util.isInFrame()) {
            currentId = parent.window.nts.uk.request.subSession.currentId;
        } else {
            currentId = uk.util.randomId();
        }

        // keep alive sub sessions
        function keepAliveSubSessionId() {
            window.localStorage.setItem(SubSessionIdKey + currentId, +new Date());
        }
        keepAliveSubSessionId();
        setInterval(keepAliveSubSessionId, SecondsIntervalToReportAlive * 1000);

        export function getAliveIds() {
            let aliveIds = [];
            let deadIds = [];
            for (let i = 0; ; i++) {
                let key = window.localStorage.key(i);
                if (key == null) break;
                if (key.indexOf(SubSessionIdKey) !== 0) continue;

                let id = key.slice(SubSessionIdKey.length);
                let lastReportTime = window.localStorage.getItem(SubSessionIdKey + id);
                let duration = +new Date() - lastReportTime;
                if (duration <= SecondsToKeepSubSession * 1000) {
                    aliveIds.push(id);
                } else {
                    deadIds.push(id);
                }
            }

            // prune dead IDs
            deadIds.forEach(deadId => {
                window.localStorage.removeItem(SubSessionIdKey + deadId);
            });

            return aliveIds;
        }
    }

    export function ajax(path: string, data?: any, options?: any);
    export function ajax(webAppId: WebAppId, path: string, data?: any, options?: any, restoresSession?: boolean) {

        if (typeof arguments[1] !== 'string') {
            return ajax.apply(null, _.concat(location.currentAppId, arguments));
        }

        var dfd = $.Deferred();
        options = options || {};

        restoresSession = restoresSession !== false;

        if (typeof data === 'object') {
            data = JSON.stringify(data);
        }

        var webserviceLocator = location.siteRoot
            .mergeRelativePath(WEB_APP_NAME[webAppId] + '/')
            .mergeRelativePath(location.ajaxRootDir)
            .mergeRelativePath(path);

        var countRetryByDeadLock = 0;

        function ajaxFunc() {
            $.ajax({
                type: options.method || 'POST',
                contentType: options.contentType || 'application/json',
                url: webserviceLocator.serialize(),
                dataType: options.dataType || 'json',
                data: data,
                headers: {
                    'PG-Path': location.current.serialize(),
                    "X-CSRF-TOKEN": csrf.getToken(),
                    "X-SubSessionId": subSession.currentId,
                    "X-AliveSubSessionIds": subSession.getAliveIds()
                }
            }).done(function(res) {
                if (nts.uk.util.exception.isErrorToReject(res)) {
                    dfd.reject(res);
                } else if (res !== undefined && res.commandResult === true) {
                    dfd.resolve(res.value);
                } else {
                    dfd.resolve(res);
                }
            }).fail(function (jqXHR, textStatus, errorThrown) {
                // ãƒ‡ãƒƒãƒ‰ãƒ­ãƒƒã‚¯ã®å ´åˆã€å¾…æ©Ÿæ™‚é–“ã‚’å°‘ã—ãšã¤å¢—ã‚„ã—ãªãŒã‚‰ãƒªãƒˆãƒ©ã‚¤ï¼ˆã¨ã‚Šã‚ãˆãš10å›žã¾ã§ã¨ã™ã‚‹ï¼‰
                if (jqXHR.responseJSON && jqXHR.responseJSON.deadLock === true && countRetryByDeadLock < 10) {
                    countRetryByDeadLock++;
                    setTimeout(ajaxFunc, 300 + countRetryByDeadLock * 100);
                    return;
                }
                AjaxErrorHandlers.main(jqXHR, textStatus, errorThrown);
            });
        }

        if (restoresSession && webAppId != nts.uk.request.location.currentAppId) {
            doTaskShareingSesion(webAppId, ajaxFunc);
        } else {
            ajaxFunc();
        }

        return dfd.promise();
    }
    export function syncAjax(path: string, data?: any, options?: any);
    export function syncAjax(webAppId: WebAppId, path: string, data?: any, options?: any) {

        if (typeof arguments[1] !== 'string') {
            return syncAjax.apply(null, _.concat(location.currentAppId, arguments));
        }

        var dfd = $.Deferred();
        options = options || {};

        if (typeof data === 'object') {
            data = JSON.stringify(data);
        }

        var webserviceLocator = location.siteRoot
            .mergeRelativePath(WEB_APP_NAME[webAppId] + '/')
            .mergeRelativePath(location.ajaxRootDir)
            .mergeRelativePath(path);

        function ajaxFunc() {
            $.ajax({
                type: options.method || 'POST',
                contentType: options.contentType || 'application/json',
                url: webserviceLocator.serialize(),
                dataType: options.dataType || 'json',
                data: data,
                async: false,
                headers: {
                    'PG-Path': location.current.serialize(),
                    "X-CSRF-TOKEN": csrf.getToken(),
                    "X-SubSessionId": subSession.currentId,
                    "X-AliveSubSessionIds": subSession.getAliveIds()
                },
                success: function(res) {
                    if (nts.uk.util.exception.isErrorToReject(res)) {
                        dfd.reject(res);
                    } else if (res !== undefined && res.commandResult === true) {
                        dfd.resolve(res.value);
                    } else {
                        dfd.resolve(res);
                    }
                },
                error: function(xhr,status, error) {
                    AjaxErrorHandlers.main(xhr, status, error);
                }
            });
        }

        if (webAppId != nts.uk.request.location.currentAppId) {
            doTaskShareingSesion(webAppId, ajaxFunc);
        } else {
            ajaxFunc();
        }

        return dfd.promise();
    }

    module AjaxErrorHandlers {
        export function main(xhr, status, error) {

            switch (xhr.status) {
                case 401:
                    handle401(xhr);
                    break;
                case 403:
                    handle403(xhr);
                    break;
                default:
                    handleUnknownError(xhr, status, error);
                    break;
            }
        }

        function handle401(xhr) {
            let res = xhr.responseJSON;
            if(location.current.serialize().indexOf('/nts.uk.com.web/view/link/')> 0){
                specials.errorPages.sessionTimeoutEValue();
            } else {
                specials.errorPages.sessionTimeout();
            }
        }

        function handle403(xhr) {
            specials.errorPages.stopUse();
        }

        function handleUnknownError(xhr, status, error) {
            console.log("request failed");
            console.log(arguments);
            specials.errorPages.systemError(xhr.responseJSON, xhr.responseText, xhr.status);
        }
    }

    function doTaskShareingSesion(webAppId: WebAppId, task: () => void) {
         login.keepSerializedSession()
            .then(() => {
                return login.restoreSessionTo(webAppId);
            })
            .then(() => {
                task();
            });
    }

    export function uploadFile(data: FormData, option?: any): JQueryPromise<any> {
        let url = nts.uk.request.location.isHcWeb() ?
            `/${nts.uk.request.WEB_APP_NAME['hc']}/${nts.uk.request.location.ajaxRootDir}share/file/upload` :
            `/${nts.uk.request.WEB_APP_NAME['com']}/${nts.uk.request.location.ajaxRootDir}ntscommons/arc/filegate/upload`;
        return $.ajax({
            url: url,
            type: 'POST',
            data: data,
            cache: false,
            contentType: false,
            processData: false
        });
    }

    export function exportFile(path: string, data?: any, options?: any) {
        let dfd = $.Deferred();

        ajax(path, data, options)
            .then((res: any) => {
                return deferred.repeat(conf => conf
                    .task(() => specials.getAsyncTaskInfo(res.taskId))
                    .while(info => info.pending || info.running)
                    .pause(1000));
            })
            .done((res: any) => {
                if (res.failed || res.status == "ABORTED") {
                    dfd.reject(res.error);
                } else {
                    specials.donwloadFile(res.id);
                    dfd.resolve(res);
                }
            })
            .fail((res: any) => {
                if (res && (res.failed || res.status == "ABORTED")) {
                    if (res.error && res.error.businessException === false) {
                        specials.errorPages.systemError();
                        return;
                    }
                }
                dfd.reject(res);
            });

        return dfd.promise();
    }

    export function exportLog(data: any): JQueryPromise<any> {
        let dfd = $.Deferred();

        request.ajax("logcollector/extract", data).done((res: any) => {
                if (res.failed || res.status == "ABORTED") {
                    dfd.reject(res.error);
                }

                let taskId = res.id;
                deferred.repeat(conf => conf.task(() => {
                    return nts.uk.request.asyncTask.getInfo(taskId).done(function(res: any) {
                        if (res.succeeded) {
                            setTimeout(() => {
                                specials.donwloadFile(taskId);
                                dfd.resolve(null);
                            }, 100);
                        } else {
                            if(res.failed){
                               dfd.reject(res);
                            }
                        }
                    });
                }).while(info => info.pending || info.running).pause(1000));
            }).fail((res: any) => {
                dfd.reject(res);
            });

        return dfd.promise();
    }

    export function downloadFileWithTask(taskId: string, data?: any, options?: any) {
        let dfd = $.Deferred();

        var checkTask = function(){
            specials.getAsyncTaskInfo(taskId).done((res: any) => {
                if (res.status == "PENDING" || res.status == "RUNNING") {
                    setTimeout(function(){
                     checkTask();
                    }, 1000)
                } else if (res.failed || res.status == "ABORTED") {
                        dfd.reject(res.error);
                } else {
                    specials.donwloadFile(res.id);
                    dfd.resolve(res);
                }
            }).fail(res => {
                dfd.reject(res);
            });
        };

        checkTask();

        return dfd.promise();
    }

    export module asyncTask {
        export function getInfo(taskId: string) {
            return ajax('/ntscommons/arc/task/async/info/' + taskId);
        }

        export function requestToCancel(taskId: string) {
            return ajax('/ntscommons/arc/task/async/requesttocancel/' + taskId);
        }
    }

    export module file {

        export function donwload(fileId: string) {
            var dfd = $.Deferred();
            $.fileDownload(pathToGet(fileId), {
                successCallback: function(url) {
                    dfd.resolve();
                },
                failCallback: function(responseHtml, url) {
                    var responseError = $(responseHtml);
                    var error = JSON.parse(responseError.text());
                    dfd.reject(error);
                }
            });

            return dfd.promise();
        }

        export function liveViewUrl(fileId: string): string;
        export function liveViewUrl(fileId: string, entryName?: string): string {
            let liveViewPath = "/webapi/shr/infra/file/storage/liveview/";
            const appId: nts.uk.request.WebAppId = nts.uk.request.location.isHcWeb() ? 'hc' : 'com';

            let locator = location.siteRoot
                .mergeRelativePath(WEB_APP_NAME[appId] + '/')
                .mergeRelativePath(liveViewPath);

            if (arguments.length === 1) {
                return locator.mergeRelativePath(fileId).serialize();
            } else {
                return locator.mergeRelativePath(fileId + "/")
                    .mergeRelativePath(entryName)
                    .serialize();
            }
        }

        export function liveViewImageUrl(fileId: string): string {
            let liveViewPath = "/webapi/shr/infra/file/storage/liveview/image/";
            return location.siteRoot
                    .mergeRelativePath(WEB_APP_NAME.com + '/')
                    .mergeRelativePath(liveViewPath)
                    .mergeRelativePath(fileId).serialize(); 
        }

        export function remove(fileId: string) {
            return ajax("com", "/shr/infra/file/storage/delete/" + fileId);
        }

        export function isExist(fileId: string) {
            return ajax("com", "/shr/infra/file/storage/isexist/" + fileId);
        }

        export function pathToGet(fileId: string) {
            return resolvePath('/webapi/shr/infra/file/storage/get/' + fileId);
        }
    }

    export function liveView(fileId: string): string {
        return file.liveViewUrl(fileId);
    }
    
    export function liveViewImage(fileId: string): string {
        return file.liveViewImageUrl(fileId);
    }

    export module specials {

        export function getAsyncTaskInfo(taskId: string) {
            return asyncTask.getInfo(taskId);
        }

        export function donwloadFile(fileId: string) {
            return file.donwload(fileId);
        }

        export function deleteFile(fileId: string) {
            return file.remove(fileId);
        }

        export function isFileExist(fileId: string) {
            return file.isExist(fileId);
        }

        export module errorPages {

            export function systemError(error, content, status) {
                if ($(".nts-system-error-dialog").length !== 0) {
                    return;
                }
                
                checkLockError(content, status);

                ui.windows.setShared("errorInfo", error);
                (<any>ui).windows.sub.modal("com", "/view/common/error/system/index.xhtml", {
                    resizable: true,
                    dialogClass: "nts-system-error-dialog"
                });
            }
            
            function checkLockError(content, status) {
                
                if (_.isNil(content)) return;
                if (status === 500 && /org.infinispan.util.concurrent.TimeoutException.*(?=ISPN000299)/.test(content)) {
                    ui.windows.setShared("isLockError", true);
                }
            }

            export function sessionTimeout() {
                jump('com', '/view/common/error/sessiontimeout/index.xhtml');
            }

            export function sessionTimeoutEValue() {
                jump('com', '/view/common/error/sessiontimeout/evalue/index.xhtml'+ '?url=' + location.current.serialize());
            }

            export function stopUse() {
                jump('com', '/view/common/error/stopuse/index.xhtml');
            }

        }
    }

    export function jumpToNewWindow(path: string, data?: any);
    export function jumpToNewWindow(webAppId: WebAppId, path: string, data?: any) {
        // handle overload
        if (typeof arguments[1] !== 'string') {
            jumpToNewWindow.apply(null, _.concat(nts.uk.request.location.currentAppId, arguments));
            return;
        }

        if (data === undefined) {
            uk.sessionStorage.removeItem(uk.request.STORAGE_KEY_TRANSFER_DATA);
        } else {
            uk.sessionStorage.setItemAsJson(uk.request.STORAGE_KEY_TRANSFER_DATA, data);
        }

        let resolvedPath = nts.uk.request.location.siteRoot
                .mergeRelativePath(nts.uk.request.WEB_APP_NAME[webAppId] + '/')
                .mergeRelativePath(path).serialize();

        if (webAppId !== nts.uk.request.location.currentAppId) {
            login.keepSerializedSession()
                .then(() => {
                    return login.restoreSessionTo(webAppId);
                })
                .then(() => {
                    // open new tab (like current tab)
                    const wd = window.open(resolvedPath, '_blank');
                    wd.focus();

                    // remove storage on current tab
                    nts.uk.sessionStorage.removeItem(uk.request.STORAGE_KEY_TRANSFER_DATA);
                });
        } else {
            // open new tab (like current tab)
            const wd = window.open(resolvedPath, '_blank');
            wd.focus();

            // remove storage on current tab
            nts.uk.sessionStorage.removeItem(uk.request.STORAGE_KEY_TRANSFER_DATA);
        }
    }

    export function jumpFromDialogOrFrame(path: string, data?: any);
    export function jumpFromDialogOrFrame(webAppId: WebAppId, path: string, data?: any) {
        // handle overload
        if (typeof arguments[1] !== 'string') {
            jumpFromDialogOrFrame.apply(null, _.concat(nts.uk.request.location.currentAppId, arguments));
            return;
        }

        window.top.nts.uk.request.jump(webAppId, path, data);
    }

    export function jump(path: string, data?: any);
    export function jump(webAppId: WebAppId, path: string, data?: any) {

        uk.ui.block.invisible();

        // handle overload
        if (typeof arguments[1] !== 'string') {
            jump.apply(null, _.concat(nts.uk.request.location.currentAppId, arguments));
            return;
        }

        if (webAppId != nts.uk.request.location.currentAppId) {
            jumpToOtherWebApp.apply(this, arguments);
            return;
        }

        if (data === undefined) {
            uk.sessionStorage.removeItem(STORAGE_KEY_TRANSFER_DATA);
        } else {
            
            if (data.screen === 'login') {
                uk.sessionStorage.removeItem(MENU_SET_KEY);
            }
            uk.sessionStorage.setItemAsJson(STORAGE_KEY_TRANSFER_DATA, data);
        }

        window.location.href = resolvePath(path);
    }

    function jumpToOtherWebApp(webAppId: WebAppId, path: string, data?: any) {

        let resolvedPath = nts.uk.request.location.siteRoot
                .mergeRelativePath(nts.uk.request.WEB_APP_NAME[webAppId] + '/')
                .mergeRelativePath(path).serialize();

        if (data === undefined) {
            uk.sessionStorage.removeItem(STORAGE_KEY_TRANSFER_DATA);
        } else {
            uk.sessionStorage.setItemAsJson(STORAGE_KEY_TRANSFER_DATA, data);
        }

        login.keepSerializedSession()
            .then(() => {
                return login.restoreSessionTo(webAppId);
            })
            .then(() => {
                window.location.href = resolvedPath;
            });
    }

    export function jumpToMenu(path: string) {
        let end = path.charAt(0) === '/' ? path.indexOf("/", 1) : path.indexOf("/");
        let appName = path.substring(0, end);
        let appId;
        switch(appName) {
            case WEB_APP_NAME.com:
            case "/" + WEB_APP_NAME.com:
                appId = "com";
                break;
            case WEB_APP_NAME.pr:
            case "/" + WEB_APP_NAME.pr:
                appId = "pr";
                break;
            case WEB_APP_NAME.at:
            case "/" + WEB_APP_NAME.at:
                appId = "at";
                break;
        }

        var d = new Date();
        d.setTime(d.getTime() + (10 * 60 * 1000));
//        $.cookie('startfrommenu', "true", { expires: d });
//        document.cookie = "startfrommenu=true";

        jump(appId, path.substr(end));
    }

    export module login {

        let STORAGE_KEY_USED_LOGIN_PAGE = "nts.uk.request.login.STORAGE_KEY_USED_LOGIN_PAGE";
        let STORAGE_KEY_SERIALIZED_SESSION = "nts.uk.request.login.STORAGE_KEY_SERIALIZED_SESSION";

        export function keepUsedLoginPage(webAppId: WebAppId, path: string);
        export function keepUsedLoginPage(url?: string) {
            if (arguments.length === 2) {
                let loginLocator = location.siteRoot
                                        .mergeRelativePath(WEB_APP_NAME[arguments[0]] + '/')
                                        .mergeRelativePath(arguments[1]);
                keepUsedLoginPage.apply(null, [ loginLocator.serialize() ]);
                return;
            }

            if (url === undefined) {
                keepUsedLoginPage(location.current.serialize());
                return;
            }

            uk.sessionStorage.setItem(STORAGE_KEY_USED_LOGIN_PAGE, url);
        }

        export function jumpToUsedLoginPage() {
            uk.sessionStorage.getItem(STORAGE_KEY_USED_LOGIN_PAGE).ifPresent(path => {
                window.location.href = path;
            }).ifEmpty(() => {
                request.jump('com', '/view/ccg/007/d/index.xhtml');
            });
        }

        export function jumpToUsedSSOLoginPage() {
            uk.sessionStorage.getItem(STORAGE_KEY_USED_LOGIN_PAGE).ifPresent(path => {
                window.location.href = path;
            }).ifEmpty(() => {
                request.jump('com', '/view/ccg/007/d/index.xhtml?signon=on');
            });
        }

        export function jumpToUsedAutoSAMLLoginPage() {
            uk.sessionStorage.getItem(STORAGE_KEY_USED_LOGIN_PAGE).ifPresent(path => {
                window.location.href = path;
            }).ifEmpty(() => {
                request.jump('com', '/view/ccg/007/d/index.xhtml?saml=auto');
            });
        }

        export function keepSerializedSession() {
            let dfd = $.Deferred();
            dfd.resolve();
//            request.ajax("/shr/web/session/serialize").done(res => {
//                uk.sessionStorage.setItem(STORAGE_KEY_SERIALIZED_SESSION, res);
//                dfd.resolve();
//            });
//
            return dfd.promise();
        }

        export function restoreSessionTo(webAppId: WebAppId) {
            let dfd = $.Deferred();
            dfd.resolve();
            return dfd.promise();

//            let serializedTicket = uk.sessionStorage.getItem(STORAGE_KEY_SERIALIZED_SESSION).get();
//            return (<any>request).ajax(webAppId, "/shr/web/session/restore", serializedTicket, null, false);
        }
    }

    export function jumpToTopPage() {
        jumpToMenu('nts.uk.com.web/view/ccg/008/a/index.xhtml');
    }

    export function jumpToSettingPersonalPage() {
        jumpToOtherWebApp('com', 'view/cmm/048/a/index.xhtml');
    }

    export function resolvePath(path: string) {
        var destination: Locator;
        if (path.charAt(0) === '/') {
            destination = location.appRoot.mergeRelativePath(path);
        } else {
            destination = location.current.mergeRelativePath(path);
        }

        return destination.serialize();
    }

    export module location {
        export var current = new Locator(window.location.href);
        export var appRoot = current.mergeRelativePath(__viewContext.rootPath);
        export var siteRoot = appRoot.mergeRelativePath('../');
        export var ajaxRootDir = 'webapi/';

        var currentAppName = _.takeRight(appRoot.serialize().split('/'), 2)[0];
        export var currentAppId: WebAppId;
        for (var id in WEB_APP_NAME) {
            if (currentAppName === WEB_APP_NAME[id]) {
                currentAppId = <WebAppId>id;
                break;
            }
        }
    };

    export module language {

        export function changeLanguage(languageId: string, userId: string): JQueryPromise<boolean> {
            let dfd = $.Deferred<boolean>();
            if (languageId !== __viewContext.user.selectedLanguage.basicLanguageId) {
                $.when(nts.uk.request.ajax("com", "language/change/" + languageId),
                    nts.uk.request.ajax("at", "language/change/" + languageId))
                    .done(function() {
                    setTimeout(() => {
                        nts.uk.request.ajax("com","/ctx/sys/auth/user/updateLanguage", {
                            languageId: languageId,
                            userId: userId
                        }).done(function() {
                            dfd.resolve(true);
                        }).fail(function(res: any) {
                            dfd.reject(res);
                        });
                    }, 200);
                });
            } else {
                dfd.resolve(false);
            }

            return dfd.promise();
        }
    }
}
