<script lang="ts" setup>
import {TREE_VIEW_INDENT_STEP_PX} from './tree-constants';
import type {TreeNodeData, TreeNodeId} from './tree-types';

defineOptions({name: 'NtsTreeNode'});

const props = defineProps<{
    node: TreeNodeData;
    valueKey: string;
    textKey: string;
    childKey: string;
    depth?: number;
    selectedIds: Set<TreeNodeId>;
    expandedIds: Set<TreeNodeId>;
    disabledIds: Set<TreeNodeId>;
    multiple?: boolean;
    enable?: boolean;
    draggable?: boolean;
    /** Tree DnD — flat text alignment */
    flatTextAlign?: boolean;
}>();

const emit = defineEmits<{
    (e: 'select', id: TreeNodeId, node: TreeNodeData): void;
    (e: 'toggle', id: TreeNodeId): void;
    (e: 'dragStart', id: TreeNodeId): void;
    (e: 'drop', targetId: TreeNodeId): void;
}>();

const children = () =>
    (props.node[props.childKey] as TreeNodeData[] | undefined) ?? [];

const id = () => props.node[props.valueKey];
const label = () => String(props.node[props.textKey] ?? '');
const hasChildren = () => children().length > 0;
const isExpanded = () => props.expandedIds.has(id() as TreeNodeId);
const isSelected = () => props.selectedIds.has(id() as TreeNodeId);
const isDisabled = () => props.disabledIds.has(id() as TreeNodeId);
const nodeDepth = () => props.depth ?? 0;

const rowStyle = () => ({
    paddingLeft: props.flatTextAlign
        ? '0px'
        : `${nodeDepth() * TREE_VIEW_INDENT_STEP_PX}px`,
});

const nodeClass = () => ({
    'ui-igtree-parentnode': hasChildren(),
    'ui-igtree-node-nochildren': !hasChildren(),
    'ui-igtree-noderoot': nodeDepth() === 0,
});

const onClick = () => {
    if (!props.enable || isDisabled()) return;
    emit('select', id() as TreeNodeId, props.node);
};

const onToggle = (e: Event) => {
    e.stopPropagation();
    emit('toggle', id() as TreeNodeId);
};

const onDragStart = (e: DragEvent) => {
    if (!props.draggable || !props.enable) return;
    e.stopPropagation();
    emit('dragStart', id() as TreeNodeId);
    if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(id()));
    }
};

const onDrop = (e: DragEvent) => {
    if (!props.draggable) return;
    e.preventDefault();
    e.stopPropagation();
    emit('drop', id() as TreeNodeId);
};

const onDragOver = (e: DragEvent) => {
    if (!props.draggable) return;
    e.preventDefault();
};
</script>

<template>
    <!-- igTree DOM —Einfragistics.ui.tree.css + _treedrag.scss -->
    <li
        :class="[nodeClass(), { 'row-disabled': isDisabled() }]"
        :data-node-id="String(id())"
        :draggable="draggable && enable && !isDisabled()"
        class="ui-igtree-node tree-node"
        data-role="node"
        @dragover="onDragOver"
        @dragstart="onDragStart"
        @drop="onDrop"
    >
        <div
            :class="{ 'ui-state-active': isSelected() }"
            :style="rowStyle()"
            class="tree-node-row"
            @click="onClick"
        >
            <button
                v-if="hasChildren()"
                :aria-expanded="isExpanded() ? 'true' : 'false'"
                :data-exp="isExpanded() ? 'true' : 'false'"
                class="ui-igtree-expander"
                data-role="expander"
                type="button"
                @click.stop="onToggle"
            />
            <span v-else aria-hidden="true" class="tree-expander-empty"/>
            <span class="tree-node-label ui-corner-all">{{ label() }}</span>
        </div>
        <ul v-if="hasChildren() && isExpanded()">
            <NtsTreeNode
                v-for="(ch, i) in children()"
                :key="String(ch[valueKey] ?? i)"
                :child-key="childKey"
                :depth="nodeDepth() + 1"
                :disabled-ids="disabledIds"
                :draggable="draggable"
                :enable="enable"
                :expanded-ids="expandedIds"
                :flat-text-align="flatTextAlign"
                :multiple="multiple"
                :node="ch"
                :selected-ids="selectedIds"
                :text-key="textKey"
                :value-key="valueKey"
                @drop="(nid: TreeNodeId) => $emit('drop', nid)"
                @select="(nid: TreeNodeId, n: TreeNodeData) => $emit('select', nid, n)"
                @toggle="(nid: TreeNodeId) => $emit('toggle', nid)"
                @drag-start="(nid) => $emit('dragStart', nid)"
            />
        </ul>
    </li>
</template>
