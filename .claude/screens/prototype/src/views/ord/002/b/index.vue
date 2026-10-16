<template>
    <screen-template :title="t('ORD002B_1')" screen-id="ORD002B">
        <div :aria-label="t('ORD002B_ARIA_MODAL')" aria-modal="true" class="ord002b-overlay" role="dialog">
            <div class="ord002b-modal">
                <!-- Header -->
                <div class="ord002b-modal__header">
                    <h2 class="ord002b-modal__title">{{ t('ORD002B_2') }}</h2>
                    <button :aria-label="t('ORD002B_20')" class="ord002b-modal__close" type="button"
                            @click="onClose">&times;
                    </button>
                </div>

                <!-- Body -->
                <div class="ord002b-modal__body">
                    <form class="ord002b-form" @submit.prevent="submitOrder">
                        <!-- Side -->
                        <div class="form-group">
                            <label class="form-label">{{ t('ORD002B_3') }}</label>
                            <div class="radio-group">
                                <label
                                    :class="{ selected: currentSide === 'BUY' }"
                                    class="radio-option radio-option--buy"
                                >
                                    <input :checked="currentSide === 'BUY'" name="side" type="radio" value="BUY"
                                           @change="selectSide('BUY')"/>
                                    <span class="radio-option__label">{{ t('ORD002B_4') }}</span>
                                </label>
                                <label
                                    :class="{ selected: currentSide === 'SELL' }"
                                    class="radio-option radio-option--sell"
                                >
                                    <input :checked="currentSide === 'SELL'" name="side" type="radio" value="SELL"
                                           @change="selectSide('SELL')"/>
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
                                    v-model="symbolInput"
                                    :placeholder="t('ORD002B_6a')"
                                    class="form-input"
                                    type="text"
                                    @input="onSymbolInput"
                                />
                                <div :class="{ active: dropdownOpen }" class="autocomplete__dropdown">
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
                                        <span class="autocomplete__item__price">{{
                                                stock.price.toLocaleString()
                                            }} {{ t('ORD002B_14a') }}</span>
                                    </div>
                                </div>
                            </div>

                            <!-- Stock general-info -->
                            <div id="stockInfo" :class="{ visible: selectedStock }" class="stock-info">
                                <div class="stock-info__item">
                                    <span class="stock-info__label">{{ t('ORD002B_7') }}</span>
                                    <span id="stockPrice" class="stock-info__value">{{
                                            selectedStock?.price.toLocaleString()
                                        }} {{ t('ORD002B_14a') }}</span>
                                </div>
                                <div class="stock-info__item">
                                    <span class="stock-info__label">{{ t('ORD002B_8') }}</span>
                                    <span
                                        id="stockChange"
                                        :class="selectedStock && selectedStock.change.startsWith('+') ? 'stock-info__change--up' : 'stock-info__change--down'"
                                        class="stock-info__change"
                                    >{{ selectedStock?.change }}</span>
                                </div>
                            </div>
                        </div>

                        <!-- Order Type -->
                        <div class="form-group">
                            <label class="form-label">{{ t('ORD002B_10') }}</label>
                            <div class="order-type-group">
                                <label :class="{ selected: currentOrderType === 'MARKET' }" class="order-type-option">
                                    <input :checked="currentOrderType === 'MARKET'" name="orderType" type="radio"
                                           value="MARKET"
                                           @change="selectOrderType('MARKET')"/>
                                    {{ t('ORD002B_11') }}
                                </label>
                                <label :class="{ selected: currentOrderType === 'LIMIT' }" class="order-type-option">
                                    <input :checked="currentOrderType === 'LIMIT'" name="orderType" type="radio"
                                           value="LIMIT" @change="selectOrderType('LIMIT')"/>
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
                                    v-model.number="quantity"
                                    :placeholder="t('ORD002B_13a')"
                                    class="form-input"
                                    min="0"
                                    type="number"
                                    @input="onQuantityChange"
                                />
                                <span class="input-suffix">{{ t('ORD002B_13b') }}</span>
                            </div>
                        </div>

                        <!-- Price (LIMIT only) -->
                        <div id="priceGroup" :class="{ visible: currentOrderType === 'LIMIT' }"
                             class="form-group price-group">
                            <label class="form-label" for="priceInput">
                                {{ t('ORD002B_14') }}<span class="required">*</span>
                            </label>
                            <div class="input-with-suffix">
                                <input
                                    id="priceInput"
                                    v-model.number="price"
                                    :placeholder="t('ORD002B_13a')"
                                    class="form-input"
                                    min="0"
                                    type="number"
                                    @input="onPriceChange"
                                />
                                <span class="input-suffix">{{ t('ORD002B_14a') }}</span>
                            </div>
                        </div>

                        <!-- Portfolio -->
                        <div class="form-group">
                            <label class="form-label" for="portfolioSelect">{{ t('ORD002B_15') }}</label>
                            <select id="portfolioSelect" v-model="portfolio" class="form-input">
                                <option value="">{{ t('ORD002B_15a') }}</option>
                                <option v-for="p in portfolios" :key="p.value" :value="p.value">{{
                                        t(p.labelKey)
                                    }}
                                </option>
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
                            <span id="summaryQty" class="summary-row__value">{{ summaryQty }}</span>
                        </div>
                        <div class="summary-row">
                            <span class="summary-row__label">{{ t('ORD002B_17') }}</span>
                            <span id="summaryPrice" class="summary-row__value">{{ summaryPrice }}</span>
                        </div>
                        <div class="summary-row">
                            <span class="summary-row__label">{{ t('ORD002B_18') }}</span>
                            <span id="summaryFee" class="summary-row__value">{{ summaryFee }}</span>
                        </div>
                        <div class="summary-row summary-row__total">
                            <span class="summary-row__label">{{ t('ORD002B_19') }}</span>
                            <span id="summaryTotal" class="summary-row__value">{{ summaryTotal }}</span>
                        </div>
                    </aside>
                </div>

                <!-- Footer -->
                <div class="modal__footer">
                    <button class="btn btn--outline" type="button" @click="onClose">{{ t('ORD002B_20') }}</button>
                    <button
                        id="submitBtn"
                        :class="submitClass"
                        :disabled="screenState === 'SUBMITTING'"
                        class="btn"
                        type="button"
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
import {useRouter} from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    closeModal,
    currentOrderType,
    currentSide,
    dropdownOpen,
    errorMessage,
    filteredStocks,
    onPriceChange,
    onQuantityChange,
    onSymbolInput,
    portfolio,
    portfolios,
    price,
    quantity,
    screenState,
    selectedStock,
    selectOrderType,
    selectSide,
    selectSymbol,
    submitClass,
    submitLabel,
    submitOrder,
    summaryFee,
    summaryPrice,
    summaryQty,
    summaryTotal,
    symbolInput,
    t,
} from './ord002b.vm'

const router = useRouter()

function onClose() {
    closeModal()
    // After form reset, return to order list
    router.push({name: 'ORD001A'})
}
</script>

<style scoped src="./ord002b.style.css"></style>
