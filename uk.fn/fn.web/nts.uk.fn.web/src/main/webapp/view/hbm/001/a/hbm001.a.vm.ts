/**
 * HBM 001 — 画面 A（勤怠デモ）
 */
import {Bean, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

@Bean({
    screenId: 'HBM001_A',
    path: 'hbm/001/a',
    layout: {screenTitle: 'HBM 001 — A'},
})
export class Hbm001A extends ScreenModel {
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
