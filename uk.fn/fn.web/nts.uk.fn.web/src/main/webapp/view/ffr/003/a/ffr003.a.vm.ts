/**
 * FFR 003 — 画面 A
 */
import {Bean, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

@Bean({
    screenId: 'FFR003_A',
    path: 'ffr/003/a',
    layout: {screenTitle: 'FFR 003 — A'},
})
export class Ffr003A extends ScreenModel {
    readonly ready = ref(false);

    readonly isReady = computed(() => this.ready.value);

    init(): void {
        // 制約・サービス登録
    }

    mount(): void {
        this.ready.value = true;
        // API 取得・グリッド初期化
    }

    destroy(): void {
        this.ready.value = false;
        // 後始末
    }
}
