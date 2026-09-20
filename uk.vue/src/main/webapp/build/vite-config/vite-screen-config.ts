/// <reference types="node" />
/**
 * Entry Vite cho build/dev screen module.
 * - `SCREEN_MODULE=ffr/001` â€” má»™t module (npm run dev -- ffr/001)
 * - `UK_VITE_WEBAPP=1` + `UK_WEBAPP=fn` â€” dev stack: má»™t Vite / webapp (ffr/001 + ffr/003)
 */
import { createScreenViteConfig, createWebAppViteConfig } from './screen-vite-base';

const webAppId = process.env.UK_WEBAPP?.trim();
const modulePath = process.env.SCREEN_MODULE?.trim();

const viteConfig =
    process.env.UK_VITE_WEBAPP === '1' && webAppId
        ? createWebAppViteConfig(webAppId)
        : modulePath
          ? createScreenViteConfig(modulePath)
          : (() => {
                throw new Error(
                    'SCREEN_MODULE (e.g. ffr/001) or UK_VITE_WEBAPP=1 + UK_WEBAPP (fn|com|at) is required',
                );
            })();

export default viteConfig;
