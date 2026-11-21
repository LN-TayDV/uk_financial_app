/**
 * @generated uk-build â€” routing SSOT (ProgramsManager + @Bean). KhÃ´ng sá»­a tay.
 * Path list duy nháº¥t: ROUTING_GRAPH[].path
 */

export type RoutingGraphEntry = {
    readonly screenId: string;
    readonly path: string;
    readonly modulePath: string;
    readonly webAppId: 'fn';
    readonly registerOnly: boolean;
    readonly navigable: boolean;
    readonly isProgram: boolean;
    readonly programId?: string;
    readonly programPath?: string;
};

export type RoutingBuildModule = {
    readonly webAppId: 'fn';
    readonly modulePath: string;
};

/** Má»i @Bean screen â€” modal/catalog tab ká»ƒ cáº£ khi khÃ´ng cÃ³ trong ProgramsManager. */
export const ROUTING_GRAPH: readonly RoutingGraphEntry[] = [
    { screenId: 'ACC001_A', path: 'acc/001/a', modulePath: 'acc/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'ACC002_A', path: 'acc/002/a', modulePath: 'acc/002', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'ACC002_B', path: 'acc/002/b', modulePath: 'acc/002', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'ACC002_C', path: 'acc/002/c', modulePath: 'acc/002', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'ACC003_A', path: 'acc/003/a', modulePath: 'acc/003', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DAT001_A', path: 'dat/001/a', modulePath: 'dat/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DAT002_A', path: 'dat/002/a', modulePath: 'dat/002', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DAT003_A', path: 'dat/003/a', modulePath: 'dat/003', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DAT004_A', path: 'dat/004/a', modulePath: 'dat/004', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DAT005_A', path: 'dat/005/a', modulePath: 'dat/005', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DAT006_A', path: 'dat/006/a', modulePath: 'dat/006', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DAT007_A', path: 'dat/007/a', modulePath: 'dat/007', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DAT101_A', path: 'dat/101/a', modulePath: 'dat/101', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DAT102_A', path: 'dat/102/a', modulePath: 'dat/102', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DAT103_A', path: 'dat/103/a', modulePath: 'dat/103', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DAT104_A', path: 'dat/104/a', modulePath: 'dat/104', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DAT200_A', path: 'dat/200/a', modulePath: 'dat/200', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DAT201_A', path: 'dat/201/a', modulePath: 'dat/201', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DAT202_A', path: 'dat/202/a', modulePath: 'dat/202', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'SET001_A', path: 'set/001/a', modulePath: 'set/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'SET001_B', path: 'set/001/b', modulePath: 'set/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'SET001_C', path: 'set/001/c', modulePath: 'set/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'SET001_D', path: 'set/001/d', modulePath: 'set/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'SET002_A', path: 'set/002/a', modulePath: 'set/002', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'SET003_A', path: 'set/003/a', modulePath: 'set/003', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'SET004_A', path: 'set/004/a', modulePath: 'set/004', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'SYS101_A', path: 'sys/101/a', modulePath: 'sys/101', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'SYS102_A', path: 'sys/102/a', modulePath: 'sys/102', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'SYS103_A', path: 'sys/103/a', modulePath: 'sys/103', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'SYS104_A', path: 'sys/104/a', modulePath: 'sys/104', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'SYS105_A', path: 'sys/105/a', modulePath: 'sys/105', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'SYS106_A', path: 'sys/106/a', modulePath: 'sys/106', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
] as const;

/** Module build Vite â€” chá»‰ module cÃ³ program trong programs.json registry. */
export const ROUTING_BUILD_MODULES: readonly RoutingBuildModule[] = [
] as const;
