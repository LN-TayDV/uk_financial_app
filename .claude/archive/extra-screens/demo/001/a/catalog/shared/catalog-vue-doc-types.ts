/** Catalog structured Vue documentation types */
export type CatalogVueDocProp = {
    name: string;
    type?: string;
    default?: string;
    desc: string;
};

export type CatalogVueDocEvent = {
    name: string;
    desc: string;
};

export type CatalogVueDocStep = {
    title: string;
    desc: string;
};

export type CatalogVueDocRelatedProp = CatalogVueDocProp & {
    /** 関連コンポーネント名（例: nts-tree-view） */
    component?: string;
};

/** string — "validate()"; object — { name, desc } (util-fileupload.json) */
export type CatalogVueDocExpose = string | { name: string; desc?: string };

export type CatalogVueDoc = {
    pageId: string;
    tag?: string;
    script?: string;
    template?: string;
    hint?: string;
    steps?: CatalogVueDocStep[];
    props?: CatalogVueDocProp[];
    /** 連携先コンポーネントの props（SearchBox + Tree 等） */
    relatedProps?: CatalogVueDocRelatedProp[];
    events?: CatalogVueDocEvent[];
    expose?: CatalogVueDocExpose[];
};
