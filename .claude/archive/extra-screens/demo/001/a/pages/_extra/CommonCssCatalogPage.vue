<script lang="ts" setup>
/** sample/commoncss/* — Vue component + shared CSS classes */
defineOptions({name: 'CommonCssCatalogPage'});

const longLabel = 'Long label string that shows ellipsis — sample text for overflow check';
const iconIds = [1, 2, 3, 4, 5, 6];
</script>

<template>
    <div class="catalog-page-body demo-common-css">
        <h2>CSS dùng chung</h2>
        <p class="hint">HTML mẫu cũ chưa port. Kết hợp component Vue + class CSS theme sẵn có.</p>

        <section id="css-flex" class="demo-block demo-anchor">
            <h3>Bố cục Flex cố định</h3>
            <div class="demo-css-flex-row cf">
                <div class="demo-css-flex-side">fixedwidth 120px</div>
                <div class="demo-css-flex-main">Flexible area (flex-grow)</div>
            </div>
        </section>

        <section id="css-helper" class="demo-block demo-anchor">
            <h3>Class tiện ích</h3>
            <p class="hint">Tương đương <code>.text-center</code> / <code>.pull-right</code></p>
            <div class="demo-css-helper-box text-center">Center-aligned text</div>
            <button class="demo-btn pull-right" type="button">Right-aligned button</button>
        </section>

        <section id="css-clearfix" class="demo-block demo-anchor">
            <h3>Clearfix</h3>
            <div class="cf demo-css-clearfix">
                <span class="demo-css-float-left">float left</span>
                <span class="demo-css-float-right">float right</span>
            </div>
        </section>

        <section id="css-color" class="demo-block demo-anchor">
            <h3>Màu</h3>
            <span class="demo-css-color-sample demo-css-color-primary">primary</span>
            <span class="demo-css-color-sample demo-css-color-danger">danger</span>
            <span class="demo-css-color-sample demo-css-color-muted">muted</span>
        </section>

        <section id="css-icon" class="demo-block demo-anchor">
            <h3>Icon</h3>
            <div class="demo-row">
                <nts-icon v-for="id in iconIds" :key="id" :height="24" :no="id" :width="24"/>
            </div>
        </section>

        <section id="css-valign" class="demo-block demo-anchor">
            <h3>Căn dọc</h3>
            <div class="demo-css-valign-row">
                <nts-form-label text="Nhãn"/>
                <nts-text-editor model-value="middle" readonly/>
            </div>
        </section>

        <section id="css-label" class="demo-block demo-anchor">
            <h3>Nhãn</h3>
            <nts-form-label text="Nhãn form"/>
            <nts-form-label required text="Bắt buộc"/>
        </section>

        <section id="css-limited-label" class="demo-block demo-anchor">
            <h3>LimitedLabel</h3>
            <p :title="longLabel" class="limited-label">{{ longLabel }}</p>
            <p :title="longLabel" class="limited-label-view">{{ longLabel }}</p>
        </section>

        <section id="css-caret" class="demo-block demo-anchor">
            <h3>Caret</h3>
            <span class="caret demo-css-caret-down"/>
            <span class="caret caret-up demo-css-caret-up"/>
        </section>
    </div>
</template>

<style scoped>
.demo-css-flex-row {
    display: flex;
    gap: 8px;
    max-width: 420px;
}

.demo-css-flex-side {
    flex: 0 0 120px;
    padding: 8px;
    background: #eef3ff;
}

.demo-css-flex-main {
    flex: 1 1 auto;
    padding: 8px;
    background: #f5f5f5;
}

.demo-css-helper-box {
    border: 1px solid #ddd;
    padding: 8px;
    margin-bottom: 8px;
}

.demo-css-float-left {
    float: left;
    padding: 4px 8px;
    background: #eef3ff;
}

.demo-css-float-right {
    float: right;
    padding: 4px 8px;
    background: #ffecec;
}

.demo-css-clearfix {
    border: 1px dashed #ccc;
    padding: 8px;
}

.demo-css-color-sample {
    display: inline-block;
    margin-right: 8px;
    padding: 4px 10px;
    border-radius: 2px;
}

.demo-css-color-primary {
    color: #1a73e8;
    background: #e8f0fe;
}

.demo-css-color-danger {
    color: #c5221f;
    background: #fce8e6;
}

.demo-css-color-muted {
    color: #666;
    background: #f1f1f1;
}

.demo-css-valign-row {
    display: flex;
    align-items: center;
    gap: 8px;
}

.demo-css-caret-down,
.demo-css-caret-up {
    margin-right: 12px;
}
</style>
