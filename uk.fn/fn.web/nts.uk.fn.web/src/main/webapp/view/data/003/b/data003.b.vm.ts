/**
 * DATA003_B — Pattern G import dialog (bank/cash)
 */
import {Bean, ScreenModal} from '@common/screen';
import {ref} from 'vue';

export type Data003BResult = { imported: boolean; filename: string };

@Bean({
    screenId: 'DATA003_B',
    path: 'data/003/b',
    layout: {screenTitle: 'Import CSV/JSON tiền mặt & NH'},
    registerOnly: true,
})
export class Data003B extends ScreenModal<Record<string, never>, Data003BResult> {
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
