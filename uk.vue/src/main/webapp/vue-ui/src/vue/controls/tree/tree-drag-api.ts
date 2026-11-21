/**
 * treeview-jquery-ext ntsTreeDrag — API imperative (thao tac dataSource tree Vue)
 */
import type {Ref} from 'vue';
import type {createTreeViewApi} from './tree-view-api';
import type {TreeNodeData, TreeNodeId} from './tree-types';

type TreeNode = TreeNodeData;

export interface TreeDragApiOptions {
    getNodes: () => TreeNode[];
    setNodes: (nodes: TreeNode[]) => void;
    valueKey: () => string;
    childKey: () => string;
    treeViewApi: ReturnType<typeof createTreeViewApi>;
    rootRef: Ref<HTMLElement | null>;
    onSourceChanging?: () => void;
}

interface NodeLocation {
    list: TreeNode[];
    index: number;
    node: TreeNode;
}

function cloneTree(nodes: TreeNode[]): TreeNode[] {
    return JSON.parse(JSON.stringify(nodes)) as TreeNode[];
}

function resolveId(target: unknown, vk: string): TreeNodeId | null {
    if (target != null && typeof target === 'object' && vk in (target as TreeNode)) {
        return (target as TreeNode)[vk] as TreeNodeId;
    }
    if (target === null || target === undefined) return null;
    return target as TreeNodeId;
}

function findLocation(nodes: TreeNode[], id: TreeNodeId, vk: string, ck: string): NodeLocation | null {
    const idx = nodes.findIndex((n) => n[vk] === id);
    if (idx >= 0) return {list: nodes, index: idx, node: nodes[idx]};
    for (const n of nodes) {
        const ch = (n[ck] as TreeNode[] | undefined) ?? [];
        if (ch.length) {
            const found = findLocation(ch, id, vk, ck);
            if (found) return found;
        }
    }
    return null;
}

function findNode(nodes: TreeNode[], id: TreeNodeId, vk: string, ck: string): TreeNode | null {
    return findLocation(nodes, id, vk, ck)?.node ?? null;
}

function findParentNode(nodes: TreeNode[], id: TreeNodeId, vk: string, ck: string): TreeNode | null {
    for (const n of nodes) {
        const ch = (n[ck] as TreeNode[] | undefined) ?? [];
        if (ch.some((c) => c[vk] === id)) return n;
        const deep = findParentNode(ch, id, vk, ck);
        if (deep) return deep;
    }
    return null;
}

export function createTreeDragApi(opts: TreeDragApiOptions) {
    const vk = () => opts.valueKey();
    const ck = () => opts.childKey();

    const commit = (nodes: TreeNode[]) => {
        opts.setNodes(nodes);
        opts.onSourceChanging?.();
    };

    const wrapNode = (id: TreeNodeId): {id: TreeNodeId; data: TreeNode} | null => {
        if (id == null) return null;
        const data = findNode(opts.getNodes(), id, vk(), ck());
        if (!data) return null;
        return {id, data};
    };

    function getSelected(): unknown {
        if (opts.treeViewApi.isMulti()) {
            const ids = opts.treeViewApi.getSelected() as TreeNodeId[];
            return (Array.isArray(ids) ? ids : []).map((id) => wrapNode(id)).filter(Boolean);
        }
        const id = opts.treeViewApi.getSelectedID();
        return id == null ? null : wrapNode(id);
    }

    function getSelectedID(): TreeNodeId | undefined {
        return opts.treeViewApi.getSelectedID();
    }

    function setSelected(id: TreeNodeId | TreeNodeId[]): void {
        opts.treeViewApi.setSelected(id);
    }

    function deselectAll(): void {
        opts.treeViewApi.deselectAll();
    }

    function isMulti(): boolean {
        return opts.treeViewApi.isMulti();
    }

    function getParent(target: unknown): {id: TreeNodeId; data: TreeNode} | null {
        const id = resolveId(target, vk());
        if (id == null) return null;
        const parent = findParentNode(opts.getNodes(), id, vk(), ck());
        if (!parent) return null;
        return {id: parent[vk()] as TreeNodeId, data: parent};
    }

    function getPrevious(target: unknown): {id: TreeNodeId; data: TreeNode} | null {
        const id = resolveId(target, vk());
        if (id == null) return null;
        const nodes = opts.getNodes();
        const loc = findLocation(nodes, id, vk(), ck());
        if (!loc || loc.index <= 0) return null;
        const prev = loc.list[loc.index - 1];
        return {id: prev[vk()] as TreeNodeId, data: prev};
    }

    function moveUp(target: unknown): boolean {
        const id = resolveId(target, vk());
        if (id == null) return false;
        const source = cloneTree(opts.getNodes());
        const loc = findLocation(source, id, vk(), ck());
        if (!loc || loc.index <= 0) return false;
        const [item] = loc.list.splice(loc.index, 1);
        loc.list.splice(loc.index - 1, 0, item);
        commit(source);
        return true;
    }

    function moveDown(target: unknown): boolean {
        const id = resolveId(target, vk());
        if (id == null) return false;
        const source = cloneTree(opts.getNodes());
        const loc = findLocation(source, id, vk(), ck());
        if (!loc || loc.index >= loc.list.length - 1) return false;
        const [item] = loc.list.splice(loc.index, 1);
        loc.list.splice(loc.index + 1, 0, item);
        commit(source);
        return true;
    }

    function moveInto(nextParent: unknown, target: unknown): boolean {
        const parentId = resolveId(nextParent, vk());
        const targetId = resolveId(target, vk());
        if (parentId == null || targetId == null) return false;
        const source = cloneTree(opts.getNodes());
        const targetLoc = findLocation(source, targetId, vk(), ck());
        const parentLoc = findLocation(source, parentId, vk(), ck());
        if (!targetLoc || !parentLoc) return false;
        const [removed] = targetLoc.list.splice(targetLoc.index, 1);
        if (!parentLoc.node[ck()]) parentLoc.node[ck()] = [];
        (parentLoc.node[ck()] as TreeNode[]).push(removed);
        commit(source);
        return true;
    }

    function moveNext(nextTo: unknown, target: unknown): boolean {
        const nextId = resolveId(nextTo, vk());
        const targetId = resolveId(target, vk());
        if (nextId == null || targetId == null) return false;
        const source = cloneTree(opts.getNodes());
        if (!findParentNode(source, targetId, vk(), ck())) return false;
        const targetLoc = findLocation(source, targetId, vk(), ck());
        const nextLoc = findLocation(source, nextId, vk(), ck());
        if (!targetLoc || !nextLoc) return false;
        const [removed] = targetLoc.list.splice(targetLoc.index, 1);
        let insertIdx = nextLoc.index + 1;
        if (targetLoc.list === nextLoc.list && targetLoc.index < nextLoc.index) {
            insertIdx -= 1;
        }
        nextLoc.list.splice(insertIdx, 0, removed);
        commit(source);
        return true;
    }

    /** igTree getPosition — chiều cao pixel tính từ node hiển thị */
    function getPosition(target: unknown): number {
        const id = resolveId(target, vk());
        const root = opts.rootRef.value;
        if (!root || id == null) return 0;
        const el = root.querySelector(`[data-node-id="${String(id)}"]`) as HTMLElement | null;
        if (!el) return 0;
        let offset = 0;
        let current: HTMLElement | null = el;
        while (current && current !== root) {
            let prev = current.previousElementSibling as HTMLElement | null;
            while (prev) {
                offset += prev.offsetHeight;
                prev = prev.previousElementSibling as HTMLElement | null;
            }
            const parentLi = current.parentElement?.closest('li.tree-node') as HTMLElement | null;
            current = parentLi;
        }
        return offset;
    }

    function ntsTreeDrag(action: string, param?: unknown, param2?: unknown): unknown {
        switch (action) {
            case 'getSelected':
                return getSelected();
            case 'getSelectedID':
                return getSelectedID();
            case 'setSelected':
                setSelected(param as TreeNodeId);
                return undefined;
            case 'deselectAll':
                deselectAll();
                return undefined;
            case 'isMulti':
                return isMulti();
            case 'getParent':
                return getParent(param);
            case 'getPrevious':
                return getPrevious(param);
            case 'moveNext':
                return moveNext(param, param2);
            case 'moveInto':
                return moveInto(param, param2);
            case 'moveUp':
                return moveUp(param);
            case 'moveDown':
                return moveDown(param);
            case 'getPosition':
                return getPosition(param);
            default:
                return undefined;
        }
    }

    return {
        getSelected,
        getSelectedID,
        setSelected,
        deselectAll,
        isMulti,
        getParent,
        getPrevious,
        moveNext,
        moveInto,
        moveUp,
        moveDown,
        getPosition,
        ntsTreeDrag,
    };
}

export const common_ui_controls_tree_treeDragApi = {
    createTreeDragApi,
} as const;
