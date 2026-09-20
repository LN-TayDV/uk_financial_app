import type { Component } from 'vue';
import type { App } from 'vue';
import type { ScreenModel } from '../view-model/screen-model';
import type { ScreenRegistration } from './screen-registration';

export type { ScreenRegistration };

/** Constructor lá»›p ScreenModel cá»¥ thá»ƒ */
export type ScreenViewConstructor = new () => ScreenModel;

/** Má»™t báº£n ghi registry */
export type ScreenBeanRegistration = {
    path: string;
    name: string;
    description?: string;
    options: ScreenRegistration;
    BeanClass: ScreenViewConstructor;
};

/** GiÃ¡ trá»‹ tráº£ vá» cá»§a defineScreenBean */
export type ScreenBeanHandle = {
    readonly path: string;
    readonly name: string;
    readonly BeanClass: ScreenViewConstructor;
    mount(view: Component): Promise<App>;
};

/** DÃ¹ng cho defineScreenBean */
export type DefineScreenBeanOptions = ScreenRegistration & {
    init(): void | Promise<void>;
    mount(): void | Promise<void>;
    destroy(): void | Promise<void>;
    unmounted?(): void | Promise<void>;
};
