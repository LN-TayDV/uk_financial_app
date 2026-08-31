/**
 * Demo catalog — domain constraint map (SimpleName → FQCN).
 * Rule catalog-only không có primitive Java → catalog-demo-constraints.ts (writeConstraints nội bộ).
 */
import {defineConstraints} from '@common/screen';

export const DEMO_CATALOG_DOMAIN_CONSTRAINTS = defineConstraints({
    Year: 'nts.arc.time.calendar.Year',
    YearMonth: 'nts.arc.time.YearMonth',
    DepartmentCode: 'application.domain.primitive.DepartmentCode',
    RetirementAge: 'application.domain.primitive.RetirementAge',
    BonusAmount: 'application.domain.primitive.BonusAmount',
    WorkRate: 'application.domain.primitive.WorkRate',
});
