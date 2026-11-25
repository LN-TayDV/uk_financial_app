/**
 * AUTH 001 — A: Xác thực & Đăng nhập (Login)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('AUTH001_A')`).
 *
 * Business pattern **SDL-G / T3 — Login form** (SPEC §4.1):
 * Dedicated page với form đăng nhập (tên tài khoản, mật khẩu, ghi nhớ) + nút Đăng nhập.
 * Sau thành công → chuyển HOM-001; lỗi → banner dưới nút.
 *
 * Backend: mock — SPEC §7 cần POST /api/auth/login; chưa có endpoint. Fixture từ SPEC §4.3.
 *
 * Business rule (SPEC §9):
 *   - Nút Đăng nhập bị vô hiệu hóa khi form chưa hợp lệ
 *   - Lỗi xác thực → banner lỗi
 *   - Không có $router — dùng composable điều hướng
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export interface AuthRequest {
    username: string;
    password: string;
    rememberMe?: boolean;
}

export interface AuthUser {
    id: string;
    username: string;
    role: string;
}

export interface AuthResult {
    token: string;
    user: AuthUser;
    expiresAt: string;
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'AUTH001_1': 'Đăng nhập',
    'AUTH001_2': 'Tên tài khoản',
    'AUTH001_3': 'Mật khẩu',
    'AUTH001_4': 'Ghi nhớ đăng nhập',
    'AUTH001_5': 'Đăng nhập',
    'AUTH001_6': 'Quên mật khẩu?',
    'AUTH001_7': 'Tạo tài khoản mới',
    'AUTH001_8': 'Tên tài khoản hoặc mật khẩu không đúng.',
    'AUTH001_9': 'Đang xử lý...',
    'AUTH001_10': 'Hệ thống Quản lý Tài chính',
    'AUTH001_11': 'Nhập tên tài khoản',
    'AUTH001_12': 'Nhập mật khẩu',
    'AUTH001_13': 'Đăng nhập thành công',
    'AUTH001_14': 'Đang chuyển hướng...',
    'AUTH001_15': 'Lỗi kết nối, vui lòng thử lại',
} as const;

export const I18N_EN: Record<string, string> = {
    'AUTH001_1': 'Login',
    'AUTH001_2': 'Username',
    'AUTH001_3': 'Password',
    'AUTH001_4': 'Remember me',
    'AUTH001_5': 'Login',
    'AUTH001_6': 'Forgot password?',
    'AUTH001_7': 'Create new account',
    'AUTH001_8': 'Invalid username or password.',
    'AUTH001_9': 'Processing...',
    'AUTH001_10': 'Financial Management System',
    'AUTH001_11': 'Enter your username',
    'AUTH001_12': 'Enter your password',
    'AUTH001_13': 'Login successful',
    'AUTH001_14': 'Redirecting...',
    'AUTH001_15': 'Connection error, please try again',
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

// ============ Mock Data Store (fixture from SPEC §4.3) ============

const VALID_USERS: Array<{username: string; password: string; user: AuthUser}> = [
    {username: 'admin', password: 'admin123', user: {id: 'u-001', username: 'admin', role: 'CFO'}},
    {username: 'ktt', password: 'ktt123', user: {id: 'u-002', username: 'ktt', role: 'KTT'}},
    {username: 'investor', password: 'inv123', user: {id: 'u-003', username: 'investor', role: 'Investor'}},
];

function login(request: AuthRequest): Promise<AuthResult> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const found = VALID_USERS.find(
                (u) => u.username === request.username && u.password === request.password,
            );
            if (found) {
                resolve({
                    token: 'mock-jwt-' + Date.now(),
                    user: found.user,
                    expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(),
                });
            } else {
                reject(new Error(t('AUTH001_8')));
            }
        }, 800);
    });
}

// ============ Screen Registration ============

const AUTH001_A_REG = defineScreenRegistration({
    path: 'auth/001/a',
    layout: {screenTitle: 'AUTH 001 — Đăng nhập'},
});

// ============ ViewModel ============

@Bean(AUTH001_A_REG)
export class Auth001A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly username = ref<string>('');
    readonly password = ref<string>('');
    readonly rememberMe = ref<boolean>(false);
    readonly errorMessage = ref<string>('');
    readonly isLoading = ref<boolean>(false);

    // ---- computed ----
    readonly isFormValid = computed(
        () => this.username.value.trim().length > 0 && this.password.value.trim().length > 0,
    );

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        // No auto-load — user must click Đăng nhập
    }

    destroy(): void {}

    // ---- data ----
    async handleLogin(): Promise<void> {
        if (!this.isFormValid.value) {
            this.showToast('Vui lòng nhập đầy đủ tên tài khoản và mật khẩu.', true);
            return;
        }

        this.screenState.value = 'LOADING';
        this.isLoading.value = true;
        this.errorMessage.value = '';

        try {
            const result: AuthResult = await login({
                username: this.username.value,
                password: this.password.value,
                rememberMe: this.rememberMe.value,
            });
            this.screenState.value = 'LOADED';
            this.showToast(t('AUTH001_13'), false);
            // Navigation to HOM-001 would be handled by parent/composables
            // @common navigation composable would redirect here
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.isLoading.value = false;
            this.errorMessage.value = err?.message ?? t('AUTH001_15');
        }
    }

    async retry(): Promise<void> {
        await this.handleLogin();
    }

    clearError(): void {
        this.errorMessage.value = '';
        this.screenState.value = 'INITIAL';
    }

    setRememberMe(value: boolean): void {
        this.rememberMe.value = value;
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
