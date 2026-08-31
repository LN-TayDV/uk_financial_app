let initCalls = 0;

export function ensureCommonSyncBootstrap(): void {}

export async function initCommon(): Promise<void> {
    initCalls += 1;
}

export function isCommonInitialized(): boolean {
    return initCalls > 0;
}

export function resetCommonInit(): void {
    initCalls = 0;
}

export function getInitCommonCallCount(): number {
    return initCalls;
}

export function whenCommonWarmupDone(): Promise<void> {
    return Promise.resolve();
}
