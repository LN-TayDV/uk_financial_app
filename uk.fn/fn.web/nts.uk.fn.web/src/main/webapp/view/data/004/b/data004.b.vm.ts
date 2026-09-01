/**
 * DATA004_B — Pattern G import dialog (AR/AP)
 */
import {Bean, ScreenModal} from '@common/screen';
import {ref} from 'vue';

export type Data004BResult = { imported: boolean; filename: string };

@Bean({
    screenId: 'DATA004_B',
    path: 'data/004/b',
    layout: {screenTitle: 'Import AR/AP'},
    registerOnly: true,
})
export class Data004B extends ScreenModal<Record<string, never>, Data004BResult> {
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
