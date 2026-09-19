# SECURITIES Context - API Specification

---

## SEC001 - Security Search

### GET /api/securities
Tìm kiếm chứng khoán

**Query Params:**
- `q`: string (search query)
- `exchange`: string (optional)
- `sector`: string (optional)
- `assetClass`: string (optional)
- `page`: number (default: 1)
- `limit`: number (default: 20)

**Response:**
```json
{
  "securities": [
    {
      "id": "VNM",
      "symbol": "VNM",
      "name": "Vinamilk",
      "exchange": "HNX",
      "sector": "Dairy",
      "currentPrice": 85000,
      "dayChange": 500,
      "dayChangePercent": 0.59,
      "volume": 2500000
    }
  ],
  "totalCount": 150,
  "page": 1,
  "limit": 20
}
```

### GET /api/securities/:id
Lấy chi tiết chứng khoán

**Response:**
```json
{
  "id": "VNM",
  "symbol": "VNM",
  "name": "Vinamilk",
  "exchange": "HNX",
  "sector": "Dairy",
  "assetClass": "STOCK",
  "currentPrice": 85000,
  "dayChange": 500,
  "dayChangePercent": 0.59,
  "open": 84500,
  "high": 85500,
  "low": 84200,
  "volume": 2500000,
  "marketCap": 15000000000000,
  "pe": 18.5,
  "eps": 4595,
  "dividendYield": 3.5
}
```

---

## SEC002 - Security Detail

### GET /api/securities/:id/price-history
Lấy lịch sử giá

**Query Params:**
- `period`: day | week | month | 3months | 6months | year | all
- `interval`: daily | weekly | monthly

**Response:**
```json
{
  "securityId": "VNM",
  "period": "month",
  "interval": "daily",
  "data": [
    {
      "date": "2026-09-19",
      "open": 84500,
      "high": 85500,
      "low": 84200,
      "close": 85000,
      "volume": 2500000,
      "adjustedClose": 85000
    }
  ]
}
```

### GET /api/securities/:id/corporate-actions
Lấy corporate actions

**Response:**
```json
{
  "corporateActions": [
    {
      "id": "ca-001",
      "type": "DIVIDEND",
      "effectiveDate": "2026-09-25",
      "description": "Cổ tức Q2/2026",
      "amount": 1500
    }
  ]
}
```

---

## SEC003 - Watchlist

### GET /api/watchlist
Lấy danh sách theo dõi

### POST /api/watchlist
Thêm vào watchlist

### DELETE /api/watchlist/:securityId
Xóa khỏi watchlist

---

## SEC004 - Exchanges & Sectors

### GET /api/exchanges
Lấy danh sách sàn

### GET /api/sectors
Lấy danh sách ngành

### GET /api/asset-classes
Lấy danh sách loại tài sản
