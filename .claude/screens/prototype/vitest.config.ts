import {defineConfig} from 'vitest/config'
import path from 'path'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
            '#': path.resolve(__dirname, './src/types')
        }
    },
    plugins: [vue()],
    test: {
        environment: 'happy-dom',
        globals: true,
        include: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'src/**/*.test.vue'],
        deps: {
            inline: ['@vue/test-utils', 'happy-dom']
        }
    }
})
