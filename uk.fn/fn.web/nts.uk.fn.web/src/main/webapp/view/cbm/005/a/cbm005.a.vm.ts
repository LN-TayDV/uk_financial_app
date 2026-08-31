/**
 * CBM 005 — A: Valuation & Ratios (catalog desk)
 */
import {Bean, defineScreenRegistration} from '@common/screen';
import {CbmDomainDesk} from '../../cbm-domain-desk';

const REG = defineScreenRegistration({
    path: 'cbm/005/a',
    layout: {screenTitle: 'CBM — Định giá & Tỷ số'},
});

@Bean(REG)
export class Cbm005A extends CbmDomainDesk {
    readonly screenPath = 'cbm/005/a';
}
