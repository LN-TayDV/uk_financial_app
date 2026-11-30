import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';
import {ajax} from '../../../../../../uk.vue/src/main/webapp/vue-ui/src/request/ajax';

export class UID001AScreenModel extends ScreenModel {
  loading = ref(false);
  data = ref<any>(null);
  async load() {
    this.loading.value = true;
    try {
      const res = await ajax.get('/api/uid/001/a');
      this.data.value = res.data;
    } finally {
      this.loading.value = false;
    }
  }
}

@Bean('UID001A')
export const uid001aBean = new UID001AScreenModel();

defineScreenRegistration({ path: 'uid/001/a', screenId: 'UID001A' });
