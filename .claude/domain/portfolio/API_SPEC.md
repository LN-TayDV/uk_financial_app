# PORTFOLIO Context - API Specification

---

## PFL001 - Portfolio List

### GET /api/portfolios
Lấy danh sách danh mục

**Response:**
```json
{
  "portfolios": [
    {
      "id": "pfl-001",
      "name": "Danh mục chính",
      "currency": "VND",
      "totalValue": 150000000,
      "totalGainLoss": 15000000,
      "totalGainLossPercent": 11.11,
      "positionCount": 12,
      "status": "ACTIVE",
      "createdAt": "2025-01-01"
    }
  ],
  "totalCount": 1
}
```

### GET /api/portfolios/:id
Lấy chi tiết danh mục

**Response:**
```json
{
  "id": "pfl-001",
  "name": "Danh mục chính",
  "description": "Danh mục đầu tư dài hạn",
  "currency": "VND",
  "totalValue": 150000000,
  "totalCost": 135000000,
  "totalGainLoss": 15000000,
  "totalGainLossPercent": 11.11,
  "dayChange": 500000,
  "dayChangePercent": 0.33,
  "positionCount": 12,
  "status": "ACTIVE",
  "targetAllocationId": "ta-001",
  "createdAt": "2025-01-01",
  "updatedAt": "2025-09-19"
}
```

### GET /api/portfolios/:id/positions
Lấy danh sách vị thế

**Response:**
```json
{
  "positions": [
    {
      "id": "pos-001",
      "securityId": "VNM",
      "securityName": "Vinamilk",
      "quantity": 100,
      "averageCost": 80000,
      "currentPrice": 85000,
      "marketValue": 8500000,
      "unrealizedGainLoss": 500000,
      "unrealizedGainLossPercent": 6.25,
      "weight": 5.67
    }
  ]
}
```

### GET /api/portfolios/:id/performance
Lấy hiệu suất danh mục

**Query Params:**
- `period`: day | week | month | year | all

**Response:**
```json
{
  "period": "month",
  "totalReturn": 5.5,
  "totalReturnAmount": 7500000,
  "dayReturn": 0.33,
  "weekReturn": 1.2,
  "monthReturn": 5.5,
  "yearReturn": 12.5,
  "sinceInception": 11.11
}
```

---

## PFL002 - Create Portfolio

### POST /api/portfolios
Tạo danh mục mới

**Request:**
```json
{
  "name": "Danh mục mới",
  "description": "Mô tả danh mục",
  "currency": "VND"
}
```

**Response:**
```json
{
  "id": "pfl-002",
  "name": "Danh mục mới",
  "status": "ACTIVE",
  "createdAt": "2025-09-19"
}
```

### PUT /api/portfolios/:id
Cập nhật danh mục

### DELETE /api/portfolios/:id
Xóa danh mục

---

## PFL003 - Target Allocation

### GET /api/portfolios/:id/allocation
Lấy target allocation

**Response:**
```json
{
  "id": "ta-001",
  "portfolioId": "pfl-001",
  "name": "Mặc định",
  "items": [
    {
      "securityId": "VNM",
      "securityName": "Vinamilk",
      "percentage": 30,
      "minPercentage": 25,
      "maxPercentage": 35
    },
    {
      "securityId": "FPT",
      "securityName": "FPT",
      "percentage": 20,
      "minPercentage": 15,
      "maxPercentage": 25
    }
  ],
  "totalPercentage": 100
}
```

### PUT /api/portfolios/:id/allocation
Cập nhật target allocation

**Request:**
```json
{
  "name": "Mặc định",
  "items": [
    { "securityId": "VNM", "percentage": 30 },
    { "securityId": "FPT", "percentage": 20 },
    { "securityId": "VPB", "percentage": 25 },
    { "securityId": "SSI", "percentage": 25 }
  ]
}
```

### GET /api/portfolios/:id/drift
Lấy báo cáo drift

**Response:**
```json
{
  "portfolioId": "pfl-001",
  "totalDrift": 5.5,
  "needsRebalancing": true,
  "items": [
    {
      "securityId": "VNM",
      "currentPercentage": 35,
      "targetPercentage": 30,
      "drift": 5
    }
  ],
  "recommendedTrades": [
    {
      "securityId": "VNM",
      "action": "SELL",
      "quantity": 5,
      "estimatedValue": 425000
    }
  ]
}
```

---

## PFL004 - Investment Goals

### GET /api/portfolios/:id/goals
Lấy danh sách mục tiêu

### POST /api/portfolios/:id/goals
Tạo mục tiêu mới

### PUT /api/goals/:id
Cập nhật mục tiêu

### DELETE /api/goals/:id
Xóa mục tiêu
