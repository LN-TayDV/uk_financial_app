/** Felica â€” port tá»« base.web */

/* eslint-disable */
// @ts-nocheck â€” táº§ng port legacy. Dá»± kiáº¿n tÃ¡ch dáº§n sang ES module.

declare const nts: any;
declare const _: any;
declare const $: any;
declare const ko: any;
declare const moment: any;
declare const __viewContext: any;
declare const toBeResource: any;
declare const uk: any;
declare const cookie: any;
declare const text: any;
declare const util: any;
declare const time: any;
declare const ntsNumber: any;

module nts.uk.devices {
    const WS_URI = "ws://127.0.0.1:18080/pasori/";

    let instance: Felica | null = null;
    let callback: CALL_BACK | null = null;

    export type COMMAND = 'open' | 'close' | 'status' | 'connect' | 'disconnect' | 'read';
    export type CALL_BACK = (command: COMMAND, status: boolean | undefined, cardNo: string | undefined) => void;

    type W_COMMAND = 'S' | 'C' | 'D' | 'R';

    interface SocketData {
        Category: string;
        Command: W_COMMAND;
        CardNo: string;
        ReaderConnected: boolean;
    }

    class Felica {
        private socket!: WebSocket;

        constructor(once: boolean = true) {
            const fc = this;

            // create socket for connect to c# app
            fc.socket = new WebSocket(WS_URI);

            fc.socket.onopen = function $open(evt: Event) {
                if (callback) {
                    callback('open', undefined, undefined);
                }
            };

            fc.socket.onclose = function $close(evt: Event) {
                if (callback) {
                    callback('close', undefined, undefined);
                }
            };

            fc.socket.onmessage = function $message(evt: MessageEvent) {
                const json: SocketData = JSON.parse(evt.data);

                if (!callback || json.Category.toUpperCase() !== "FELICA") {
                    return;
                }

                // if message pass (send from felica app)
                switch (json.Command) {
                    case 'S':
                        callback('status', json.ReaderConnected, undefined);
                        break;
                    case 'C':
                        callback('connect', undefined, undefined);
                        break;
                    case 'D':
                        callback('disconnect', undefined, undefined);
                        break;
                    case 'R':
                        if (once) {
                            fc.socket.close();
                        }

                        callback('read', undefined, json.CardNo);
                        break;
                }
            };
        }

        public status() {
            const f = this;

            return f.socket.OPEN;
        }

        public close() {
            const f = this;

            if (f.status()) {
                f.socket.close();
            }
        }

        public sendMessage(connect: string) {
            let command = connect == "connect" ? "C" : "D";

            const send = {
                "category": "FeliCa",
                "command": command,
            };

            const send_str = JSON.stringify(send);

            this.socket.send(send_str);
        }
    }

    // export only create method for Felica class
    export function felica(cb: CALL_BACK, once: boolean = true) {
        // if reconnect, close old connect
        if (instance && instance.status()) {
            instance.close();
        }

        // register callback function
        callback = cb;

        // create new instance (and new socket connection)
        return instance = new Felica(once);
    }
}

/** DÃ¹ng cho isolatedModules â€” file lÆ°u trá»¯ legacy */
export {};