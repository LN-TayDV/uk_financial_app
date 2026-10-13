<template>
    <screen-template screen-id="ORD002B" :title="t('ORD002B_1')">
        <div class="ord002b-overlay" role="dialog" aria-modal="true" :aria-label="t('ORD002B_ARIA_MODAL')">
            <div class="ord002b-modal">
                <!-- Header -->
                <div class="ord002b-modal__header">
                    <h2 class="ord002b-modal__title">{{ t('ORD002B_2') }}</h2>
                    <button class="ord002b-modal__close" type="button" :aria-label="t('ORD002B_20')" @click="closeModal">&times;</button>
                </div>

                <!-- Body -->
                <div class="ord002b-modal__body">
                    <form class="ord002b-form" @submit.prevent="submitOrder">
                        <!-- Side -->
                        <div class="form-group">
                            <label class="form-label">{{ t('ORD002B_3') }}</label>
                            <div class="radio-group">
                                <label
                                    class="radio-option radio-option--buy"
                                    :class="{ selected: currentSide === 'BUY' }"
                                >
                                    <input type="radio" name="side" value="BUY" :checked="currentSide === 'BUY'" @change="selectSide('BUY')" />
                                    <span class="radio-option__label">{{ t('ORD002B_4') }}</span>
                                </label>
                                <label
                                    class="radio-option radio-option--sell"
                                    :class="{ selected: currentSide === 'SELL' }"
                                >
                                    <input type="radio" name="side" value="SELL" :checked="currentSide === 'SELL'" @change="selectSide('SELL')" />
                                    <span class="radio-option__label">{{ t('ORD002B_5') }}</span>
                                </label>
                            </div>
                        </div>

                        <!-- Symbol -->
                        <div class="form-group">
                            <label class="form-label" for="symbolInput">
                                {{ t('ORD002B_6') }}<span class="required">*</span>
                            </label>
                            <div class="autocomplete">
                                <input
                                    id="symbolInput"
                                    class="form-input"
                                    type="text"
                                    v-model="symbolInput"
                                    :placeholder="t('ORD002B_6a')"
                                    @input="onSymbolInput"
                                />
                                <div class="autocomplete__dropdown" :class="{ active: dropdownOpen }">
                                    <div
                                        v-for="stock in filteredStocks"
                                        :key="stock.symbol"
                                        class="autocomplete__item"
                                        @click="selectSymbol(stock)"
                                    >
                                        <div>
                                            <span class="autocomplete__item__symbol">{{ stock.symbol }}</span>
                                            &nbsp;<span class="autocomplete__item__name">{{ stock.name }}</span>
                                        </div>
                                        <span class="autocomplete__item__price">{{ stock.price.toLocaleString() }} {{ t('ORD002B_14a') }}</span>
                                    </div>
                                </div>
                            </div>

                            <!-- Stock general-info -->
                            <div class="stock-info" :class="{ visible: selectedStock }" id="stockInfo">
                                <div class="stock-info__item">
                                    <span class="stock-info__label">{{ t('ORD002B_7') }}</span>
                                    <span class="stock-info__value" id="stockPrice">{{ selectedStock?.price.toLocaleString() }} {{ t('ORD002B_14a') }}</span>
                                </div>
                                <div class="stock-info__item">
                                    <span class="stock-info__label">{{ t('ORD002B_8') }}</span>
                                    <span
                                        class="stock-info__change"
                                        :class="selectedStock && selectedStock.change.startsWith('+') ? 'stock-info__change--up' : 'stock-info__change--down'"
                                        id="stockChange"
                                    >{{ selectedStock?.change }}</span>
                                </div>
                            </div>
                        </div>

                        <!-- Order Type -->
                        <div class="form-group">
                            <label class="form-label">{{ t('ORD002B_10') }}</label>
                            <div class="order-type-group">
                                <label class="order-type-option" :class="{ selected: currentOrderType === 'MARKET' }">
                                    <input type="radio" name="orderType" value="MARKET" :checked="currentOrderType === 'MARKET'" @change="selectOrderType('MARKET')" />
                                    {{ t('ORD002B_11') }}
                                </label>
                                <label class="order-type-option" :class="{ selected: currentOrderType === 'LIMIT' }">
                                    <input type="radio" name="orderType" value="LIMIT" :checked="currentOrderType === 'LIMIT'" @change="selectOrderType('LIMIT')" />
                                    {{ t('ORD002B_12') }}
                                </label>
                            </div>
                        </div>

                        <!-- Quantity -->
                        <div class="form-group">
                            <label class="form-label" for="quantityInput">
                                {{ t('ORD002B_13') }}<span class="required">*</span>
                            </label>
                            <div class="input-with-suffix">
                                <input
                                    id="quantityInput"
                                    class="form-input"
                                    type="number"
                                    min="0"
                                    :placeholder="t('ORD002B_13a')"
                                    v-model.number="quantity"
                                    @input="onQuantityChange"
                                />
                                <span class="input-suffix">{{ t('ORD002B_13b') }}</span>
                            </div>
                        </div>

                        <!-- Price (LIMIT only) -->
                        <div class="form-group price-group" :class="{ visible: currentOrderType === 'LIMIT' }" id="priceGroup">
                            <label class="form-label" for="priceInput">
                                {{ t('ORD002B_14') }}<span class="required">*</span>
                            </label>
                            <div class="input-with-suffix">
                                <input
                                    id="priceInput"
                                    class="form-input"
                                    type="number"
                                    min="0"
                                    :placeholder="t('ORD002B_13a')"
                                    v-model.number="price"
                                    @input="onPriceChange"
                                />
                                <span class="input-suffix">{{ t('ORD002B_14a') }}</span>
                            </div>
                        </div>

                        <!-- Portfolio -->
                        <div class="form-group">
                            <label class="form-label" for="portfolioSelect">{{ t('ORD002B_15') }}</label>
                            <select id="portfolioSelect" class="form-input" v-model="portfolio">
                                <option value="">{{ t('ORD002B_15a') }}</option>
                                <option v-for="p in portfolios" :key="p.value" :value="p.value">{{ t(p.labelKey) }}</option>
                            </select>
                        </div>

                        <!-- Error -->
                        <div v-if="errorMessage" class="error-message" role="alert">{{ errorMessage }}</div>
                    </form>

                    <!-- Summary -->
                    <aside class="summary-section">
                        <h3 class="summary-title">{{ t('ORD002B_19') }}</h3>
                        <div class="summary-row">
                            <span class="summary-row__label">{{ t('ORD002B_16') }}</span>
                            <span class="summary-row__value" id="summaryQty">{{ summaryQty }}</span>
                        </div>
                        <div class="summary-row">
                            <span class="summary-row__label">{{ t('ORD002B_17') }}</span>
                            <span class="summary-row__value" id="summaryPrice">{{ summaryPrice }}</span>
                        </div>
                        <div class="summary-row">
                            <span class="summary-row__label">{{ t('ORD002B_18') }}</span>
                            <span class="summary-row__value" id="summaryFee">{{ summaryFee }}</span>
                        </div>
                        <div class="summary-row summary-row__total">
                            <span class="summary-row__label">{{ t('ORD002B_19') }}</span>
                            <span class="summary-row__value" id="summaryTotal">{{ summaryTotal }}</span>
                        </div>
                    </aside>
                </div>

                <!-- Footer -->
                <div class="modal__footer">
                    <button type="button" class="btn btn--outline" @click="closeModal">{{ t('ORD002B_20') }}</button>
                    <button
                        type="button"
                        class="btn"
                        :class="submitClass"
                        id="submitBtn"
                        :disabled="screenState === 'SUBMITTING'"
                        @click="submitOrder"
                    >
                        <span v-if="screenState === 'SUBMITTING'" class="ord002b-spinner"></span>
                        <span>{{ submitLabel }}</span>
                    </button>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    currentSide,
    currentOrderType,
    selectedStock,
    symbolInput,
    dropdownOpen,
    quantity,
    price,
    portfolio,
    errorMessage,
    screenState,
    submitClass,
    submitLabel,
    summaryQty,
    summaryPrice,
    summaryFee,
    summaryTotal,
    filteredStocks,
    portfolios,
    selectSide,
    selectOrderType,
    onSymbolInput,
    selectSymbol,
    onQuantityChange,
    onPriceChange,
    submitOrder,
    closeModal,
} from './ord002b.vm'
</script>

<style scoped src="./ord002b.style.css"></style>
