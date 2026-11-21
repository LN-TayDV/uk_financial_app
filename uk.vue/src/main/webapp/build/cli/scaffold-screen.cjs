/**
 * Scaffold mÃ n hÃ¬nh â€” index.vue + *.vm.ts + *.style.css
 */
const fs = require('fs');
const path = require('path');
const { generateScreenBeanIdTypes, screenIdFromPathJs } = require('../codegen/generate-screen-vm-types.cjs');

const modulePath = process.argv[2];
const screenId = process.argv[3];

if (!modulePath || !screenId) {
    console.error('Usage: node build/cli/scaffold-screen.cjs <modulePath> <screenId>');
    process.exit(1);
}

const webappRoot = path.resolve(__dirname, '..', '..', '..');
const moduleKey = modulePath.replace(/\\/g, '/').replace(/\//g, '');
const classPrefix = moduleKey.charAt(0).toUpperCase() + moduleKey.slice(1);
const screenClass = `${classPrefix}${screenId.toUpperCase()}`;
const screenDir = path.join(webappRoot, 'view', ...modulePath.split('/'), screenId);
const baseName = `${moduleKey}.${screenId}`;
const screenPath = `${modulePath}/${screenId}`;
const screenTitle = `${moduleKey.toUpperCase()} ${screenId.toUpperCase()}`;
const beanScreenId = screenIdFromPathJs(screenPath);

const files = {
    [`${baseName}.vm.ts`]: `/**
 * ${screenTitle}
 */
import { Bean, defineScreenRegistration, ScreenModel } from '@common/screen';

const ${beanScreenId}_REG = defineScreenRegistration({
    path: '${screenPath}',
    layout: { screenTitle: '${screenTitle}' },
});

@Bean(${beanScreenId}_REG)
export class ${screenClass} extends ScreenModel {
    init(): void {
        // init state / constraints
    }

    mount(): void {
        // API / grid after DOM
    }

    destroy(): void {
        // cleanup
    }
}
`,
    'index.vue': `<script setup lang="ts">
const vm = getModel('${beanScreenId}');
</script>

<template>
    <app-page-layout title="${screenTitle}" subtitle="Screen">
        <div class="screen-body">
            <!-- bind vm.* -->
        </div>
    </app-page-layout>
</template>

<style src="./${baseName}.style.css"></style>
`,
    [`${baseName}.style.css`]: `.screen-body {
    padding: 16px;
}
`,
};

fs.mkdirSync(screenDir, { recursive: true });

for (const [fileName, content] of Object.entries(files)) {
    const outPath = path.join(screenDir, fileName);
    if (fs.existsSync(outPath)) {
        console.error('already exists:', outPath);
        process.exit(1);
    }
    fs.writeFileSync(outPath, content, 'utf8');
    console.log('wrote', outPath);
}

generateScreenBeanIdTypes();

console.log('');
console.log('Screen folder (MVVM golden pattern â€” see runtime/docs/MVVM.md):');
console.log(`  index.vue           â†’ getModel('${beanScreenId}') â€” codegen injects import + setupView()`);
console.log(`  ${baseName}.vm.ts   â†’ @Bean + ScreenModel (screenId auto: ${beanScreenId})`);
console.log(`  ${baseName}.style.css`);
console.log(`Dev: npm run uk -- screen dev ${screenPath}`);

