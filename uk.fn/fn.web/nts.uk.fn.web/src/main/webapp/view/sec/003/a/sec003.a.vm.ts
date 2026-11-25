/**
 * SEC 003 — A: Danh sách theo dõi (Watchlist)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('SEC003_A')`).
 *
 * Business pattern **SDL-A / T1 — Master List** (SPEC §4.1):
 * Z-SUB add-to-watchlist bar, Z-WORK watchlist table + remove actions.
 *
 * Backend: mock — SPEC §7 cần `GET /api/watchlist`, `POST /api/watchlist`, `DELETE /api/watchlist/:id`;
 * chưa có endpoint (GAP-SEC003-01).
 *
 * Business rule (SPEC §5.2):
 *   - BR-SEC-003-01 — Mã CK unique trong watchlist
 *   - BR-SEC-003-02 — Tối đa 50 mã CK per watchlist
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';

// ============ Types (SPEC §7) ============

export interface WatchlistItemDTO {
    watchlistId: string;
    securityId: string;
    maCK: string;
    tenCK: string;
    sanGD: string;
    giaHienTai: number;
    thayDoi: number;
    thayDoiPct: number;
    addedAt: string;
}

export interface AddToWatchlistDTO {
    maCK: string;
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'ERROR';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'SEC003_1': 'Danh sách theo dõi',
    'SEC003_2': 'Theo dõi chứng khoán quan tâm',
    'SEC003_3': 'Mã CK',
    'SEC003_4': 'Thêm vào theo dõi',
    'SEC003_5': 'Danh sách theo dõi',
    'SEC003_6': 'Mã CK',
    'SEC003_7': 'Tên CK',
    'SEC003_8': 'Sàn GD',
    'SEC003_9': 'Giá',
    'SEC003_10': 'Thay đổi',
    'SEC003_11': 'Thay đổi (%)',
    'SEC003_12': 'Thêm',
    'SEC003_13': 'Xóa',
    'SEC003_14': 'Cập nhật',
    'SEC003_15': 'Không có mã CK',
    'SEC003_16': 'Thêm mã CK đầu tiên',
    'SEC003_17': 'Đang tải...',
    'SEC003_18': 'Không có dữ liệu',
    'SEC003_19': 'Đã xảy ra lỗi',
    'SEC003_20': 'Thử lại',
    'SEC003_21': 'VND',
    'SEC003_22': 'Đã thêm',
    'SEC003_23': 'Đã xóa',
    'SEC003_24': 'Mã CK đã tồn tại',
    'SEC003_25': 'Tối đa 50 mã',
} as const;

export const I18N_EN: Record<string, string> = {
    'SEC003_1': 'Watchlist',
    'SEC003_2': 'Watch Securities You Care About',
    'SEC003_3': 'Symbol',
    'SEC003_4': 'Add to Watchlist',
    'SEC003_5': 'Watchlist',
    'SEC003_6': 'Symbol',
    'SEC003_7': 'Security Name',
    'SEC003_8': 'Exchange',
    'SEC003_9': 'Price',
    'SEC003_10': 'Change',
    'SEC003_11': 'Change (%)',
    'SEC003_12': 'Add',
    'SEC003_13': 'Remove',
    'SEC003_14': 'Updated',
    'SEC003_15': 'No Securities',
    'SEC003_16': 'Add First Security',
    'SEC003_17': 'Loading...',
    'SEC003_18': 'No Data',
    'SEC003_19': 'Error Occurred',
    'SEC003_20': 'Retry',
    'SEC003_21': 'VND',
    'SEC003_22': 'Added',
    'SEC003_23': 'Removed',
    'SEC003_24': 'Symbol Already Exists',
    'SEC003_25': 'Max 50 Symbols',
} as const;

export type I18nKey = keyof typeof I18N_VI;

let currentLang = 'vi';

export function setLang(lang: 'vi' | 'en'): void {
    currentLang = lang;
}

export function t(key: I18nKey): string {
    return (currentLang === 'en' ? I18N_EN : I18N_VI)[key] ?? key;
}

export function formatTemplate(str: string, vars: Record<string, string | number>): string {
    let out = str;
    Object.keys(vars).forEach((k) => {
        out = out.split(`{${k}}`).join(String(vars[k]));
    });
    return out;
}

// ============ Mock Data Store ============

let watchlist: WatchlistItemDTO[] = [];

function generateId(): string {
    return 'wl-' + Date.now().toString(36);
}

// ============ Domain Operations ============

function getWatchlist(): Promise<WatchlistItemDTO[]> {
    return Promise.resolve([...watchlist]);
}

function addToWatchlist(item: AddToWatchlistDTO): Promise<WatchlistItemDTO> {
    if (watchlist.some((w) => w.maCK === item.maCK)) {
        throw new Error('DUPLICATE');
    }
    if (watchlist.length >= 50) {
        throw new Error('MAX_REACHED');
    }
    const entry: WatchlistItemDTO = {
        watchlistId: generateId(),
        securityId: 'sec-' + item.maCK.toLowerCase(),
        maCK: item.maCK,
        tenCK: 'Cty ' + item.maCK,
        sanGD: 'HOSE',
        giaHienTai: 50_000,
        thayDoi: 500,
        thayDoiPct: 1.0,
        addedAt: new Date().toISOString(),
    };
    watchlist.push(entry);
    return Promise.resolve(entry);
}

function removeFromWatchlist(watchlistId: string): Promise<void> {
    watchlist = watchlist.filter((w) => w.watchlistId !== watchlistId);
    return Promise.resolve();
}

// ============ Screen Registration ============

const SEC003_A_REG = defineScreenRegistration({
    path: 'sec/003/a',
    layout: {screenTitle: 'SEC 003 — Danh sách theo dõi'},
});

// ============ ViewModel ============

@Bean(SEC003_A_REG)
export class Sec003A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string>('');

    // Watchlist
    readonly watchlist = ref<WatchlistItemDTO[]>([]);

    // Add form
    readonly newMaCK = ref<string>('');

    // Computed
    readonly watchlistCount = computed(() => this.watchlist.value.length);

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.load();
    }

    destroy(): void {}

    // ---- data ----
    async load(): Promise<void> {
        this.screenState.value = 'LOADING';
        this.errorMessage.value = '';

        try {
            this.watchlist.value = await getWatchlist();
            this.screenState.value = this.watchlist.value.length === 0 ? 'EMPTY' : 'LOADED';
        } catch {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = t('SEC003_19');
        }
    }

    async onNewMaCKChange(v: string): Promise<void> {
        this.newMaCK.value = v.toUpperCase().trim();
    }

    async addToWatchlist(): Promise<void> {
        const maCK = this.newMaCK.value.trim();
        if (!maCK) {
            this.showToast(t('SEC003_15'), true);
            return;
        }

        try {
            await addToWatchlist({maCK});
            this.watchlist.value = await getWatchlist();
            this.newMaCK.value = '';
            this.screenState.value = 'LOADED';
            this.showToast(t('SEC003_22'), false);
        } catch (e: any) {
            if (e.message === 'DUPLICATE') {
                this.showToast(t('SEC003_24'), true);
            } else if (e.message === 'MAX_REACHED') {
                this.showToast(t('SEC003_25'), true);
            } else {
                this.showToast(t('SEC003_19'), true);
            }
        }
    }

    async removeFromWatchlist(watchlistId: string): Promise<void> {
        await removeFromWatchlist(watchlistId);
        this.watchlist.value = await getWatchlist();
        this.showToast(t('SEC003_23'), false);
    }

    async retry(): Promise<void> {
        await this.load();
    }

    formatCurrency(value: number): string {
        return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', maximumFractionDigits: 0}).format(value);
    }

    formatPct(value: number): string {
        return new Intl.NumberFormat('vi-VN', {style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'always'}).format(value / 100);
    }

    getChangeClass(value: number): string {
        return value >= 0 ? 'text-success' : 'text-danger';
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
