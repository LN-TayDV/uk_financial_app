/** base.web time.ParseResult */

export abstract class ParseResult {
    success: boolean;

    constructor(success: boolean) {
        this.success = success;
    }

    abstract format(): string;

    abstract toValue(): any;

    abstract getMsg(): string;
}
