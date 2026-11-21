/** base.web nts.uk.request.QueryString */

export class QueryString {
    items: Record<string, string> = {};

    static parseUrl(url: string): QueryString {
        const instance = new QueryString();
        const queryString = url.split('?')[1];
        if (queryString) {
            for (const entry of queryString.split('&')) {
                const [k, v] = entry.split('=');
                if (k) instance.set(k, v ?? '');
            }
        }
        return instance;
    }

    static build(entriesObj: Record<string, any>): QueryString {
        const instance = new QueryString();
        for (const key of Object.keys(entriesObj)) {
            instance.set(key, String(entriesObj[key] ?? ''));
        }
        return instance;
    }

    get(key: string): string | undefined {
        return this.items[key];
    }

    set(key: string, value: any): void {
        if (!key) return;
        this.items[key] = String(value ?? '');
    }

    remove(key: string): void {
        delete this.items[key];
    }

    mergeFrom(other: QueryString): void {
        Object.assign(this.items, other.items);
    }

    count(): number {
        return Object.keys(this.items).length;
    }

    hasItems(): boolean {
        return this.count() !== 0;
    }

    serialize(): string {
        return Object.keys(this.items)
            .map((key) => `${key}=${this.items[key]}`)
            .join('&');
    }
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_request_query_string = {
    QueryString,
} as const;
