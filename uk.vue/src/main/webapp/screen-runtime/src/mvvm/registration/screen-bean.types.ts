import type { Component } from 'vue';
import type { App } from 'vue';
import type { ScreenModel } from '../view-model/screen-model';
import type { ScreenRegistration } from './screen-registration';

export type { ScreenRegistration };

/** Constructor lớp ScreenModel cụ thể */
export type ScreenViewConstructor = new () => ScreenModel;

/** Một bản ghi registry */
export type ScreenBeanRegistration = {
    path: string;
    name: string;
    description?: string;
    options: ScreenRegistration;
    BeanClass: ScreenViewConstructor;
};

/** Giá trị trả về của defineScreenBean */
export type ScreenBeanHandle = {
    readonly path: string;
    readonly name: string;
    readonly BeanClass: ScreenViewConstructor;
    mount(view: Component): Promise<App>;
};

/** Dùng cho defineScreenBean */
export type DefineScreenBeanOptions = ScreenRegistration & {
    init(): void | Promise<void>;
    mount(): void | Promise<void>;
    destroy(): void | Promise<void>;
    unmounted?(): void | Promise<void>;
};
