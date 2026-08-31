/**
 * CBM 004 — A: Capital & Working capital (catalog desk)
 */
import {Bean, defineScreenRegistration} from '@common/screen';
import {CbmDomainDesk} from '../../cbm-domain-desk';

const REG = defineScreenRegistration({
    path: 'cbm/004/a',
    layout: {screenTitle: 'CBM — Vốn & Vốn lưu động'},
});

@Bean(REG)
export class Cbm004A extends CbmDomainDesk {
    readonly screenPath = 'cbm/004/a';
}
