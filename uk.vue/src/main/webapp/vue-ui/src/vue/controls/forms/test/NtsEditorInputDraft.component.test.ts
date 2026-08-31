import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';
import {type DOMWrapper, mount, type VueWrapper} from '@vue/test-utils';
import {nextTick, ref} from 'vue';

import {installNtsUkResourceMock, resetViewContext} from '../../../../test/test-harness';
import {setViewContext} from '../../../../view-context';
import {resolveNumberModelEmit} from '../useControlInputDraft';
import NtsNumberEditor from '../NtsNumberEditor.vue';
import NtsTextEditor from '../NtsTextEditor.vue';

async function flushDom(): Promise<void> {
    await nextTick();
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
    await nextTick();
}

function findInput(wrapper: VueWrapper): DOMWrapper<HTMLInputElement> {
    const input = wrapper.find('input.nts-editor');
    assert.equal(input.exists(), true, 'input.nts-editor ぁEDOM に存在すること');
    return input as DOMWrapper<HTMLInputElement>;
}

function queryInput(wrapper: VueWrapper): HTMLInputElement {
    return findInput(wrapper).element;
}

/** 1 斁E��ずつ DOM input を発火  EsetValue 一括置換より実�E力に近い */
async function typeChars(wrapper: VueWrapper, chars: string): Promise<void> {
    const input = findInput(wrapper);
    await input.trigger('focus');
    await nextTick();

    let acc = input.element.value;
    for (const ch of chars) {
        acc += ch;
        input.element.value = acc;
        await input.trigger('input');
        await nextTick();
    }
}

/** 全置換（�Eースト相当！E*/
async function replaceInputValue(wrapper: VueWrapper, value: string): Promise<void> {
    const input = findInput(wrapper);
    await input.trigger('focus');
    await nextTick();

    input.element.value = value;
    await input.trigger('input');
    await nextTick();
}

async function blurInput(wrapper: VueWrapper): Promise<void> {
    await findInput(wrapper).trigger('blur');
    await flushDom();
}

function mountNumberEditor(options: {
    model: ReturnType<typeof ref<number | null>>;
    name?: string;
    constraint?: string;
}) {
    const {model, name = '年度', constraint} = options;
    return mount(NtsNumberEditor, {
        attachTo: document.body,
        props: {
            modelValue: model.value,
            name,
            constraint,
            'onUpdate:modelValue': (v: number | null) => {
                model.value = v;
            },
        },
    });
}

function mountTextEditor(options: {
    model: ReturnType<typeof ref<string>>;
    name?: string;
    constraint?: string;
}) {
    const {model, name, constraint} = options;
    return mount(NtsTextEditor, {
        attachTo: document.body,
        props: {
            modelValue: model.value,
            name,
            constraint,
            'onUpdate:modelValue': (v: string) => {
                model.value = v;
            },
        },
    });
}

describe('resolveNumberModelEmit', () => {
    it('空斁E��E Enull', () => {
        assert.equal(resolveNumberModelEmit(''), null);
    });

    it('数孁E Eそ�Eまま emit', () => {
        assert.equal(resolveNumberModelEmit('12'), 12);
    });

    it('非数孁E Eskip�E�Eull に戻さなぁE��E, () => {
    assert.equal(resolveNumberModelEmit('f'), 'skip');
    assert.equal(resolveNumberModelEmit('ffffff'), 'skip');
});

it('入力途中  Eskip', () => {
    assert.equal(resolveNumberModelEmit('-'), 'skip');
    assert.equal(resolveNumberModelEmit('1.'), 'skip');
});
})


describe('NtsNumberEditor  EDOM shell', () => {
    beforeEach(() => {
        installNtsUkResourceMock();
        resetViewContext();
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('nts-editor / ntsControl / data-name', async () => {
        const model = ref<number | null>(null);
        const wrapper = mountNumberEditor({model, name: 'Tuổi nghềEhưu'});
        await nextTick();

        assert.equal(wrapper.find('.nts-editor-wrapped.ntsControl').exists(), true);
        assert.equal(wrapper.find('input.nts-editor.nts-input').exists(), true);
        assert.equal(queryInput(wrapper).dataset.name, 'Tuổi nghềEhưu');

        wrapper.unmount();
    });

    it('初期 model=null  Einput DOM は空', async () => {
        const model = ref<number | null>(null);
        const wrapper = mountNumberEditor({model});
        await nextTick();

        assert.equal(queryInput(wrapper).value, '');

        wrapper.unmount();
    });

    it('外部 model 更新  E非フォーカス晁EDOM に反映', async () => {
        const model = ref<number | null>(2024);
        const wrapper = mount(NtsNumberEditor, {
            attachTo: document.body,
            props: {modelValue: model.value, name: '年度'},
        });
        await nextTick();

        assert.equal(queryInput(wrapper).value, '2024');

        model.value = 1999;
        await wrapper.setProps({modelValue: 1999});
        await nextTick();

        assert.equal(queryInput(wrapper).value, '1999');

        wrapper.unmount();
    });
});

describe('NtsNumberEditor  EDOM 入劁E, () => {
beforeEach(() => {
    installNtsUkResourceMock();
    resetViewContext();
});

afterEach(() => {
    document.body.innerHTML = '';
});

it('1 斁E��目が非数孁E EDOM 表示を維持E��Eodel は null�E�E, async () => {
const model = ref<number | null>(null);
const wrapper = mountNumberEditor({model, name: '年度'});
await nextTick();

const input = queryInput(wrapper);
await typeChars(wrapper, 'f');

assert.equal(input.value, 'f');
assert.equal(model.value, null);

wrapper.unmount();
})


it('1 斁E��ずつ ffffff  E途中で消えなぁE, async () => {
const model = ref<number | null>(null);
const wrapper = mountNumberEditor({model, name: '年度'});
await nextTick();

const input = queryInput(wrapper);
await typeChars(wrapper, 'ffffff');

assert.equal(input.value, 'ffffff');
assert.equal(model.value, null);

wrapper.unmount();
})


it('1 斁E��ずつ数孁E E吁E��階で model 更新', async () => {
    const model = ref<number | null>(null);
    const wrapper = mountNumberEditor({model, name: '年度'});
    await nextTick();

    const input = queryInput(wrapper);
    await typeChars(wrapper, '2');
    assert.equal(input.value, '2');
    assert.equal(model.value, 2);

    await typeChars(wrapper, '0');
    assert.equal(input.value, '20');
    assert.equal(model.value, 20);

    await typeChars(wrapper, '24');
    assert.equal(input.value, '2024');
    assert.equal(model.value, 2024);

    wrapper.unmount();
});

it('小数入力途中 1.  EDOM 維持E+ model めEnull に戻さなぁE, async () => {
const model = ref<number | null>(null);
const wrapper = mountNumberEditor({model, name: '勤務率', constraint: 'WorkRate'});
await nextTick();

const input = queryInput(wrapper);
await typeChars(wrapper, '1');
assert.equal(input.value, '1');
assert.equal(model.value, 1);

await typeChars(wrapper, '.');
assert.equal(input.value, '1.');
assert.equal(model.value, 1);

wrapper.unmount();
})


it('非数孁Eblur  EDOM チE��スト維持E, async () => {
const model = ref<number | null>(null);
const wrapper = mountNumberEditor({model, name: '年度'});
await nextTick();

const input = queryInput(wrapper);
await replaceInputValue(wrapper, 'ffffff');
await blurInput(wrapper);

assert.equal(input.value, 'ffffff');
assert.equal(model.value, null);
assert.equal(wrapper.find('.nts-editor-wrapped.error').exists(), true);

wrapper.unmount();
})


it('数孁Eblur  E検証 OK で error クラスなぁE, async () => {
const model = ref<number | null>(null);
const wrapper = mountNumberEditor({model, name: '年度'});
await nextTick();

const input = queryInput(wrapper);
await replaceInputValue(wrapper, '2024');
await blurInput(wrapper);

assert.equal(input.value, '2024');
assert.equal(model.value, 2024);
assert.equal(wrapper.find('.nts-editor-wrapped.error').exists(), false);

wrapper.unmount();
})

})


describe('NtsTextEditor  EDOM shell', () => {
    beforeEach(() => {
        installNtsUkResourceMock();
        resetViewContext();
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('nts-editor-wrapped / ntsControl / data-name', async () => {
        const model = ref('');
        const wrapper = mountTextEditor({model, name: 'FFR001_1'});
        await nextTick();

        assert.equal(wrapper.find('.nts-editor-wrapped.ntsControl').exists(), true);
        assert.equal(wrapper.find('input.nts-editor.nts-input').exists(), true);
        assert.equal(queryInput(wrapper).dataset.name, 'FFR001_1');

        wrapper.unmount();
    });

    it('外部 model 更新  E非フォーカス晁EDOM に反映', async () => {
        const model = ref('alpha');
        const wrapper = mount(NtsTextEditor, {
            attachTo: document.body,
            props: {modelValue: model.value, name: 'name'},
        });
        await nextTick();

        assert.equal(queryInput(wrapper).value, 'alpha');

        model.value = 'beta';
        await wrapper.setProps({modelValue: 'beta'});
        await nextTick();

        assert.equal(queryInput(wrapper).value, 'beta');

        wrapper.unmount();
    });
});

describe('NtsTextEditor  EDOM 入劁E, () => {
beforeEach(() => {
    installNtsUkResourceMock();
    resetViewContext();
});

afterEach(() => {
    document.body.innerHTML = '';
});

it('1 斁E��ずつ  E途中で消えなぁE, async () => {
const model = ref('');
const wrapper = mountTextEditor({model, name: 'FFR001_1'});
await nextTick();

const input = queryInput(wrapper);
await typeChars(wrapper, 'abc');

assert.equal(input.value, 'abc');
assert.equal(model.value, 'abc');

wrapper.unmount();
})


it('1 斁E��目  Emodel と DOM 一致', async () => {
    const model = ref('');
    const wrapper = mountTextEditor({model});
    await nextTick();

    const input = queryInput(wrapper);
    await typeChars(wrapper, 'a');

    assert.equal(input.value, 'a');
    assert.equal(model.value, 'a');

    wrapper.unmount();
});

it('部門コーチE E英数字�E劁EDOM 維持E, async () => {
setViewContext({
    rootPath: '/',
    primitiveValueConstraints: {
        DepartmentCode: {
            maxLength: 10,
            charType: 'AlphaNumeric',
            required: false,
        },
    },
});

const model = ref('');
const wrapper = mountTextEditor({
    model,
    name: '部門コーチE,
    constraint: 'DepartmentCode',
});
await nextTick();

const input = queryInput(wrapper);
await typeChars(wrapper, 'D001');

assert.equal(input.value, 'D001');
assert.equal(model.value, 'D001');

wrapper.unmount();
})


it('フォーカス中  E親 model 差し替えでめEDOM draft 維持E, async () => {
const model = ref('');
const wrapper = mount(NtsTextEditor, {
    attachTo: document.body,
    props: {
        modelValue: model.value,
        'onUpdate:modelValue': (v: string) => {
            model.value = v;
        },
    },
});
await nextTick();

const input = queryInput(wrapper);
await typeChars(wrapper, 'xy');
assert.equal(input.value, 'xy');

model.value = 'external';
await wrapper.setProps({modelValue: 'external'});
await nextTick();

assert.equal(input.value, 'xy');

await blurInput(wrapper);

wrapper.unmount();
})

})


describe('FFR001 相彁E E褁E�� editor DOM', () => {
    beforeEach(() => {
        installNtsUkResourceMock();
        setViewContext({
            rootPath: '/',
            primitiveValueConstraints: {
                Year: {maxLength: 4, charType: 'Numeric', required: false},
                DepartmentCode: {maxLength: 10, charType: 'AlphaNumeric', required: false},
                RetirementAge: {maxLength: 3, charType: 'Numeric', required: false},
            },
        });
    });

    afterEach(() => {
        document.body.innerHTML = '';
        resetViewContext();
    });

    it('name / 年度 / 部門コーチE E初回入力で DOM が消えなぁE, async () => {
    const name = ref('');
    const year = ref<number | null>(null);
    const dept = ref('');

    const nameWrap = mountTextEditor({model: name, name: 'FFR001_1'});
    const yearWrap = mountNumberEditor({model: year, name: '年度', constraint: 'Year'});
    const deptWrap = mountTextEditor({
        model: dept,
        name: '部門コーチE,
        constraint: 'DepartmentCode',
    });
    await nextTick();

    await typeChars(nameWrap, '試');
    await typeChars(yearWrap, 'f');
    await typeChars(deptWrap, 'A');

    assert.equal(queryInput(nameWrap).value, '試');
    assert.equal(queryInput(yearWrap).value, 'f');
    assert.equal(queryInput(deptWrap).value, 'A');
    assert.equal(name.value, '試');
    assert.equal(year.value, null);
    assert.equal(dept.value, 'A');

    nameWrap.unmount();
    yearWrap.unmount();
    deptWrap.unmount();
});
})

