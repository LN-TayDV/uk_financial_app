/// <reference path="../reference.ts"/>

module nts.uk.ui {

    export module toBeResource {
	export const confirmCheckBox = "上記内容を確認し、同意しました。";
        export const conclude = "決定";
        export const yes = "はい";
        export const no = "いいえ";
        export const cancel = "キャンセル";
        export const close = "閉じる";
        export const info = "情報";
        export const warn = "警告";
        export const error = "エラー";
        export const confirm = "確認";
        export const unset = "未設定";
        export const errorContent = "エラー内容";
        export const errorCode = "エラーコード";
        export const errorList = "エラー一覧";
        export const errorPoint = "エラー箇所";
        export const errorDetail = "エラー詳細";
        export const tab = "タブ";
        export const plzWait = "お待ちください";
        export const targetNotFound = "対象データがありません"; // FND_E_SEARCH_NOHITと統合したい
        export const clear = "解除";
        export const searchBox = "検索テキストボックス";
        export const addNewRow = "新規行の追加";
        export const deconsteRow = "行の削除";
        export const selectMenu = "メニュー選択";
        export const manual = "マニュアル";
        export const logout = "ログアウト";
        export const settingPersonal = "個人情報の設定";
        export const weekDaysShort = ["日", "月", "火", "水", "木", "金", "土"];
        export const searchByCodeName = "コード・名称で検索・・・";
        export const search = "検索";
        export const filter = "絞り込み";
        export const code = "コード";
        export const codeAndName = "コード／名称";
        export const alphabet = "半角英字";
        export const alphaNumeric = "半角英数字";
        export const katakana = "カタカナ";
        export const kana = "カナ";
        export const otherColors = "その他の色";
        export const hide = "隠す";
        export const decide = "確定";
        export const refer = "参照";
        export const selectViewArea = "表示エリアを選択する";
        export const showInsideAreaToMain = "のエリア内をメイン画面に表示します。";
        export const dragAndDropToChangeArea = "マウスのドラッグ＆ドロップでエリアを変更できます。";
        export const invalidImageData = "不正な画像データです。";
        export const legendExample = "凡例";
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
        // ボタンの上部分をクリックすると、ボタンの範囲からマウスカーソルが外れてしまい、
        // clickイベントが発生しなくなる不具合がある。
        // ダミーのdivを生成し、そこでmouseupイベントを拾うことで不具合を回避。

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
