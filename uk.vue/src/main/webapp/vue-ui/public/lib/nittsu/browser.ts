module nts.uk.util {
    let _visualWidth, _fullPage = true;
    export class browser {
        public static get portrait() {
            return !this.landscapse;
        }

        public static get landscapse() {
            return window.innerWidth > window.innerHeight;
        }

        public static get mobile() {
            let check = false;
            (function(a) {
                if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4))) {
                    check = true;
                }
            })(navigator.userAgent || navigator.vendor || (window as any).opera);

            return check;
        }

        public static get tablet() {
            let check = false;
            (function(a) {
                if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4))) {
                    check = true;
                }
            })(navigator.userAgent || navigator.vendor || (window as any).opera);

            return check;
        }
        
        public static get safari() {
            let check = false;
            (function(a) {
                if (/Version\/([0-9\._]+).*Safari/.test(a)) {
                    check = true;
                }
            })(navigator.userAgent || navigator.vendor || (window as any).opera);
            
            return check;
        }
        
        public static get ipad() {
            let check = false, self = this;
            (function(a) {
                if (/ipad/.test(a && a.toLowerCase())
                    || (self.safari && navigator.maxTouchPoints && navigator.maxTouchPoints > 2)) {
                    check = true;
                }
            })(navigator.userAgent || navigator.vendor || (window as any).opera);
            
            return check;
        }
        
        public static get isZooming() {
            return !_fullPage;
        }

        /**
         * Mobile and portrait
         */
        public static get mp() {
            return this.mobile && this.portrait;
        }


        /**
         * Mobile and landscapse
         */
        public static get ml() {
            return this.mobile && this.landscapse;
        }

        public static get ios() {
            return /iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
        }

        public static get width() {
            return window.innerWidth;
        }

        public static get height() {
            return window.innerHeight;
        }
        
        public static set tabletWidth(wv) {
            _visualWidth = wv;
        }

        public static get version() {
            let ua = navigator.userAgent,
                tem,
                M = ua.match(/(opera|chrome|safari|firefox|msie|trident(?=\/))\/?\s*(\d+)/i) || [];

            if (/trident/i.test(M[1])) {
                tem = /\brv[ :]+(\d+)/g.exec(ua) || [];

                return 'IE ' + (tem[1] || '');
            }

            if (M[1] === 'Chrome') {
                tem = ua.match(/\b(OPR|Edge)\/(\d+)/);
                if (tem != null) {
                    return tem.slice(1).join(' ').replace('OPR', 'Opera');
                }
            }

            M = M[2] ? [M[1], M[2]] : [navigator.appName, navigator.appVersion, '-?'];

            // tslint:disable-next-line: no-conditional-assignment
            if ((tem = ua.match(/version\/(\d+)/i)) != null) {
                M.splice(1, 1, tem[1]);
            }

            return M.join(' ');
        }

        public static get private() {
            const d = $.Deferred<boolean>();
            const $wd = window as any,
                yes = () => d.resolve(true), // is in private mode
                not = () => d.resolve(false), // not in private mode
                testLocalStorage = () => {
                    try {
                        if (localStorage.length) {
                            not();
                        } else {
                            localStorage.x = 1;
                            localStorage.removeItem('x');

                            not();
                        }
                    } catch (e) {
                        // Safari only enables cookie in private mode
                        // if cookie is disabled, then all client side storage is disabled
                        // if all client side storage is disabled, then there is no point
                        // in using private mode
                        navigator.cookieEnabled ? yes() : not();
                    }
                };

            // Chrome & Opera
            if ($wd.webkitRequestFileSystem) {
                $wd.webkitRequestFileSystem(1, 0, not, yes);
                
                return d.promise();
            }

            // Firefox
            if ('MozAppearance' in document.documentElement.style) {
                if (indexedDB === null) {
                    yes();
                } else {
                    const db = indexedDB.open('test');

                    db.onerror = yes;
                    db.onsuccess = not;
                }
                
                return d.promise();
            }

            // Safari
            const isSafari = navigator.userAgent.match(/Version\/([0-9\._]+).*Safari/);

            if (isSafari) {
                const version = parseInt(isSafari[1], 10);

                if (version < 11) {
                    testLocalStorage();
                }

                try {
                    $wd.openDatabase(null, null, null, null);

                    not();
                } catch (_) {
                    yes();
                }
                
                return d.promise();
            }

            // IE10+ & Edge InPrivate
            if (!$wd.indexedDB && ($wd.PointerEvent || $wd.MSPointerEvent)) {
                yes();
                
                return d.promise();
            }

            // default navigation mode
            not();
            return d.promise();
        }
        
        public static adjustView() {
            if (!this.tablet && !this.ipad) return;
            const viewport = document.querySelector("meta[name='viewport']");
            if (_.isNil(viewport)) return;
            const width = _visualWidth || 1280, screenWidth, initialScale,
                  orientation = window.matchMedia("(orientation: portrait)"),
                  oriented = e => {
                    if (!e.matches && this.ipad) {
                        screenWidth = screen.height;
                    } else {
                        screenWidth = screen.width;
                    }
                    
					// check cho iPad to
					const self = nts.uk.util.browser;
					if ((self.tablet && self.ipad  && (screen.width == 810 || screen.height == 810)) || (!self.tablet && self.ipad)) {
						if (screen.height < screen.width) {
							screenWidth = screen.height;
						} else {
	                        screenWidth = screen.width;
	                    }
					}
					
                    initialScale = screenWidth / width;
                    viewport.setAttribute("content", `width=${width}, initial-scale=${initialScale}`);
                };
            
			if (!this.checkNotError()) {
	            oriented(orientation);
				oriented = (e => this.fixViewIpad9(width, e));
			}
            
            orientation.addListener(oriented);
            oriented(orientation);
            
            visualViewport.addEventListener("resize", () => {
                if (visualViewport.width >= document.documentElement.clientWidth) _fullPage = true;
                else _fullPage = false;
            });
			
			window.onpageshow = (() => {
				if (!nts.uk.util.browser.checkNotError()) {
					nts.uk.util.browser.fixViewIpad9(width, orientation);
					orientation.removeListener(oriented);
            		orientation.addListener(() => nts.uk.util.browser.fixViewIpad9(width, orientation));
				}
			});
        }

		private static checkNotError(): boolean {
			const self = nts.uk.util.browser;
			if (!self.safari || (self.tablet && self.ipad && !(screen.width == 810 || screen.height == 810))) return true;
			const openedKDW003 = uk.sessionStorage.getItem("nts.uk.session.OPENED_KDW003");
			if (openedKDW003.isPresent()) return false;
			
			return true;
		}

		private static fixViewIpad9(width: any, orientation: any) {
			const screenWidth, initialScale;
			if(screen.width < screen.height) {
				screenWidth = 1279.9999;
			} else {
				screenWidth = 810;
			}
	        initialScale = screenWidth / width;
			const viewport = document.querySelector("meta[name='viewport']");
			viewport.setAttribute("content", `width=${width}, initial-scale=${initialScale}`);
		}
    }
}

const b = nts.uk.util.browser;

b.private.then(v => {
    if (v) {
        if (b.ios && b.version === 'Safari 10') {
            document.body.innerHTML = '<div style="text-align: center; font-size: 2em; padding: 2em 1em;">ç¾åœ¨ã”åˆ©ç”¨ã®ç«¯æœ«ã¯ã€ãƒ—ãƒ©ã‚¤ãƒ™ãƒ¼ãƒˆãƒ¢ãƒ¼ãƒ‰ã§ã¯æ­£å¸¸ã«å‹•ä½œã—ãªã„å¯èƒ½æ€§ãŒã‚ã‚Šã¾ã™ã€‚\né€šå¸¸ãƒ¢ãƒ¼ãƒ‰ã§èµ·å‹•ã—ã¦ãã ã•ã„ã€‚</div>';
        }
    }
});