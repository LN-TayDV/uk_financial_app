/**
 * DATA006_B — Pattern G bulk file picker
 */
import {Bean, ScreenModal} from '@common/screen';
import {ref} from 'vue';

export type Data006BResult = { imported: boolean; filename: string };

@Bean({
    screenId: 'DATA006_B',
    path: 'data/006/b',
    layout: {screenTitle: 'Chọn tệp nạp đa kỳ'},
    registerOnly: true,
})
export class Data006B extends ScreenModal<Record<string, never>, Data006BResult> {
    readonly filename = ref('');

    mount(): void {
    }

    destroy(): void {
    }

    proceedImport(): void {
        this.closeWith({imported: true, filename: this.filename.value});
    }

    cancelDialog(): void {
        this.cancelModal();
    }
}
