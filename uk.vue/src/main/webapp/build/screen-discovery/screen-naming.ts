/// <reference types="node" />
// webapp/view/ffr/001/a/ â€” index.vue + ffr001.a.vm.ts (ScreenModel)

import path from 'path';

export const SCREEN_VIEW_FILE = 'index.vue';

export const WEBAPP_VIEW_DIR = 'view';

export function webappViewRoot(webappRoot: string): string {
    return path.join(webappRoot, WEBAPP_VIEW_DIR);
}

export function moduleSourceRoot(webappRoot: string, modulePath: string): string {
    const normalized = modulePath.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
    return path.join(webappViewRoot(webappRoot), normalized);
}

export function screenDirPath(moduleRoot: string, screenId: string): string {
    return path.join(moduleRoot, screenId);
}

export function moduleKeyFromPath(modulePath: string): string {
    return modulePath.replace(/\\/g, '/').replace(/\//g, '');
}

/** Template mÃ n hÃ¬nh â€” tÃªn cá»‘ Ä‘á»‹nh */
export function screenViewFile(): string {
    return SCREEN_VIEW_FILE;
}

/** ScreenModel + entry @Bean â€” logic TypeScript + View binding */
export function screenModelFile(modulePath: string, screenId: string): string {
    return `${moduleKeyFromPath(modulePath)}.${screenId}.vm.ts`;
}

/** @deprecated *.main.ts bá» â€” giá»‘ng screenModelFile */
export function screenMainFile(modulePath: string, screenId: string): string {
    return screenModelFile(modulePath, screenId);
}

export function screenStyleFile(modulePath: string, screenId: string): string {
    return `${moduleKeyFromPath(modulePath)}.${screenId}.style.css`;
}

/** @deprecated *.vm.vue cÅ© â€” dÃ¹ng khi migrate */
export function screenVmFile(modulePath: string, screenId: string): string {
    return `${moduleKeyFromPath(modulePath)}.${screenId}.vm.vue`;
}
