/**
 * Biáº¿n mÃ´i trÆ°á»ng Node dÃ¹ng bá»Ÿi scripts / Vite config.
 * Node.js environment variables used by configuration scripts.
 */
declare namespace NodeJS {
    interface ProcessEnv {
        /** Module mÃ n hÃ¬nh Ä‘ang build/dev â€” vd: `ffr/001` (run-vite â†’ vite-screen-config) */
        SCREEN_MODULE?: string;
    }
}
