/**
 * CBM 006 — A: Staff & Trip (Wave 8 heavy catalog sections)
 */
import {Bean, defineScreenRegistration} from '@common/screen';
import {CbmDomainDesk} from '../../cbm-domain-desk';

const REG = defineScreenRegistration({
    path: 'cbm/006/a',
    layout: {screenTitle: 'CBM — Nhân sự & Công tác'},
});

@Bean(REG)
export class Cbm006A extends CbmDomainDesk {
    readonly screenPath = 'cbm/006/a';
}
