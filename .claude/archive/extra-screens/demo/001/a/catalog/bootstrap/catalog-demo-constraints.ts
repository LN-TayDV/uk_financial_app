/**
 * Catalog bootstrap — rule demo không có domain PrimitiveValue.
 * Không dùng trong *.vm.ts; màn thật phải khai báo class Java + defineConstraints(FQCN).
 */
import {writeConstraints} from 'nts.uk.vue.web';

export function registerCatalogDemoConstraints(): void {
    writeConstraints([
        {itemCode: 'BusinessCode', simpleName: 'BusinessCode', maxLength: 12, charType: 'AlphaNumeric'},
        {itemCode: 'SampleKana', simpleName: 'SampleKana', maxLength: 20, charType: 'Kana'},
        {itemCode: 'SelectionCode', simpleName: 'SelectionCode', maxLength: 4, charType: 'AlphaNumeric'},
        {itemCode: 'EmployeeCode', simpleName: 'EmployeeCode', maxLength: 12, charType: 'EmployeeCode'},
        {itemCode: 'WorkplaceCode', simpleName: 'WorkplaceCode', maxLength: 12, charType: 'WorkplaceCode'},
        {
            itemCode: 'PostCode',
            simpleName: 'PostCode',
            maxLength: 7,
            charType: 'Numeric',
            stringExpression: /^\d{3}-?\d{4}$/
        },
        {itemCode: 'TaskCode', simpleName: 'TaskCode', maxLength: 5, charType: 'AlphaNumeric'},
        {itemCode: 'DemoAnyName', simpleName: 'DemoAnyName', maxLength: 10, charType: 'Any', checkInputAny: true},
        {itemCode: 'DemoQty', simpleName: 'DemoQty', valueType: 'Integer', min: 0, max: 9999, messageId: 'Msg_99999'},
        {
            itemCode: 'DemoDecimal',
            simpleName: 'DemoDecimal',
            valueType: 'Decimal',
            min: 0,
            max: 99999,
            mantissaMaxLength: 2
        },
        {itemCode: 'DemoHalfInt', simpleName: 'DemoHalfInt', valueType: 'HalfInt', min: 0, max: 100},
        {
            itemCode: 'DemoCurrency',
            simpleName: 'DemoCurrency',
            valueType: 'Currency',
            min: 0,
            max: 999999999,
            mantissaMaxLength: 0
        },
    ]);
}
