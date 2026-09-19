# HOME Context - API Specification

---

## HOM001 - Home Dashboard

### GET /api/home/summary
Lấy tổng quan dashboard

**Response:**
```json
{
  "totalPortfolioValue": 150000000,
  "totalGainLoss": 15000000,
  "totalGainLossPercent": 11.11,
  "todayChange": 500000,
  "todayChangePercent": 0.33,
  "positionCount": 12,
  "orderCount": 45,
  "pendingOrderCount": 2
}
```

### GET /api/home/quick-actions
Lấy danh sách thao tác nhanh

**Response:**
```json
{
  "actions": [
    { "id": "1", "type": "BUY", "label": "Mua", "icon": "plus", "route": "/orders/buy" },
    { "id": "2", "type": "SELL", "label": "Bán", "icon": "minus", "route": "/orders/sell" },
    { "id": "3", "type": "DEPOSIT", "label": "Nạp tiền", "icon": "arrow-down", "route": "/accounts/deposit" },
    { "id": "4", "type": "WITHDRAW", "label": "Rút tiền", "icon": "arrow-up", "route": "/accounts/withdraw" }
  ]
}
```

### GET /api/home/activities
Lấy hoạt động gần đây

**Query Params:**
- `limit`: number (default: 10)

**Response:**
```json
{
  "activities": [
    {
      "id": "act-001",
      "type": "ORDER",
      "title": "Mua VNM",
      "description": "Mua 100 cổ phiếu VNM",
      "amount": 8500000,
      "currency": "VND",
      "timestamp": "2026-09-19T10:30:00Z",
      "status": "FILLED"
    }
  ]
}
```

### GET /api/home/alerts
Lấy thông báo

**Response:**
```json
{
  "alerts": [
    {
      "id": "alert-001",
      "type": "INFO",
      "title": "Cổ tức",
      "message": "VNM sẽ chi trả cổ tức ngày 25/09",
      "actionUrl": "/securities/VNM",
      "isRead": false
    }
  ]
}
```

### PUT /api/home/alerts/{id}/read
Đánh dấu đã đọc

---

## HOM002 - Quick Trade Modal

### POST /api/orders/quick
Tạo lệnh nhanh từ modal

**Request:**
```json
{
  "type": "BUY",
  "securityId": "VNM",
  "quantity": 100,
  "price": 85000,
  "orderType": "MARKET"
}
```

### GET /api/securities/search
Tìm kiếm chứng khoán cho quick trade

**Query Params:**
- `q`: string (search query)

**Response:**
```json
{
  "securities": [
    { "id": "VNM", "symbol": "VNM", "name": "Vinamilk", "price": 85000 }
  ]
}
```
