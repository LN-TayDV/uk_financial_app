import { mountBean } from '@common/screen';
import { Func001A } from './func001.a.vm.ts';
import Index from './index.vue';

void mountBean(Func001A, Index).catch((err) => {
    console.error('[Bean] mount failed (func/001/a)', err);
});
