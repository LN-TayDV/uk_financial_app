/**
 * @generated uk-build — routing SSOT (ProgramsManager + @Bean). Không sửa tay.
 * Path list duy nhất: ROUTING_GRAPH[].path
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

/** Mọi @Bean screen — modal/catalog tab kể cả khi không có trong ProgramsManager. */
export const ROUTING_GRAPH: readonly RoutingGraphEntry[] = [
    { screenId: 'APAR001_A', path: 'apar/001/a', modulePath: 'apar/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'APAR001A', programPath: '/view/apar/001/a' },
    { screenId: 'APAR002_A', path: 'apar/002/a', modulePath: 'apar/002', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'APAR002A', programPath: '/view/apar/002/a' },
    { screenId: 'APAR003_A', path: 'apar/003/a', modulePath: 'apar/003', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'APAR003A', programPath: '/view/apar/003/a' },
    { screenId: 'APAR101_A', path: 'apar/101/a', modulePath: 'apar/101', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'APAR101A', programPath: '/view/apar/101/a' },
    { screenId: 'CBM000_A', path: 'cbm/000/a', modulePath: 'cbm/000', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'CBM001_A', path: 'cbm/001/a', modulePath: 'cbm/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'CBM101_A', path: 'cbm/101/a', modulePath: 'cbm/101', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'CF001_A', path: 'cf/001/a', modulePath: 'cf/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CF001A', programPath: '/view/cf/001/a' },
    { screenId: 'CF002_A', path: 'cf/002/a', modulePath: 'cf/002', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CF002A', programPath: '/view/cf/002/a' },
    { screenId: 'CF003_A', path: 'cf/003/a', modulePath: 'cf/003', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CF003A', programPath: '/view/cf/003/a' },
    { screenId: 'CF004_A', path: 'cf/004/a', modulePath: 'cf/004', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CF004A', programPath: '/view/cf/004/a' },
    { screenId: 'CF101_A', path: 'cf/101/a', modulePath: 'cf/101', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CF101A', programPath: '/view/cf/101/a' },
    { screenId: 'CF102_A', path: 'cf/102/a', modulePath: 'cf/102', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CF102A', programPath: '/view/cf/102/a' },
    { screenId: 'CF103_A', path: 'cf/103/a', modulePath: 'cf/103', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CF103A', programPath: '/view/cf/103/a' },
    { screenId: 'CFO001_A', path: 'cfo/001/a', modulePath: 'cfo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO001A', programPath: '/view/cfo/001/a' },
    { screenId: 'CFO002_A', path: 'cfo/002/a', modulePath: 'cfo/002', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO002A', programPath: '/view/cfo/002/a' },
    { screenId: 'CFO003_A', path: 'cfo/003/a', modulePath: 'cfo/003', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO003A', programPath: '/view/cfo/003/a' },
    { screenId: 'CFO004_A', path: 'cfo/004/a', modulePath: 'cfo/004', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO004A', programPath: '/view/cfo/004/a' },
    { screenId: 'CFO005_A', path: 'cfo/005/a', modulePath: 'cfo/005', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO005A', programPath: '/view/cfo/005/a' },
    { screenId: 'CFO006_A', path: 'cfo/006/a', modulePath: 'cfo/006', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO006A', programPath: '/view/cfo/006/a' },
    { screenId: 'CFO007_A', path: 'cfo/007/a', modulePath: 'cfo/007', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO007A', programPath: '/view/cfo/007/a' },
    { screenId: 'CFO008_A', path: 'cfo/008/a', modulePath: 'cfo/008', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO008A', programPath: '/view/cfo/008/a' },
    { screenId: 'CFO009_A', path: 'cfo/009/a', modulePath: 'cfo/009', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO009A', programPath: '/view/cfo/009/a' },
    { screenId: 'CFO010_A', path: 'cfo/010/a', modulePath: 'cfo/010', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO010A', programPath: '/view/cfo/010/a' },
    { screenId: 'CFO011_A', path: 'cfo/011/a', modulePath: 'cfo/011', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO011A', programPath: '/view/cfo/011/a' },
    { screenId: 'CFO101_A', path: 'cfo/101/a', modulePath: 'cfo/101', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO101A', programPath: '/view/cfo/101/a' },
    { screenId: 'CFO102_A', path: 'cfo/102/a', modulePath: 'cfo/102', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO102A', programPath: '/view/cfo/102/a' },
    { screenId: 'CFO103_A', path: 'cfo/103/a', modulePath: 'cfo/103', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO103A', programPath: '/view/cfo/103/a' },
    { screenId: 'CFO104_A', path: 'cfo/104/a', modulePath: 'cfo/104', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'CFO104A', programPath: '/view/cfo/104/a' },
    { screenId: 'DATA001_A', path: 'data/001/a', modulePath: 'data/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'DATA001A', programPath: '/view/data/001/a' },
    { screenId: 'DATA002_A', path: 'data/002/a', modulePath: 'data/002', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'DATA002A', programPath: '/view/data/002/a' },
    { screenId: 'DATA002_B', path: 'data/002/b', modulePath: 'data/002', webAppId: 'fn', registerOnly: true, navigable: false, isProgram: false },
    { screenId: 'DATA003_A', path: 'data/003/a', modulePath: 'data/003', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'DATA003A', programPath: '/view/data/003/a' },
    { screenId: 'DATA003_B', path: 'data/003/b', modulePath: 'data/003', webAppId: 'fn', registerOnly: true, navigable: false, isProgram: false },
    { screenId: 'DATA004_A', path: 'data/004/a', modulePath: 'data/004', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'DATA004A', programPath: '/view/data/004/a' },
    { screenId: 'DATA004_B', path: 'data/004/b', modulePath: 'data/004', webAppId: 'fn', registerOnly: true, navigable: false, isProgram: false },
    { screenId: 'DATA005_A', path: 'data/005/a', modulePath: 'data/005', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'DATA005A', programPath: '/view/data/005/a' },
    { screenId: 'DATA006_A', path: 'data/006/a', modulePath: 'data/006', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'DATA006A', programPath: '/view/data/006/a' },
    { screenId: 'DATA006_B', path: 'data/006/b', modulePath: 'data/006', webAppId: 'fn', registerOnly: true, navigable: false, isProgram: false },
    { screenId: 'DATA101_A', path: 'data/101/a', modulePath: 'data/101', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'DATA101A', programPath: '/view/data/101/a' },
    { screenId: 'DATA102_A', path: 'data/102/a', modulePath: 'data/102', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'DATA102A', programPath: '/view/data/102/a' },
    { screenId: 'DATA103_A', path: 'data/103/a', modulePath: 'data/103', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'DATA103A', programPath: '/view/data/103/a' },
    { screenId: 'DEMO001_A', path: 'demo/001/a', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'DEMO001A', programPath: '/view/demo/001/a' },
    { screenId: 'DEMO001_B', path: 'demo/001/b', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DEMO001_C', path: 'demo/001/c', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DEMO001_D', path: 'demo/001/d', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DEMO001_E', path: 'demo/001/e', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DEMO001_F', path: 'demo/001/f', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DEMO001_G', path: 'demo/001/g', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DEMO001_H', path: 'demo/001/h', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DEMO001_I', path: 'demo/001/i', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DEMO001_J', path: 'demo/001/j', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DEMO001_K', path: 'demo/001/k', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DEMO001_L', path: 'demo/001/l', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DEMO001_M', path: 'demo/001/m', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DEMO001_N', path: 'demo/001/n', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'DEMO001_O', path: 'demo/001/o', modulePath: 'demo/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: false },
    { screenId: 'FORM101_A', path: 'form/101/a', modulePath: 'form/101', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'FORM101A', programPath: '/view/form/101/a' },
    { screenId: 'FUNC001_A', path: 'func/001/a', modulePath: 'func/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'FUNC001A', programPath: '/view/func/001/a' },
    { screenId: 'GOV001_A', path: 'gov/001/a', modulePath: 'gov/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'GOV001A', programPath: '/view/gov/001/a' },
    { screenId: 'HOME001_A', path: 'home/001/a', modulePath: 'home/001', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'HOME001A', programPath: '/view/home/001/a' },
    { screenId: 'SYS101_A', path: 'sys/101/a', modulePath: 'sys/101', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'SYS101A', programPath: '/view/sys/101/a' },
    { screenId: 'SYS102_A', path: 'sys/102/a', modulePath: 'sys/102', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'SYS102A', programPath: '/view/sys/102/a' },
    { screenId: 'SYS103_A', path: 'sys/103/a', modulePath: 'sys/103', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'SYS103A', programPath: '/view/sys/103/a' },
    { screenId: 'SYS104_A', path: 'sys/104/a', modulePath: 'sys/104', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'SYS104A', programPath: '/view/sys/104/a' },
    { screenId: 'SYS105_A', path: 'sys/105/a', modulePath: 'sys/105', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'SYS105A', programPath: '/view/sys/105/a' },
    { screenId: 'SYS106_A', path: 'sys/106/a', modulePath: 'sys/106', webAppId: 'fn', registerOnly: false, navigable: true, isProgram: true, programId: 'SYS106A', programPath: '/view/sys/106/a' },
] as const;

/** Module build Vite — chỉ module có program trong programs.json registry. */
export const ROUTING_BUILD_MODULES: readonly RoutingBuildModule[] = [
    { webAppId: 'fn', modulePath: 'apar/001' },
    { webAppId: 'fn', modulePath: 'apar/002' },
    { webAppId: 'fn', modulePath: 'apar/003' },
    { webAppId: 'fn', modulePath: 'apar/101' },
    { webAppId: 'fn', modulePath: 'cf/001' },
    { webAppId: 'fn', modulePath: 'cf/002' },
    { webAppId: 'fn', modulePath: 'cf/003' },
    { webAppId: 'fn', modulePath: 'cf/004' },
    { webAppId: 'fn', modulePath: 'cf/101' },
    { webAppId: 'fn', modulePath: 'cf/102' },
    { webAppId: 'fn', modulePath: 'cf/103' },
    { webAppId: 'fn', modulePath: 'cfo/001' },
    { webAppId: 'fn', modulePath: 'cfo/002' },
    { webAppId: 'fn', modulePath: 'cfo/003' },
    { webAppId: 'fn', modulePath: 'cfo/004' },
    { webAppId: 'fn', modulePath: 'cfo/005' },
    { webAppId: 'fn', modulePath: 'cfo/006' },
    { webAppId: 'fn', modulePath: 'cfo/007' },
    { webAppId: 'fn', modulePath: 'cfo/008' },
    { webAppId: 'fn', modulePath: 'cfo/009' },
    { webAppId: 'fn', modulePath: 'cfo/010' },
    { webAppId: 'fn', modulePath: 'cfo/011' },
    { webAppId: 'fn', modulePath: 'cfo/101' },
    { webAppId: 'fn', modulePath: 'cfo/102' },
    { webAppId: 'fn', modulePath: 'cfo/103' },
    { webAppId: 'fn', modulePath: 'cfo/104' },
    { webAppId: 'fn', modulePath: 'data/001' },
    { webAppId: 'fn', modulePath: 'data/002' },
    { webAppId: 'fn', modulePath: 'data/003' },
    { webAppId: 'fn', modulePath: 'data/004' },
    { webAppId: 'fn', modulePath: 'data/005' },
    { webAppId: 'fn', modulePath: 'data/006' },
    { webAppId: 'fn', modulePath: 'data/101' },
    { webAppId: 'fn', modulePath: 'data/102' },
    { webAppId: 'fn', modulePath: 'data/103' },
    { webAppId: 'fn', modulePath: 'demo/001' },
    { webAppId: 'fn', modulePath: 'form/101' },
    { webAppId: 'fn', modulePath: 'func/001' },
    { webAppId: 'fn', modulePath: 'gov/001' },
    { webAppId: 'fn', modulePath: 'home/001' },
    { webAppId: 'fn', modulePath: 'sys/101' },
    { webAppId: 'fn', modulePath: 'sys/102' },
    { webAppId: 'fn', modulePath: 'sys/103' },
    { webAppId: 'fn', modulePath: 'sys/104' },
    { webAppId: 'fn', modulePath: 'sys/105' },
    { webAppId: 'fn', modulePath: 'sys/106' },
] as const;
