<script lang="ts" setup>
import {TREE_VIEW_INDENT_STEP_PX,} from './tree-constants';

defineOptions({name: 'NtsTreeNode'});

const props = defineProps<{
    node: Record<string, any>;
    valueKey: string;
    textKey: string;
    childKey: string;
    depth?: number;
    selectedIds: Set<any>;
    expandedIds: Set<any>;
    disabledIds: Set<any>;
    multiple?: boolean;
    enable?: boolean;
    draggable?: boolean;
    /** Tree DnD ï¿½E????????Eï¿½ï¿½ */
    flatTextAlign?: boolean;
}>();

const emit = defineEmits<{
    select: [id: any, node: Record<string, any>];
    toggle: [id: any];
    dragStart: [id: any];
    drop: [targetId: any];
}>();

const children = () =>
    (props.node[props.childKey] as Record<string, any>[] | undefined) ?? [];

const id = () => props.node[props.valueKey];
const label = () => String(props.node[props.textKey] ?? '');
const hasChildren = () => children().length > 0;
const isExpanded = () => props.expandedIds.has(id());
const isSelected = () => props.selectedIds.has(id());
const isDisabled = () => props.disabledIds.has(id());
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
    emit('select', id() as any, props.node as any);
};

const onToggle = (e: Event) => {
    e.stopPropagation();
    emit('toggle', id() as any);
};

const onDragStart = (e: DragEvent) => {
    if (!props.draggable || !props.enable) return;
    e.stopPropagation();
    emit('dragStart', id() as any);
    if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(id()));
    }
};

const onDrop = (e: DragEvent) => {
    if (!props.draggable) return;
    e.preventDefault();
    e.stopPropagation();
    emit('drop', id() as any);
};

const onDragOver = (e: DragEvent) => {
    if (!props.draggable) return;
    e.preventDefault();
};
</script>

<template>
    <!-- igTree DOM ï¿½Einfragistics.ui.tree.css + _treedrag.scss -->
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
                @drop="(nid) => $emit('drop', nid as any)"
                @select="(nid, n) => $emit('select', nid as any, n as any)"
                @toggle="(nid) => $emit('toggle', nid as any)"
                @drag-start="(nid) => $emit('dragStart', nid as any)"
            />
        </ul>
    </li>
</template>
