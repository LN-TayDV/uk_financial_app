/**
 * Imperative thin wrappers â€” SoT dialog via getDialogService (title|message|actions host).
 * Prefer <app-shell-dialog> for custom body + footer slots.
 */
import {getDialogService} from '../../../vue-ui/src/vue/dialog/dialog-service';

export async function shellInfo(message: string, messageId?: string): Promise<void> {
    await getDialogService().info({message, messageId});
}

export async function shellError(message: string, messageId?: string): Promise<void> {
    await getDialogService().error({message, messageId});
}

export async function shellConfirm(message: string, messageId?: string): Promise<boolean> {
    return getDialogService().confirm({message, messageId});
}
