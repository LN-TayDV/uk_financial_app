module nts.uk.ui.header {
    const MENU_KEY = 'UK-Menu';
    const MENU_SET = 'nts.uk.session.MENU_SET';
    @component({
        name: 'ui-header',
        template: `
        <div class="hamberger" data-bind="
                click: $component.hambergerClick,
                if: $component.isHamburgerMenu() === true,
                css: {
                    'hover': $component.menuSet.click(),
                    'disabled-pointer': !$component.isHamburgerMenu()
                }">
            <svg viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="16" height="2" rx="1" fill="white"/>
                <rect y="6" width="16" height="2" rx="1" fill="white"/>
                <rect y="12" width="16" height="2" rx="1" fill="white"/>
            </svg>
            <div class="menu-dropdown menu-hamberger" data-bind="css: { hidden: !$component.menuSet.click() }">
                <div class="menu-column">
                    <div class="menu-header" data-bind="i18n: 'CCG020_1'"></div>
                    <div class="menu-item" data-bind="foreach: $component.menuSet.items">
                        <div class="item" data-bind="
                            i18n: $data.webMenuName,
                            click: function() { $component.selectSet($data, true) },
                            css: { 
                                selected: $component.menuSet.items() && $data.selected
                            }"></div>
                    </div>
                </div>
            </div>
        </div>
        <div class="logo-area" data-bind="visible: $component.showLogo, css: { 'logo-option1' : !$component.isHamburgerMenu() }" >
            <!-- ko if: $component.editionType() == '0' -->
                <i id="logo" data-bind = "ntsIcon: { no: 162, width: 75, height: 37 }" class="img-icon"></i>
            <!-- /ko -->
            <!-- ko if: $component.editionType() == '1' -->
                <i id="logo" data-bind = "ntsIcon: { no: 362, width: 75, height: 37 }, click: $component.goToTopPage" class="img-icon"></i>
            <!-- /ko -->
            <i class="control-slider pre-slider" data-bind="
                ntsIcon: { no: 129, width: 25, height: 25 },
                click: $component.handlePrevSlider"></i>
        </div>
        <div data-bind="if: menuSet?.items().length != 0 &amp;&amp; $component.isHamburgerMenu() === false">
            <div class="menu-set-groups" data-bind="ntsTabPanel: { dataSource: tabs, active: selectedTab }">
                <div data-bind="foreach: { data: $component.menuSet.items, as: 'set' }">
                    <div data-bind="attr: { class: 'tab-content-' + ($index() + 1) }, if: $component.selectedTab() === 'tab-' + ( $index() + 1 ) ">
                        <div class="menu-groups-1" data-bind="foreach: { data: $component.menuBars, as: 'bar', afterRender: $component.showPrevOrNextSlider.bind($component) }">
                            <div class="item-group slide-item" data-bind="
                                    event: {
                                        mouseover: function() { $component.itemBarHover(bar) },
                                        mouseout: function() { $component.itemBarMouseOut(bar) }
                                    },
                                    css: {
                                        'hover': bar.click()
                                    },
                                    style: {
                                        'display': bar.display()
                                    },
                                    attr: {
                                        'data-column': (bar.titleMenu || []).length
                                    }">
                                    <span class="bar-item-title" data-bind="text: bar.menuBarName, click: function() { $component.selectBar(bar) }"></span>
                                <div class="menu-dropdown menu-item menu-bar" data-bind="css: { hidden: !bar.click() || !bar.titleMenu.length }, foreach: { data: bar.titleMenu, as: 'title' }" style="z-index: 90012">
                                    <div class="menu-column">
                                        <div class="menu-header" data-bind="
                                            i18n: title.titleMenuName,
                                            style: {
                                                'color': title.textColor,
                                                'background-color': title.backgroundColor
                                            }"></div>
                                        <div class="menu-items" data-bind="foreach: title.treeMenu">
                                            <div class="item" data-bind="
                                                i18n: $component.getName($data),
                                                click: function() { $component.selectMenu($data, bar) },                        
                                                css: { 
                                                    selected: false,
                                                    'divider': !$data.url || $data.url === '-'
                                                }"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div data-bind="if: menuBars().length != 0 &amp;&amp; $component.isHamburgerMenu() === true">
            <div class="menu-groups" data-bind="foreach: { data: $component.menuBars, as: 'bar', afterRender: $component.showPrevOrNextSlider.bind($component) }">
                <div class="item-group slide-item" data-bind="
                        event: {
                            mouseover: function() { $component.itemBarHover(bar) },
                            mouseout: function() { $component.itemBarMouseOut(bar) }
                        },
                        css: {
                            'hover': bar.click()
                        },
                        style: {
                            'display': bar.display()
                        },
                        attr: {
                            'data-column': (bar.titleMenu || []).length
                        }">
                        <span class="bar-item-title" data-bind="text: bar.menuBarName, click: function() { $component.selectBar(bar) }"></span>
                    <div class="menu-dropdown menu-item menu-bar" data-bind="css: { hidden: !bar.click() || !bar.titleMenu.length }, foreach: { data: bar.titleMenu, as: 'title' }" style="z-index: 90012">
                        <div class="menu-column">
                            <div class="menu-header" data-bind="
                                i18n: title.titleMenuName,
                                style: {
                                    'color': title.textColor,
                                    'background-color': title.backgroundColor
                                }"></div>
                            <div class="menu-items" data-bind="foreach: title.treeMenu">
                                <div class="item" data-bind="
                                    i18n: $component.getName($data),
                                    click: function() { $component.selectMenu($data, bar) },                        
                                    css: { 
                                        selected: false,
                                        'divider': !$data.url || $data.url === '-'
                                    }"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div data-bind="if: menuBars().length === 0 || $component.isLoading()">
            <div class="menu-groups" data-bind="css: { 'menu-groups-hamburger-menu': $component.isHamburgerMenu() === false }">
                <div class="item-group slide-item">
                    <span class="bar-item-title"></span>
                </div>
            </div>
        </div>
        <div class="user-info">
            <div class="next-slider-area">
                <i class="control-slider next-slider" data-bind="
                    ntsIcon: { no: 128, width: 25, height: 25 },
                    click: $component.handleNextSlider"></i>
            </div>
            <div class="menu-groups">
                <div class="item-group" style="margin-right: 10px;">
                    <ccg020-component style="position: relative; top: -3px;"></ccg020-component>
                </div>
                <div class="item-group" data-bind="
                        css: {
                            hover: $component.companyNameClick
                        }">
                    <span class="bar-item-title company" data-bind="text: $component.companyName" style="padding-right: 3px;"></span>
                    <!-- , click: $component.companiesClick -->
                    <!--
                    <div class="menu-dropdown menu-item">
                        <div class="menu-column">
                            <div class="menu-items" data-bind="foreach: { data: $component.companies, as: 'company' }">
                                <div class="item" data-bind="
                                    i18n: company.companyName,
                                    click: function() { $component.selectCompany($data) }
                                "></div>
                                <div class="item divider divider-company"></div>
                            </div>
                        </div>
                    </div>
                    <i data-bind="ntsIcon: { no: 135, width: 10, height: 10 }" style="margin-right: 5px; cursor: pointer;"></i>
                    -->
                </div>
                <span class="divider"></span>
                <div class="item-group" data-bind="
                        css: {
                            hover: $component.userNameClick
                        }">
                    <span class="bar-item-title user-name" data-bind="text: $component.userName, click: $component.userClick"></span>
                    <div class="menu-dropdown menu-item">
                        <div class="menu-column">
                            <div class="menu-items">
                                <div class="item" data-bind="i18n: 'CCG020_5', click: $component.settingPerson, if: $component.showPersonSetting"></div>
                                <div data-bind="if: $component.showPersonSetting" class="item divider"></div>
                                <div class="item" data-bind="i18n: 'CCG020_4', click: $component.manual, if: $component.showManual"></div>
                                <div data-bind="if: $component.showManual" class="item divider"></div>
                                <div class="item" data-bind="i18n: 'CCG020_6', click: $component.showVersionDialog " id="A3_5"></div>
                                <div class="item divider"></div>
                                <div class="item" data-bind="i18n: 'CCG020_3', click: $component.logout"></div>
                            </div>
                        </div>
                    </div>
                    <i data-bind="ntsIcon: { no: 135, width: 10, height: 10 }, click: $component.userClick" style="margin-right: 5px; cursor: pointer;"></i>
                </div>
            </div>
            <div id="notice-msg" class="avatar notification">
                <i id="new-mark-msg" style="display: none" data-bind="ntsIcon: { no: 165, width: 13, height: 13 }"></i>
            </div>
        </div>
        <div class="pg-area">
            <div class="pg-name">
                <span id="pg-disp-name" data-bind="text: pgName" style="cursor: default"></span>
            </div>
        </div>
        `
    })
    export class HeaderViewModel extends ko.ViewModel {
        ctrl: KnockoutObservable<boolean> = ko.observable(false);
        click: KnockoutObservable<boolean> = ko.observable(false);

        tabs = ko.observableArray([]);
        selectedTab = ko.observable('tab-2');

        menuSet: {
            click: KnockoutObservable<boolean>;
            items: KnockoutObservableArray<MenuSet>;
        } = {
                click: ko.observable(false),
                items: ko.observableArray([])
            }


        menuBars!: KnockoutComputed<MenuBar[]>;
        countMenuBar: KnockoutObservable<number> = ko.observable(0);

        userName: KnockoutObservable<string> = ko.observable('');
        userNameClick: KnockoutObservable<boolean> = ko.observable(false);

        companies: KnockoutObservableArray<any> = ko.observableArray([]);

        companyName!: KnockoutComputed<string>;

        currentCompanyId: KnockoutObservable<string> = ko.observable('');

        companyNameClick: KnockoutObservable<boolean> = ko.observable(false);

        pgName: KnockoutObservable<string> = ko.observable('');
        pgId: KnockoutObservable<string> = ko.observable('');

        showManual: KnockoutObservable<boolean> = ko.observable(false);
        personincharge: KnockoutObservable<boolean> = ko.observable(false);

        showLogo: KnockoutObservable<boolean> = ko.observable(false);
        editionType : KnockoutObservable<number> = ko.observable(0); // 0 : standard, 1: mini

        isHamburgerMenu: KnockoutObservable<boolean> = ko.observable(null);

        isLoading: KnockoutObservable<boolean> = ko.observable(true);
        showPersonSetting: KnockoutObservable<boolean> = ko.observable(false);
        countMenuTab: KnockoutObservable<number>   = ko.observable(0);
        visibleTab: KnockoutObservable<boolean> = ko.observable(false);
        created() {
            const vm = this;

            vm.menuBars = ko.computed({
                read: () => {
                    const sets = ko.unwrap<MenuSet[]>(vm.menuSet.items);

                    const selected = _.find(sets, (set: MenuSet) => set.selected === true);

                    if (selected) {
                        return selected.menuBar || [];
                    }

                    const [first] = sets;

                    if (first) {
                        return first.menuBar || [];
                    }

                    return [];
                }
            })

            vm.companyName = ko.computed({
                read: () => {
                    
                    const selectedCid = ko.unwrap<string>(vm.currentCompanyId);
                    
                    const companies = ko.unwrap<any>(vm.companies);

                    const comp = _.find(companies, (c: any) => c.companyId === selectedCid);

                    if (comp) return comp.companyName;

                    return '';
                }
            });

            vm.selectedTab.subscribe(value => {
                _.find(vm.menuSet.items(), (set: MenuSet) => {
                    if (`tab-${set.index}` === value) {
                        vm.selectSet(set, true);
                        vm.setDisplayMenu();
                        vm.setDisplayTab();
                        vm.showPrevOrNextSlider();
                    }
                });
            });
        }

        mounted() {
            const vm = this;

            vm.loadData();

            $('#logo').on('click', function() {
                vm.goToTopPage();
            });

            $(window).on('wd.resize', () => {
                vm.positionLastMenuItem();
                vm.setDisplayMenu();
                vm.setDisplayTab(true);
                vm.showPrevOrNextSlider();
            });
        
            $(document).on('click', (evt) => {
                const isNot = ($c) => !$c.is(evt.target) && $c.has(evt.target).length === 0;
                if (isNot($(".item-group")) && isNot($(".menu-dropdown"))) {
                    _.forEach(vm.menuBars(), (bar: MenuBar) => {
                        bar.click(false);
                    });
                }
            });

            window.addEventListener("storage", (e) => {
                if (e.key === "MENU_CONFIG_UPDATED") {
                    vm.reloadMenuConfig();
                }
            });

            ko.computed({
                read: () => {
                    const mode = ko.unwrap(vm.$window.mode);
                    const show = ko.unwrap(vm.$window.header);

                    if (mode === 'view' && show === true) {
                        vm.$el.classList.remove('hidden');


                        const loadMenuConfig = () => {
                            return vm.$ajax("com", 'sys/portal/webmenu/config/find').done((menuConfig: MenuConfig) => {
                                if (!!menuConfig) {
                                    vm.isLoading(false);
                                    vm.isHamburgerMenu(menuConfig.menuType === 0);
                                    nts.uk.sessionStorage.setItem("nts.uk.session.MENU_TYPE", menuConfig.menuType.toString());

                                    if (!vm.isHamburgerMenu()) {
                                        $('#ccg020 #search-input')[0].style.height = '15px';
                                        $('#ccg020 #search-bar')[0].style.lineHeight = '34px';
                                        $('#ccg020 .ccg002-panel')[0].style.width = '32px';
                                    }
                                }
                            });
                        };

                        nts.uk.sessionStorage.getItem(MENU_SET)
                            .ifPresent(() => loadMenuConfig())
                            .ifEmpty(() => {
                                vm
                                    .$ajax('com', "/sys/portal/webmenu/finddetails")
                                    .fail((error) => {
                                        console.log(error);
                                        vm.$dialog.error(error);
                                    }).done((data: MenuSet[])=> {
                                        nts.uk.sessionStorage.setItem(MENU_SET, JSON.stringify(data))
                                        vm.loadData();
                                        loadMenuConfig().then(() => {
                                            vm.positionLastMenuItem();
                                            vm.setDisplayMenu();
                                            vm.setDisplayTab(true);
                                            vm.showPrevOrNextSlider();
                                        });
                                    });
                            });
                        if (__viewContext.user.isSpecialUser) {
                            vm.showPersonSetting(true);
                        } else {
                            vm
                                .$ajax('com', 'sys/env/userinformationusermethod/canOpenInfor')
                                .then((data: boolean) => vm.showPersonSetting(__viewContext.user.isEmployee && data));
                        }

                        vm
                            .$ajax('com', 'sys/portal/webmenu/showmanual')
                            .then((data: ManualDto) => {
                                vm.showLogo(true);
                                vm.showManual(data.authority);
                                vm.editionType(data.editionType);
                            });

                        vm
                            .$ajax('com', '/sys/portal/webmenu/username')
                            .then((data: string) => {
                                vm.userName(data);
                                vm.getAvatar();
                            });

                        vm
                            .$ajax('com', '/sys/portal/webmenu/companies')
                            .then((data) => vm.companies(data));

                        vm
                            .$ajax('com', '/sys/portal/webmenu/currentCompany')
                            .then((data) => vm.currentCompanyId(data));

                        vm
                            .$ajax('com', '/sys/portal/webmenu/program')
                            .then((response: { name: string }[]) => {
                                if(!_.isEmpty($(".pg-name span").html())){
                                    return;
                                }
                                let queryString = nts.uk.request.location.current.queryString;
                                if (!_.isEmpty(queryString.items)) {
                                    let queryStringArray = Object.keys(queryString.items).map((key) => {
                                        return key + "=" + queryString.get(key);
                                    })
                                    const findResult = response.filter((el: any) => {
                                        let findResult = _.find(queryStringArray, (query)=>{
                                            return query == el.param;
                                        });
                                        return !_.isNil(findResult);
                                    });
                                    const pgName = findResult.length > 0 ? findResult[0] : response[0];
                
                                    if (pgName) {
                                        const { name } = pgName;
                
                                        if (name) {
                                            vm.pgNameInit(name);
                                        }
                                    }
                                } else {
                                    const [first] = response;

                                    if (first) {
                                        const { name } = first;

                                        if (name) {
                                            vm.pgNameInit(name);
                                        }
                                    }
                                }
                            });

                        vm.$nextTick(() => {
                            $(window).trigger('wd.resize');
                            $(window).trigger('wd.setAvatar');
                        });
                    } else {
                        vm.$el.classList.add('hidden');
                    }
                },
                disposeWhenNodeIsRemoved: vm.$el
            });

            $(window)
                .on('keyup', (evt) => {
                    if (_.size($('.menu-dropdown.menu-item.menu-bar.hidden')) < _.size($('.menu-dropdown.menu-item.menu-bar'))) {
                        vm.ctrl(evt.ctrlKey);
                    }
                })
                .on('keydown', (evt) => {
                    if (_.size($('.menu-dropdown.menu-item.menu-bar.hidden')) < _.size($('.menu-dropdown.menu-item.menu-bar'))) {
                        vm.ctrl(evt.ctrlKey);
                    }
                });
        }

        reloadMenuConfig() {
            const vm = this;
            vm.$ajax("com", 'sys/portal/webmenu/config/find')
                .done((menuConfig: MenuConfig) => {
                    if (!!menuConfig) {
                        vm.isLoading(false);
                        vm.isHamburgerMenu(menuConfig.menuType === 0);
                        nts.uk.sessionStorage.setItem(
                            "nts.uk.session.MENU_TYPE",
                            menuConfig.menuType.toString()
                        );
                        vm.positionLastMenuItem();
                        vm.setDisplayMenu();
                        vm.setDisplayTab(true);
                        vm.showPrevOrNextSlider();
                    }
                });
        }

        pgNameInit(name: string) {
            let vm = this;
            vm.pgName(name.substr(7));
            vm.pgId(name.substr(0,7));

            let $el = $("#pg-disp-name");
            let pgid = "<span id='pg-id'>" + vm.pgId() + "</span>";
            let pgidcaret = "<div id='pg-id-caret'></div>"
            $("body").append(pgid);
            $("body").append(pgidcaret);

            $el.mouseenter((e) => {
                let top = $el.offset().top + 23;
                let left = $el.offset().left + 5;
                $("#pg-id").css({"visibility": "visible", "top": top + "px", "left" : left + "px", "z-index" : "1000"});
                $("#pg-id-caret").css({"visibility": "visible", "top": top + "px", "left" : left + "px", "z-index" : "1000"});
            });
            $el.mouseleave((e) => {
                $("#pg-id").css({"visibility": "hidden", "top": "0px", "left" : "0px", "z-index" : "-1"});
                $("#pg-id-caret").css({"visibility": "hidden", "top": "0px", "left" : "0px", "z-index" : "-1"});
            });
        }

        loadData() {
            const vm = this;

            const menuSet: MenuSet[] = JSON.parse(nts.uk.sessionStorage.getItem(MENU_SET).orElse('[]'));

            _.each(menuSet, (set: MenuSet, i: number) => {
                set.index = i + 1;
                _.each(set.menuBar, (bar: MenuBar, index: number) => {
                    bar.hover = ko.observable(false);
                    bar.canHover = ko.observable(false);
                    bar.click = ko.observable(false);
                    if (index < vm.countMenuBar()) {
                        bar.display = ko.observable('none');
                    } else {
                        bar.display = ko.observable('');
                    }
                });
            });

            vm.menuSet.items(menuSet);
            vm.menuSet.items().forEach((item) => {
                vm.tabs.push({
                    id: `tab-${item.index}`,
                    title: item.webMenuName,
                    content: `.tab-content-${item.index}`,
                    enable: ko.observable(true),
                    visible: ko.observable(true)
                })
            });

            if (menuSet.length) {
                var ukMenu:string[] = [];
                try{
                    ukMenu = JSON.parse(nts.uk.localStorage.getItem(MENU_KEY).orElse('[]'));
                }catch{}
                const employeeId = __viewContext.user.employeeId;
                if (!ukMenu.length) {
                    const [firstSet] = menuSet;

                    if (firstSet) {
                        vm.selectSet(firstSet);
                    }
                } else {
                    //ãƒ­ã‚°ã‚¤ãƒ³è€…ã¨åŒã˜employeeIdã‚’æŒã¤menuã‚’æŽ¢ã™
                    let key = employeeId ? employeeId : __viewContext.user.companyId + "_" + __viewContext.user.userId;
                    const latestMyUkMenu = _.find(ukMenu, (u: string) => u.includes(key));
                    const lastSelected = _.find(menuSet, (m: MenuSet) => latestMyUkMenu === `${m.companyId}:${key}:${m.webMenuCode}`);
                    if (lastSelected) {
                        vm.selectSet(lastSelected);
                    } else {
                        const [firstSet] = menuSet;

                        if (firstSet) {
                            vm.selectSet(firstSet);
                        }
                    }
                }
            }

            _.each(vm.menuBars(), (bar: MenuBar, index: number) => {
                const $item = $('.slide-item').eq(index);
                const $userInfo = $('.user-info').last();

                if (!$item.length || !$userInfo.length) {
                    bar.canHover = ko.observable(false);
                    return;
                }

                const itemPos = $item.position();
                const userPos = $userInfo.position();

                if (!itemPos || !userPos) {
                    bar.canHover = ko.observable(false);
                    return;
                }

                const getPositionLeftRight = itemPos.left + $item.outerWidth();

                if (getPositionLeftRight > userPos.left) {
                    bar.hover = ko.observable(false);
                    bar.canHover = ko.observable(false);
                } else {
                    bar.canHover = ko.observable(true);
                }
            });

            $(vm.$el).find('data-bind').removeAttr('data-bind');
        }

        getName(item: MenuTree) {
            const vm = this;

            return ko.computed(() => {
                if (!vm.ctrl()) {
                    return item.displayName;
                }

                return `${item.programId}${item.screenId}`;
            });
        }

        selectSet(item: MenuSet, resetCountMenu?: boolean) {
            const vm = this;
            const sets = ko.unwrap<MenuSet[]>(vm.menuSet.items);
            const employeeId = __viewContext.user.employeeId;

            if (resetCountMenu) {
                vm.countMenuBar(0);
                vm.setDisplayMenu();
            }

            _.each(sets, (set: MenuSet) => {
                set.selected = false;
            });

            item.selected = true;

            vm.menuSet.items.valueHasMutated();

            const [menuBar] = item.menuBar;

            $(vm.$el).find('[data-bind]').removeAttr('data-bind');

            vm.$nextTick(() => vm.setHoverMenu());

            //  $(vm.$el).css({ 'background-color': menuBar.backgroundColor });

            // storage selected set for reload page
            var ukMenu:string[] = [];
            try{
                ukMenu = JSON.parse(nts.uk.localStorage.getItem(MENU_KEY).orElse('[]'));
            }catch{}

            let userId = __viewContext.user.userId;
            let cid = __viewContext.user.companyId;
            if (employeeId){
                ukMenu = ukMenu.filter(s => !s.includes(employeeId));
                ukMenu.push(`${item.companyId}:${employeeId}:${item.webMenuCode}`);
            } else {
                let key = cid + "_" + userId;
                ukMenu = ukMenu.filter(s => !s.includes(key));
                ukMenu.push(`${item.companyId}:${key}:${item.webMenuCode}`);
            }
            nts.uk.localStorage.setItem(MENU_KEY, JSON.stringify(ukMenu));
            vm.selectedTab(`tab-${item.index}`);
        }

        setDisplayMenu() {
            const vm = this;
            _.each(vm.menuSet.items(), (set: MenuSet) => {
                _.each(set.menuBar, (bar: MenuBar, index: number) => {
                    bar.hover(false);
                    bar.canHover(false);
                    if (index < vm.countMenuBar()) {
                        bar.display('none');
                    } else {
                        bar.display('');
                    }
                });
            });

            vm.setHoverMenu();
        }

        setDisplayTab(checkState?: boolean) {
            const vm = this;
            const $tabs = $('.menu-set-groups .tabs-list label');

            $tabs.css('display', '');

            let countMenuTab = checkState ? 0 : vm.countMenuTab();

            if (countMenuTab <= 0) {
                vm.countMenuTab(0);
                vm.syncTabOverflowState();
                return;
            }

            for (let i = 0; i < countMenuTab; i++) {
                $tabs.eq(i).css('display', 'none');
            }

            vm.syncTabOverflowState();
        }

        getOverflowCount() {
            let overflowCount = 0;
            const userInfoLeftTab = $('.user-info').offset().left;

            $('.menu-set-groups .tabs-list label').each(function () {
                const $tab = $(this);
                const tabRight = $tab.offset().left + $tab.outerWidth();
                if (tabRight > userInfoLeftTab) {
                    overflowCount++;
                }
            });
            return overflowCount;
        }


        setHoverMenu() {
            const vm = this;
            _.each(vm.menuBars(), (bar: MenuBar, index: number) => {
                const $item = $('.slide-item').eq(index);
                const $userInfo = $('.user-info').last();

                if (!$item.length || !$userInfo.length) {
                    bar.canHover(false);
                    return;
                }

                const itemPos = $item.position();
                const userPos = $userInfo.position();

                if (!itemPos || !userPos) {
                    bar.canHover(false);
                    return;
                }

                const getPositionLeft = itemPos.left;
                const getPositionLeftRight = getPositionLeft + $item.outerWidth();
                const userInfoLeft = userPos.left;

                if (getPositionLeftRight > userInfoLeft && getPositionLeft > userInfoLeft) {
                    bar.hover(false);
                    bar.canHover(false);
                } else {
                    bar.canHover(true);
                }
            });
        }

        positionLastMenuItem() {
            const vm = this;
            const userInfoPosition = $('.user-info').last().position().left;
            const currentLastPosition = $('.slide-item').last().position()
                ? $('.slide-item').last().position().left + $('.slide-item').last().outerWidth()
                : 0;
            if (currentLastPosition < userInfoPosition
                && vm.countMenuBar() > 0 
            ) {
                vm.countMenuBar(vm.countMenuBar() - 1);
            }

            // ===== TAB =====
            vm.syncTabOverflowState();
        }

        calculateOverflowTabCount() {
            let overflowCount = 0;
            const userInfoLeftTab = $('.user-info').offset().left;

            $('.menu-set-groups .tabs-list label').each(function () {
                const $tab = $(this);
                const tabRight = $tab.offset().left + $tab.outerWidth();

                if (tabRight > userInfoLeftTab) {
                    overflowCount++;
                }
            });

            return overflowCount;
        }

        syncTabOverflowState() {
            const vm = this;
            vm.visibleTab(vm.calculateOverflowTabCount() > 0);
        }

        selectBar(item: MenuBar) {
            const vm = this;

            if (item.link && (!item.titleMenu || item.titleMenu.length === 0)) {
                window.location.href = item.link;
            } else {
                const setClick = !item.click();
                vm.setFalseAllClick();
                item.click(setClick);
                if (setClick) {
                    vm.setScrollMenuBar();
                }
            }
        }

        setScrollMenuBar() {
            const vm = this;

            const windowWidth = window.innerWidth;
            const windowHeight = window.innerHeight;

            let menuBar = document.querySelector(".menu-bar:not(.hidden)");
            const attrMenuBar = menuBar.getBoundingClientRect();

            const maxHeight = windowHeight - 50;
            const maxWidth = windowWidth - Math.ceil(attrMenuBar.left) - 1;

            if (attrMenuBar.width > maxWidth || attrMenuBar.height > maxHeight) {
                menuBar.style.overflow = 'auto';
                menuBar.style.display = 'inline-flex';
                if (attrMenuBar.width > maxWidth) {
                    menuBar.style.maxWidth = maxWidth - 10 + 'px';
                }
                if (attrMenuBar.height > maxHeight) {
                    menuBar.style.maxHeight = maxHeight - 10 + 'px';
                }

                let menuColumns = document.querySelectorAll(".menu-column");
                menuColumns.forEach(column => {
                    column.style.minWidth = '200px';
                });
            }
        }

        selectMenu(item: MenuTree, bar: MenuBar) {
            if (item.url && item.url !== '-') {
                bar.hover(false);

                localStorage.setItem(nts.uk.request.IS_FROM_MENU, "true");
                if (!item.queryString) {
                    window.location.href = item.url;
                } else {
                    window.location.href = `${item.url}?${item.queryString}`.replace(/\?{2,}/, '?');
                }
            }
        }

        selectCompany(item: any) {
            const vm = this;

            vm
                .$ajax('com', 'sys/portal/webmenu/changeCompany', item.companyId)
                .then((data) => {

                    vm.currentCompanyId(item.companyId);

                    vm.userName(data.personName);

                    if (!nts.uk.util.isNullOrEmpty(data.msgResult)) {

                        nts.uk.ui.dialog
                            .info({ messageId: data.msgResult })
                            .then(() => uk.request.jumpToTopPage());
                    } else {

                        uk.request.jumpToTopPage();
                    }
                })
                .fail((msg: any) => {

                    nts.uk.ui.dialog.alertError(msg.messageId);

                    vm.companies([]);

                    vm
                        .$ajax('com', 'sys/portal/webmenu/companies')
                        .then((data: any) => vm.companies(data));
                })
                
        }

        showPrevOrNextSlider() {
            const vm = this;

            if (vm.countMenuBar() > 0 || vm.countMenuTab() > 0) {
                $('.pre-slider').css("visibility", "");
                $('.pre-slider').css("visibility", "none");
            } else {
                $('.pre-slider').css("visibility", "");
                $('.pre-slider').css("visibility", "hidden");
            }
            const $lastItem = $('.slide-item:visible').last();
            const lastItemPositionLeft = $lastItem.length
                ? $lastItem.offset().left + $lastItem.outerWidth()
                : 0;
            const userInfoLeft = $('.user-info').last() ? $('.user-info').last().position().left : 0;
            if (lastItemPositionLeft > userInfoLeft || vm.visibleTab()) {
                $('.next-slider').css("visibility", "");
                $('.next-slider').css("visibility", "none");
            } else {
                $('.next-slider').css("visibility", "");
                $('.next-slider').css("visibility", "hidden");
            }
        }

        hambergerClick() {
            const vm = this;
            const click: boolean = ko.unwrap<boolean>(vm.menuSet.click());
            vm.setFalseAllClick();
            vm.menuSet.click(!click);
        }

        itemBarHover(item: MenuBar) {
            const vm = this;

            item.hover(true);
//            vm.setFalseAllClick();
        }

        itemBarMouseOut(item: MenuBar) {
            item.hover(false);
        }

        companiesClick() {
            const vm = this;

            const companyNameClick = ko.unwrap<boolean>(vm.companyNameClick());
            vm.setFalseAllClick();
            vm.companyNameClick(!companyNameClick);
        }

        userClick() {
            const vm = this;

            const userNameClick = ko.unwrap<boolean>(vm.userNameClick());
            vm.setFalseAllClick();
            vm.userNameClick(!userNameClick);
        }

        setFalseAllClick() {
            const vm = this;

            vm.userNameClick(false);
            vm.companyNameClick(false);
            vm.menuSet.click(false);
            _.forEach(vm.menuBars(), (bar: MenuBar) => {
                if (bar.click()) bar.click(false);
            });
        }

        handleNextSlider() {
            const vm = this;

            const lastItemRight = $('.slide-item').length
                ? $('.slide-item').last().position().left +
                $('.slide-item').last().outerWidth()
                : 0;

            const userInfoLeftMenu = $('.user-info').length
                ? $('.user-info').last().position().left
                : 0;

            if (lastItemRight > userInfoLeftMenu) {
                vm.countMenuBar(vm.countMenuBar() + 1);
                vm.setDisplayMenu();
            }

            if (vm.visibleTab()) {
                vm.countMenuTab(vm.countMenuTab() + 1)
                vm.setDisplayTab();
            }
            vm.showPrevOrNextSlider();
        }

        handlePrevSlider() {
            const vm = this;
            if (vm.countMenuBar() > 0) {
                vm.countMenuBar(vm.countMenuBar() - 1);
            } else {
                $('.pre-slider').css("visibility", "");
                $('.pre-slider').css("visibility", "hidden");
            }
            const maxOverflow = vm.tabs().length;

            if (vm.countMenuTab() && vm.countMenuTab() > 0 &&  vm.countMenuTab() < maxOverflow) {
                vm.countMenuTab(vm.countMenuTab() - 1);
                vm.setDisplayTab();
            }
            vm.setDisplayMenu();
            vm.showPrevOrNextSlider();
        }

        settingPerson() {
            nts.uk.request.jumpToSettingPersonalPage();
        }

        manual() {
            const { pathToManual } = __viewContext.env;

            // jump to index page of manual
            window.open(pathToManual.replace(/\{PGID\}/, "index"));
        }

        showVersionDialog() {
            const { pathToManual } = __viewContext.env;

            // jump to index page of manual jumpFromDialogOrFrame
            const vm = this;
            nts.uk.ui.windows.sub.modal('com', '/view/ccg/020/b/index.xhtml');

        }

        goToTopPage() {
            uk.request.jumpToTopPage();
        }

        logout() {
            const vm = this;
            const { request, sessionStorage } = nts.uk;

            const COMPANY_KEY = "nts.uk.session.COMPANY";
            const PROGRAM_KEY = "nts.uk.session.PROGRAM";

            const MENU_SET_KEY = "nts.uk.session.MENU_SET";
            const EMPLOYEE_SETTING = 'nts.uk.session.EMPLOYEE_SETTING';

            // TODO: Jump to login screen and request logout to server
            vm.$ajax('com', '/sys/portal/webmenu/logout')
                .then(function () {
                    sessionStorage.removeItem(COMPANY_KEY);
                    sessionStorage.removeItem(PROGRAM_KEY);

                    sessionStorage.removeItem(MENU_SET_KEY);
                    sessionStorage.removeItem(EMPLOYEE_SETTING);

                    // cannot remove by flag: htmlOnly
                    // cookie.remove("nts.uk.sescon", { path: "/" });


                    console.log('ãƒ¢ãƒ¼ãƒ‰ãƒã‚§ãƒƒã‚¯')
                    nts.uk.characteristics
                        .restore("loginMode")
                        .done(function (mode) {
                            var rgc = nts.uk.ui.windows.rgc();
                            switch(mode){
                                case characteristics.LoginMode.ADSSO :
                                    console.log('SSOãƒ¢ãƒ¼ãƒ‰')
                                    nts.uk.request.jump("com", "/view/ccg/007/sso/adsso.xhtml", { 'errAcc': false, 'errMsg': "ãƒ­ã‚°ã‚¢ã‚¦ãƒˆã—ã¾ã—ãŸã€‚" });
                                    // request.login.jumpToUsedSSOLoginPage();
                                    break;
                                case characteristics.LoginMode.AUTO_SAML :
                                    console.log('autoSamlãƒ¢ãƒ¼ãƒ‰');
                                    nts.uk.request.jump("com", "/view/ccg/007/saml/saml.xhtml", { 'errAcc': false, 'errMsg': "ãƒ­ã‚°ã‚¢ã‚¦ãƒˆã—ã¾ã—ãŸã€‚" });
                                    break;
                                default:
                                    console.log('é€šå¸¸ãƒ¢ãƒ¼ãƒ‰')
                                    request.login.jumpToUsedLoginPage();
                                    break;
                            }
                        }).fail(() => request.login.jumpToUsedLoginPage());
                });
        }

        private getAvatar() {
            const vm = this;
            if (!__viewContext.user.isEmployee) {
                vm.setAvatarByName();
                return;
            }
            vm.$ajax('com', 'ctx/bs/person/avatar/get')
                .then((data) => {
                    if (data && data.fileId !== null) {
                        $('<img/>')
                            .attr('id', 'img-avatar')
                            .attr('src', (nts.uk.request as any).liveViewImage(data.fileId))
                            .appendTo($('#notice-msg'));
                        $('#search-bar').attr('style', 'position: relative;');
                    } else {
                        vm.setAvatarByName();
                    }

                    $(window).trigger('wd.resize');
                });
        }

        private setAvatarByName() {
            const vm = this;
            $('<div/>')
            .attr('id', 'avatar_id_ccg020')
            .text(vm.userName().replace(/\s/g, '').substring(0, 2))
            .appendTo($('#notice-msg'));
        }
    }

    interface MenuSet {
        selected: boolean;
        companyId: string;
        defaultMenu: 0 | 1;
        menuBar: MenuBar[];
        webMenuCode: string;
        webMenuName: string;
        index: number;
    }

    interface MenuBar {
        hover: KnockoutObservable<boolean>;
        canHover: KnockoutObservable<boolean>;
        click: KnockoutObservable<boolean>;
        backgroundColor: string;
        code: string;
        displayOrder: number;
        link: null | string;
        menuBarId: string;
        menuBarName: string;
        menuCls: number;
        selectedAttr: number;
        system: number;
        textColor: string;
        titleMenu: MenuTitle[];
        display: KnockoutObservable<string>;
    }

    interface MenuTitle {
        backgroundColor: string;
        displayOrder: number;
        imageFile: string;
        textColor: string;
        titleMenuAtr: number;
        titleMenuCode: string;
        titleMenuId: string;
        titleMenuName: string;
        treeMenu: MenuTree[];
    }

    interface MenuTree {
        afterLoginDisplay: number;
        classification: number;
        code: string;
        defaultName: string;
        displayName: string;
        displayOrder: number;
        menuAttr: number;
        programId: string;
        queryString: string;
        screenId: string;
        system: number;
        url: string;
    }

    interface ManualDto {
        authority: boolean;
        personincharge: boolean;
        editionType: number;
    }

    interface MenuConfig {
        menuType: number;
    }
}