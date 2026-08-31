/**
 * CBM 003 — A: Cost structure (catalog desk)
 */
import {Bean, defineScreenRegistration} from '@common/screen';
import {CbmDomainDesk} from '../../cbm-domain-desk';

const REG = defineScreenRegistration({
    path: 'cbm/003/a',
    layout: {screenTitle: 'CBM — Chi phí hoạt động'},
});

@Bean(REG)
export class Cbm003A extends CbmDomainDesk {
    readonly screenPath = 'cbm/003/a';
}
