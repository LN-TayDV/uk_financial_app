/**
 * CBM 002 — A: Demand & Revenue (catalog desk)
 */
import {Bean, defineScreenRegistration} from '@common/screen';
import {CbmDomainDesk} from '../../cbm-domain-desk';

const REG = defineScreenRegistration({
    path: 'cbm/002/a',
    layout: {screenTitle: 'CBM — Nhu cầu & Doanh thu'},
});

@Bean(REG)
export class Cbm002A extends CbmDomainDesk {

    readonly screenPath = 'cbm/002/a';
}
