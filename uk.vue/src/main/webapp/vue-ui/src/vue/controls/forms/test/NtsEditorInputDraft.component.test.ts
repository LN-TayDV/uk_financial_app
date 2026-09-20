import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';
import {type DOMWrapper, mount, type VueWrapper} from '@vue/test-utils';
import {nextTick, ref, type Ref} from 'vue';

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
    assert.equal(input.exists(), true, 'input.nts-editor must exist in the DOM');
    return input as DOMWrapper<HTMLInputElement>;
}

function queryInput(wrapper: VueWrapper): HTMLInputElement {
    return findInput(wrapper).element;
}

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
    model: Ref<number | null>;
    name?: string;
    constraint?: string;
}): VueWrapper {
    const {model, name = 'å¹´åº¦', constraint} = options;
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
    model: Ref<string>;
    name?: string;
    constraint?: string;
}): VueWrapper {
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
    it('returns null for an empty value', () => {
        assert.equal(resolveNumberModelEmit(''), null);
    });

    it('returns a numeric value unchanged', () => {
        assert.equal(resolveNumberModelEmit('12'), 12);
    });

    it('returns skip for a non-numeric value', () => {
        assert.equal(resolveNumberModelEmit('f'), 'skip');
        assert.equal(resolveNumberModelEmit('ffffff'), 'skip');
    });

    it('returns skip while a number is incomplete', () => {
        assert.equal(resolveNumberModelEmit('-'), 'skip');
        assert.equal(resolveNumberModelEmit('1.'), 'skip');
    });
});

describe('NtsNumberEditor DOM shell', () => {
    beforeEach(() => {
        installNtsUkResourceMock();
        resetViewContext();
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('renders the editor wrapper and data-name', async () => {
        const model = ref<number | null>(null);
        const wrapper = mountNumberEditor({model, name: 'Tuá»•i nghá» hÆ°u'});
        await nextTick();

        assert.equal(wrapper.find('.nts-editor-wrapped.ntsControl').exists(), true);
        assert.equal(wrapper.find('input.nts-editor.nts-input').exists(), true);
        assert.equal(queryInput(wrapper).dataset.name, 'Tuá»•i nghá» hÆ°u');

        wrapper.unmount();
    });

    it('keeps the input empty when the model is null', async () => {
        const model = ref<number | null>(null);
        const wrapper = mountNumberEditor({model});
        await nextTick();

        assert.equal(queryInput(wrapper).value, '');

        wrapper.unmount();
    });

    it('reflects external model changes while the input is not focused', async () => {
        const model = ref<number | null>(2024);
        const wrapper = mount(NtsNumberEditor, {
            attachTo: document.body,
            props: {modelValue: model.value, name: 'å¹´åº¦'},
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

describe('NtsNumberEditor DOM input', () => {
    beforeEach(() => {
        installNtsUkResourceMock();
        resetViewContext();
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('keeps a non-numeric draft in the DOM without changing the model', async () => {
        const model = ref<number | null>(null);
        const wrapper = mountNumberEditor({model, name: 'å¹´åº¦'});
        await nextTick();

        const input = queryInput(wrapper);
        await typeChars(wrapper, 'f');

        assert.equal(input.value, 'f');
        assert.equal(model.value, null);

        wrapper.unmount();
    });

    it('keeps a long non-numeric draft in the DOM', async () => {
        const model = ref<number | null>(null);
        const wrapper = mountNumberEditor({model, name: 'å¹´åº¦'});
        await nextTick();

        const input = queryInput(wrapper);
        await typeChars(wrapper, 'ffffff');

        assert.equal(input.value, 'ffffff');
        assert.equal(model.value, null);

        wrapper.unmount();
    });

    it('updates the model after each numeric character', async () => {
        const model = ref<number | null>(null);
        const wrapper = mountNumberEditor({model, name: 'å¹´åº¦'});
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

    it('keeps an incomplete decimal in the DOM without changing the model', async () => {
        const model = ref<number | null>(null);
        const wrapper = mountNumberEditor({
            model,
            name: 'å‹¤å‹™çŽ‡',
            constraint: 'WorkRate',
        });
        await nextTick();

        const input = queryInput(wrapper);
        await typeChars(wrapper, '1');
        assert.equal(input.value, '1');
        assert.equal(model.value, 1);

        await typeChars(wrapper, '.');
        assert.equal(input.value, '1.');
        assert.equal(model.value, 1);

        wrapper.unmount();
    });

    it('keeps a non-numeric value after blur', async () => {
        const model = ref<number | null>(null);
        const wrapper = mountNumberEditor({model, name: 'å¹´åº¦'});
        await nextTick();

        const input = queryInput(wrapper);
        await replaceInputValue(wrapper, 'ffffff');
        await blurInput(wrapper);

        assert.equal(input.value, 'ffffff');
        assert.equal(model.value, null);
        assert.equal(wrapper.find('.nts-editor-wrapped.error').exists(), true);

        wrapper.unmount();
    });

    it('clears the error class after a valid blur', async () => {
        const model = ref<number | null>(null);
        const wrapper = mountNumberEditor({model, name: 'å¹´åº¦'});
        await nextTick();

        const input = queryInput(wrapper);
        await replaceInputValue(wrapper, '2024');
        await blurInput(wrapper);

        assert.equal(input.value, '2024');
        assert.equal(model.value, 2024);
        assert.equal(wrapper.find('.nts-editor-wrapped.error').exists(), false);

        wrapper.unmount();
    });
});

describe('NtsTextEditor DOM shell', () => {
    beforeEach(() => {
        installNtsUkResourceMock();
        resetViewContext();
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('renders the editor wrapper and data-name', async () => {
        const model = ref('');
        const wrapper = mountTextEditor({model, name: 'FFR001_1'});
        await nextTick();

        assert.equal(wrapper.find('.nts-editor-wrapped.ntsControl').exists(), true);
        assert.equal(wrapper.find('input.nts-editor.nts-input').exists(), true);
        assert.equal(queryInput(wrapper).dataset.name, 'FFR001_1');

        wrapper.unmount();
    });

    it('reflects external model changes while the input is not focused', async () => {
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

describe('NtsTextEditor DOM input', () => {
    beforeEach(() => {
        installNtsUkResourceMock();
        resetViewContext();
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('keeps each typed character in the DOM and model', async () => {
        const model = ref('');
        const wrapper = mountTextEditor({model, name: 'FFR001_1'});
        await nextTick();

        const input = queryInput(wrapper);
        await typeChars(wrapper, 'abc');

        assert.equal(input.value, 'abc');
        assert.equal(model.value, 'abc');

        wrapper.unmount();
    });

    it('keeps the first character in sync', async () => {
        const model = ref('');
        const wrapper = mountTextEditor({model});
        await nextTick();

        const input = queryInput(wrapper);
        await typeChars(wrapper, 'a');

        assert.equal(input.value, 'a');
        assert.equal(model.value, 'a');

        wrapper.unmount();
    });

    it('keeps an alphanumeric draft under a character constraint', async () => {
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
            name: 'éƒ¨é–€ã‚³ãƒ¼ãƒ',
            constraint: 'DepartmentCode',
        });
        await nextTick();

        const input = queryInput(wrapper);
        await typeChars(wrapper, 'D001');

        assert.equal(input.value, 'D001');
        assert.equal(model.value, 'D001');

        wrapper.unmount();
    });

    it('keeps the focused draft when the parent model changes', async () => {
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
    });
});

describe('FFR001 editor DOM', () => {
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

    it('keeps all editor drafts on the first input', async () => {
        const name = ref('');
        const year = ref<number | null>(null);
        const dept = ref('');

        const nameWrap = mountTextEditor({model: name, name: 'FFR001_1'});
        const yearWrap = mountNumberEditor({model: year, name: 'å¹´åº¦', constraint: 'Year'});
        const deptWrap = mountTextEditor({
            model: dept,
            name: 'éƒ¨é–€ã‚³ãƒ¼ãƒ',
            constraint: 'DepartmentCode',
        });
        await nextTick();

        await typeChars(nameWrap, 'è©¦');
        await typeChars(yearWrap, 'f');
        await typeChars(deptWrap, 'A');

        assert.equal(queryInput(nameWrap).value, 'è©¦');
        assert.equal(queryInput(yearWrap).value, 'f');
        assert.equal(queryInput(deptWrap).value, 'A');
        assert.equal(name.value, 'è©¦');
        assert.equal(year.value, null);
        assert.equal(dept.value, 'A');

        nameWrap.unmount();
        yearWrap.unmount();
        deptWrap.unmount();
    });
});
