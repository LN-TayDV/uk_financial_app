/// <reference path="../reference.ts"/>

module nts.uk.ui {

    export module toBeResource {
	export const confirmCheckBox = "ä¸Šè¨˜å†…å®¹ã‚’ç¢ºèªã—ã€åŒæ„ã—ã¾ã—ãŸã€‚";
        export const conclude = "æ±ºå®š";
        export const yes = "ã¯ã„";
        export const no = "ã„ã„ãˆ";
        export const cancel = "ã‚­ãƒ£ãƒ³ã‚»ãƒ«";
        export const close = "é–‰ã˜ã‚‹";
        export const info = "æƒ…å ±";
        export const warn = "è­¦å‘Š";
        export const error = "ã‚¨ãƒ©ãƒ¼";
        export const confirm = "ç¢ºèª";
        export const unset = "æœªè¨­å®š";
        export const errorContent = "ã‚¨ãƒ©ãƒ¼å†…å®¹";
        export const errorCode = "ã‚¨ãƒ©ãƒ¼ã‚³ãƒ¼ãƒ‰";
        export const errorList = "ã‚¨ãƒ©ãƒ¼ä¸€è¦§";
        export const errorPoint = "ã‚¨ãƒ©ãƒ¼ç®‡æ‰€";
        export const errorDetail = "ã‚¨ãƒ©ãƒ¼è©³ç´°";
        export const tab = "ã‚¿ãƒ–";
        export const plzWait = "ãŠå¾…ã¡ãã ã•ã„";
        export const targetNotFound = "å¯¾è±¡ãƒ‡ãƒ¼ã‚¿ãŒã‚ã‚Šã¾ã›ã‚“"; // FND_E_SEARCH_NOHITã¨çµ±åˆã—ãŸã„
        export const clear = "è§£é™¤";
        export const searchBox = "æ¤œç´¢ãƒ†ã‚­ã‚¹ãƒˆãƒœãƒƒã‚¯ã‚¹";
        export const addNewRow = "æ–°è¦è¡Œã®è¿½åŠ ";
        export const deconsteRow = "è¡Œã®å‰Šé™¤";
        export const selectMenu = "ãƒ¡ãƒ‹ãƒ¥ãƒ¼é¸æŠž";
        export const manual = "ãƒžãƒ‹ãƒ¥ã‚¢ãƒ«";
        export const logout = "ãƒ­ã‚°ã‚¢ã‚¦ãƒˆ";
        export const settingPersonal = "å€‹äººæƒ…å ±ã®è¨­å®š";
        export const weekDaysShort = ["æ—¥", "æœˆ", "ç«", "æ°´", "æœ¨", "é‡‘", "åœŸ"];
        export const searchByCodeName = "ã‚³ãƒ¼ãƒ‰ãƒ»åç§°ã§æ¤œç´¢ãƒ»ãƒ»ãƒ»";
        export const search = "æ¤œç´¢";
        export const filter = "çµžã‚Šè¾¼ã¿";
        export const code = "ã‚³ãƒ¼ãƒ‰";
        export const codeAndName = "ã‚³ãƒ¼ãƒ‰ï¼åç§°";
        export const alphabet = "åŠè§’è‹±å­—";
        export const alphaNumeric = "åŠè§’è‹±æ•°å­—";
        export const katakana = "ã‚«ã‚¿ã‚«ãƒŠ";
        export const kana = "ã‚«ãƒŠ";
        export const otherColors = "ãã®ä»–ã®è‰²";
        export const hide = "éš ã™";
        export const decide = "ç¢ºå®š";
        export const refer = "å‚ç…§";
        export const selectViewArea = "è¡¨ç¤ºã‚¨ãƒªã‚¢ã‚’é¸æŠžã™ã‚‹";
        export const showInsideAreaToMain = "ã®ã‚¨ãƒªã‚¢å†…ã‚’ãƒ¡ã‚¤ãƒ³ç”»é¢ã«è¡¨ç¤ºã—ã¾ã™ã€‚";
        export const dragAndDropToChangeArea = "ãƒžã‚¦ã‚¹ã®ãƒ‰ãƒ©ãƒƒã‚°ï¼†ãƒ‰ãƒ­ãƒƒãƒ—ã§ã‚¨ãƒªã‚¢ã‚’å¤‰æ›´ã§ãã¾ã™ã€‚";
        export const invalidImageData = "ä¸æ­£ãªç”»åƒãƒ‡ãƒ¼ã‚¿ã§ã™ã€‚";
        export const legendExample = "å‡¡ä¾‹";
    }

    export function localize(textId: string): string {
        return textId;
    }

    export function writeViewConstraint(constraint: any) {
        if (_.isNil(__viewContext.primitiveValueConstraints)) {
            _.extend(__viewContext, {
                primitiveValueConstraints: {}
            });
        }

        __viewContext.primitiveValueConstraints[constraint.itemCode] = constraint;
    }

    export const confirmSave = function (dirtyChecker: DirtyChecker) {
        const frame = windows.getSelf();

        if (_.isNil(frame.$dialog)) {
            confirmSaveWindow(dirtyChecker);
        } else {
            confirmSaveDialog(dirtyChecker, frame.$dialog);
        }
    }

    function confirmSaveWindow(dirtyChecker: DirtyChecker) {

        var beforeunloadHandler = function (e) {
            if (dirtyChecker.isDirty()) {
                return "ban co muon save hok?";
                //return nts.ui.message('Com_0000105');
            }
        };

        confirmSaveEnable(beforeunloadHandler);
    }

    function confirmSaveDialog(dirtyChecker: DirtyChecker, dialog: JQuery) {
        //dialog* any;
        var beforeunloadHandler = function (e) {
            if (dirtyChecker.isDirty()) {
                e.preventDefault();
                nts.uk.ui.dialog.confirm("Are you sure you want to leave the page?")
                    .ifYes(function () {
                        dirtyChecker.reset();
                        dialog.dialog("close");
                    }).ifNo(function () {
                    })
                //return nts.ui.message('Com_0000105');
            }
        };

        confirmSaveEnableDialog(beforeunloadHandler, dialog);
    }

    export function confirmSaveEnableDialog(beforeunloadHandler, dialog) {
        dialog.on("dialogbeforeclose", beforeunloadHandler);
    };

    export function confirmSaveDisableDialog(dialog) {
        dialog.on("dialogbeforeclose", function () { });
    };

    export function confirmSaveEnable(beforeunloadHandler) {
        $(window).bind('beforeunload', beforeunloadHandler);
    };

    export function confirmSaveDisable() {
        $(window).unbind('beforeunload');
    };

    /**
     * Block UI Module
     * Using for blocking UI when action in progress
     */
    export module block {
        export function clear() {
            const fadeOut = 200;

            $(document.body).unblock({ fadeOut });
        }

        export function grayout() {
            const fadeIn = 200;
            const message: string = toBeResource.plzWait;
            const css = { width: '220px', 'line-height': '32px' };

            $(document.body).block({ message, fadeIn, css });
        }

        export function invisible() {
            const message: null = null;
            const overlayCSS = { opacity: 0 };

            $(document.body).block({ message, overlayCSS });
        }

        export function invisibleElement(element) {
            const message = null;
            const overlayCSS = { opacity: 0 };

            if (_.isNil(element)) return;
            $(element).block({ message, overlayCSS });
        }

        export function clearElement(element) {
            const fadeOut = 200;
            if (_.isNil(element)) return;
            $(element).unblock({ fadeOut });
        }
    }

    export class DirtyChecker {

        targetViewModel: KnockoutObservable<any>;
        initialState: string;

        constructor(targetViewModelObservable: KnockoutObservable<any>) {
            this.targetViewModel = targetViewModelObservable;
            this.initialState = this.getCurrentState();
        }

        getCurrentState() {
            return ko.toJSON(this.targetViewModel());
        }

        reset() {
            this.initialState = this.getCurrentState();
        }

        isDirty() {
            return this.initialState !== this.getCurrentState();
        }
    }

    export module smallExtensions {

        $(() => {
            $(document).on('mouseenter', '.limited-label', e => {
                let $label = $(e.target);

                // Check if contents is overflow
                if (isOverflow($label)) {
                    let text = $label.text() || $label.val();
                    if (nts.uk.util.isNullOrEmpty(text)) {
                        return;
                    }
                    let $view = $('<div />').addClass('limited-label-view')
                        .text(text)
                        .appendTo('body')
                        .position({
                            my: 'left top',
                            at: 'left bottom',
                            of: $label,
                            collision: 'flipfit'
                        });

                    if ($label.attr("disabled")) {
                        let id = "#" + $label.attr("id");
                        $(document).on('mouseleave.limitedlabel', id, () => {
                            $(document).off('mouseleave.limitedlabel', id);
                            $view.remove();
                        });
                        return;
                    }

                    $label.bind('mouseleave.limitedlabel', () => {
                        $label.unbind('mouseleave.limitedlabel');
                        $view.remove();
                    });

                    $label.on('remove', function () {
                        $view.remove();
                    });
                }
            });
        });

        export function isOverflow($label) {
            if ($label[0].nodeName === "INPUT"
                && (window.navigator.userAgent.indexOf("MSIE") > -1
                    || !!window.navigator.userAgent.match(/trident/i))) {
                let $div = $("<div/>").appendTo($(document.body));
                let style = $label[0].currentStyle;
                if (style) {
                    for (let p in style) {
                        $div[0].style[p] = style[p];
                    }
                }

                $div.html($label.val());
                let width = $div.outerWidth();
                let scrollWidth = $div[0].scrollWidth;
                $div.remove();
                return width < scrollWidth;
            }

            return $label[0].offsetWidth < $label[0].scrollWidth;
        }
    }

    export module keyboardStream {

        let _lastKey: { code: number, time: Date } = {
            code: undefined,
            time: undefined
        };

        export function lastKey(): { code: number, time: Date } {
            return {
                code: _lastKey.code,
                time: _lastKey.time
            };
        }

        export function wasKeyDown(keyCode: number, millisToExpire: number): boolean {

            return _lastKey.code === keyCode
                && (+new Date() - +_lastKey.time <= millisToExpire);
        }

        $(() => {

            $(window).on("keydown", e => {
                _lastKey.code = e.keyCode;
                _lastKey.time = new Date();
            });

        });
    }

    module buttonExtension {
        // ãƒœã‚¿ãƒ³ã®ä¸Šéƒ¨åˆ†ã‚’ã‚¯ãƒªãƒƒã‚¯ã™ã‚‹ã¨ã€ãƒœã‚¿ãƒ³ã®ç¯„å›²ã‹ã‚‰ãƒžã‚¦ã‚¹ã‚«ãƒ¼ã‚½ãƒ«ãŒå¤–ã‚Œã¦ã—ã¾ã„ã€
        // clickã‚¤ãƒ™ãƒ³ãƒˆãŒç™ºç”Ÿã—ãªããªã‚‹ä¸å…·åˆãŒã‚ã‚‹ã€‚
        // ãƒ€ãƒŸãƒ¼ã®divã‚’ç”Ÿæˆã—ã€ãã“ã§mouseupã‚¤ãƒ™ãƒ³ãƒˆã‚’æ‹¾ã†ã“ã¨ã§ä¸å…·åˆã‚’å›žé¿ã€‚

        // Emulate click event by cache & trigger
        $(() => {
            const cache: {
                button: Element | null;
                position: {
                    x: number;
                    y: number;
                } | null;
            } = {
                button: null,
                position: null
            };

            $(document)
                .on('mouseup', (evt: JQueryEventObject) => {
                    const { button, position } = cache;
                    const { target, pageX, pageY } = evt;

                    if (target.tagName !== 'BUTTON' && !$(target).closest('button').is(button)) {
                        if (button && position) {
                            const { x, y } = position;

                            if (x === pageX && y === pageY) {
                                // trigger click event of button if mouseup outside
                                $(button).trigger('click');
                            }
                        }
                    }

                    cache.button = null;
                    cache.position = null;
                })
                .on('mousedown', 'button', (evt: JQueryEventObject) => {
                    const { target } = evt;
                    cache.button = target.tagName === 'BUTTON' ? target : $(target).closest('button').get(0);

                    cache.position = {
                        x: evt.pageX,
                        y: evt.pageY
                    };
                });
        });

        /*$(() => {
            $("body")
                .on("mousedown", "button", e => {
                    var $button = $(e.target);
                    var $dammy = $("<div>")
                        .css({
                            background: "transparent",
                            position: "absolute",
                            width: $button.outerWidth(),
                            height: parseInt($button.css("top"), 10),
                            cursor: "pointer",
                            opacity: 100
                        })
                        .appendTo("body")
                        .position({
                            my: "left bottom",
                            at: "left top",
                            of: e.target
                        })
                        .on("mouseup", eup => {
                            $dammy.remove();
                            $button.click();
                        });

                    $(window).on("mouseup.dammyevent", () => {
                        $dammy.remove();
                        $(window).off("mouseup.dammyevent");
                    });
                });
        });*/
    }

    export module loginAlert {

        export var LOGIN_SYSTEM = "nts.uk.request.LOGIN_SYSTEM";
        export var LOGIN_ALERT = "nts.uk.session.LOGIN_ALERT_DIALOG_OPENED";
        export var LOGIN_CURRENT = "nts.uk.session.LOGIN_CURRENT";

        export function loginMark() {

            let login = nts.uk.localStorage.getItemAsJson(LOGIN_SYSTEM)
                .orElse({ 'count': 0 });

            login.count++;

            nts.uk.localStorage.setItemAsJson(LOGIN_SYSTEM, login);
        }

        export function initAlertSystem(): LoginAlertSystem {

            return new LoginAlertSystem();
        }

        export class LoginAlertSystem {

            loginMark: number = 0;
            const LOGIN_PAGE = [
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.com + "/view/ccg/007/b/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.com + "/view/ccg/007/c/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.com + "/view/ccg/007/d/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.com + "/view/ccg/007/h/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.com + "/view/ccg/033/a/index.xhtml"),
                // KDP003
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/003/a/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/003/d/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/003/f/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/003/k/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/003/m/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/003/p/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/003/q/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/003/r/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/003/s/index.xhtml"),
                // KDP005
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/005/a/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/005/h/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/005/h2/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/005/i/index.xhtml")
            ];

            const DIALOG_KDP002 = [
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/002/b/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/002/c/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/002/e/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/002/l/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/002/t/index.xhtml"),
                nts.uk.request.resolvePath(__viewContext.rootPath + "../" + nts.uk.request.WEB_APP_NAME.at + "/view/kdp/002/u/index.xhtml")
            ]

            const urlKDP = [
                'nts.uk.at.web/view/kdp/003/a/index.xhtml',
                'nts.uk.at.web/view/kdp/005/a/index.xhtml'
            ]

            constructor() {
                this.loginMark = this.getLoginInfo().count;
                nts.uk.sessionStorage.removeItem(LOGIN_ALERT);
            }

            getLoginInfo(): any {
                return nts.uk.localStorage.getItemAsJson(LOGIN_SYSTEM)
                    .orElse({ 'count': 0 });
            }

            initSystem() {
                let self = this;

                nts.uk.localStorage.setItem(LOGIN_CURRENT, __viewContext.user.employeeId);

                window.onstorage = (ev) => {
                    let isAlerted = nts.uk.sessionStorage.getItemAsJson(LOGIN_ALERT).orElse(false);

                    if (self.checkDialogKDP002() || isAlerted)
                        return;

                    if (self.isLoginPageNow() || isAlerted)
                        return;

                    let login = self.getLoginInfo();
                    let logined = nts.uk.localStorage.getItem(LOGIN_CURRENT).orElse('');
                    let current = __viewContext.user.employeeId;

                    if (login.count !== self.loginMark && (logined !== '' && logined !== current)) {
                        nts.uk.sessionStorage.setItemAsJson(LOGIN_ALERT, true);
                        setTimeout(() => {
                            nts.uk.ui.dialog.info({ messageId: "Msg_3605" }).then(() => {
                                nts.uk.characteristics.restore("loginMode").done(mode => {
                                    let rgc = nts.uk.ui.windows.rgc();
									switch(mode){
					                    case nts.uk.characteristics.LoginMode.ADSSO:
					                        rgc.nts.uk.request.login.jumpToUsedSSOLoginPage();
					                        break;
					                    case nts.uk.characteristics.LoginMode.AUTO_SAML:
					                        rgc.nts.uk.request.login.jumpToUsedAutoSAMLLoginPage();
					                        break;
					                    default:
					                        rgc.nts.uk.request.login.jumpToUsedLoginPage();
					                        break;
					                }
                                });
                            });
                        }, 500);
                    }
                };
            }

            isLoginPageNow() {
                let currentPath = nts.uk.request.location.current.rawUrl;
                return this.LOGIN_PAGE.indexOf(currentPath) >= 0;
            }
			
            checkDialogKDP002() {
                let self = this;
                let currentPath = nts.uk.request.location.current.rawUrl;
                let rootPath = nts.uk.ui.windows.rgc().nts.uk.request.location.current.rawUrl;

                if (self.DIALOG_KDP002.indexOf(currentPath) >= 0)
                    if (self.urlKDP.find((e: string) => rootPath.endsWith(e)))
                        return true;

                return false;
            }

            getMainContext() {
                let self = nts.uk.ui.windows.getSelf();
                while (!self.isRoot) {
                    self = self.parent;
                }
                return self.globalContext;
            }
        }
    }

    export module color {
        // cps-employees-ko-comp.ts
        export var cpsPanelHeader = "#00B050";
        // ccg003
        export var ccgpanel = "#F2F8EE";
        export var ccg_bg_accordion = "#D7EEED";
        // ccg015
        export var ccgCaret = "#97D155";
        // ccg018
        export var ccg018_header = "#CFF1A5";
        // cmm011
        export var cmm011_header_color = "#CFF1A5";
        // cmm015
        export var cmm015_label = "#EDFAC2";
        // step-wizard-ko-ext.ts
        export var cps002_wizard = "#E2F79F";
        export var cps002_wizard_active = "#00B050";
        export var cps002_caret = "#AEEE60";
        // cps003f
        export var cps003d_header = "#CFF1A5";
        // ktg001b, ktg004b
        export var ktg_table_th = "#CFF1A5";
        // kmk004
        export var kmk004_table_color = "#E0F59E";
        export var kmk004g_table_color = "#92D050";
        // ksu002
        export var ksu002_btn_copy_active = "#01956A";

        export function applyColor() {
            // TODO: Check edition from __viewContext
            let editionValue = localStorage.getItem("editionValue").orElse('');
            if (editionValue == nts.uk.ui.EditionMode.MINI){
                cpsPanelHeader = "#FF9800";
                ccgpanel = "#F5E8BF";
                ccg_bg_accordion = "#F3F3E6";
                ccgCaret = "#FFD54F";
                ccg018_header = "#FFD54F";
                cmm011_header_color = "#FFD54F";
                cmm015_label = "#FFDC73";
                cps002_wizard = "#FFD54F";
                cps002_wizard_active = "#FF9800";
                cps002_caret = "#FFB74D";
                cps003d_header = "#FFB74D";
                ktg_table_th = "#FFB74D";
                kmk004_table_color = "#FFD54F";
                kmk004g_table_color = "#FF9800";
                ksu002_btn_copy_active = "#FF9800";
            }
        }
        applyColor();

        export function getHelpButtonImage(baseImg: string){
            let editionValue = localStorage.getItem("editionValue").orElse('');
            let edit = editionValue == nts.uk.ui.EditionMode.MINI ? "-mini.png" : ".png";
            return baseImg + edit;
        }
    }
}
