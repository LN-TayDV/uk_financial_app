/**
 * Shared types cho tree components
 */

/** Value type cho tree node keys */
export type TreeNodeId = string | number;

/** Base type cho tree node data */
export type TreeNodeData = Record<string, unknown>;

/** Tree node options (similar structure to dataSource) */
export type TreeNodeOptions = TreeNodeData;
