/**
 * Biến môi trường Node dùng bởi scripts / Vite config.
 * Node.js environment variables used by configuration scripts.
 */
declare namespace NodeJS {
    interface ProcessEnv {
        /** Module màn hình đang build/dev — vd: `ffr/001` (run-vite → vite-screen-config) */
        SCREEN_MODULE?: string;
    }
}
