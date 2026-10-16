// MOCK DATA - Searchable stocks for order entry autocomplete
// Source: ORD-002B (Order Create Form - symbol autocomplete)
//
// This is a minimal subset of Security fields used by the symbol autocomplete
// in the order create form. For a full security list (with market cap, P/E,
// etc.), use `securitiesSearchMock` from `./search`.

export interface SearchableStock {
    symbol: string
    name: string
    price: number
    change: string
}

export const searchableStocksMock: SearchableStock[] = [
    {symbol: 'VNM', name: 'Vinamilk', price: 85000, change: '+0.59%'},
    {symbol: 'FPT', name: 'FPT Corporation', price: 125000, change: '+1.2%'},
    {symbol: 'VPB', name: 'VPBank', price: 45000, change: '-0.3%'},
    {symbol: 'VIC', name: 'Vingroup', price: 42000, change: '+0.5%'},
    {symbol: 'TCB', name: 'Techcombank', price: 35000, change: '+1.8%'},
    {symbol: 'CTG', name: 'VietinBank', price: 28000, change: '-0.2%'},
    {symbol: 'HPG', name: 'Hoa Phat Group', price: 28000, change: '-1.75%'},
    {symbol: 'MWG', name: 'Mobile World', price: 62000, change: '+1.97%'},
    {symbol: 'SSI', name: 'SSI Securities', price: 48000, change: '+1.69%'},
    {symbol: 'VRE', name: 'Vincom Retail', price: 35000, change: '+1.45%'},
]
