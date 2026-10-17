import {defineConfig} from 'vitest/config'
import path from 'path'

export default defineConfig({
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
            '#': path.resolve(__dirname, './src/types')
        }
    },
    test: {
        environment: 'happy-dom',
        globals: true,
        include: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'src/**/*.test.vue'],
        deps: {
            inline: ['@vue/test-utils', 'happy-dom']
        }
    }
})
