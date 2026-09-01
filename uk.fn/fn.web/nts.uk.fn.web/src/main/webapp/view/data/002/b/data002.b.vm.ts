/**
 * DATA002_B — Pattern G import dialog (AT twin: kdl/055)
 */
import {Bean, ScreenModal} from '@common/screen';
import {ref} from 'vue';

export type Data002BParams = {
    accept?: string;
};

export type Data002BResult = {
    imported: boolean;
    filename: string;
};

@Bean({
    screenId: 'DATA002_B',
    path: 'data/002/b',
    layout: {screenTitle: 'Import BCTC (JSON/Excel)'},
    registerOnly: true,
})
export class Data002B extends ScreenModal<Data002BParams, Data002BResult> {
    readonly filename = ref('');
    readonly accept = ref('.json,.xlsx,.xls');

    mount(): void {
        const p = this.getParam('accept');
        if (p) this.accept.value = p;
    }

    destroy(): void {
    }

    onUploadFinished(): void {
        /* filename bound via v-model */
    }

    proceedImport(): void {
        this.closeWith({imported: true, filename: this.filename.value});
    }

    cancelDialog(): void {
        this.cancelModal();
    }
}
