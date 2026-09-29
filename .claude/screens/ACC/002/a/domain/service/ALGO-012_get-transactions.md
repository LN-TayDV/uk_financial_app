# ALGO-012: Get Transactions with Filters

## Metadata

| Field | Value |
|---|---|
| **Service** | AccountService |
| **Method** | getTransactions |
| **Input** | TransactionFilters { accountId, type?, status?, fromDate?, toDate?, page?, pageSize? } |
| **Output** | PaginatedTransactionsVM |
| **Depends on** | Transaction table |
| **Location** | `domain/service/ALGO-012_get-transactions.md` |

---

## Purpose

Lấy danh sách giao dịch với bộ lọc và phân trang.
Hỗ trợ: lọc theo loại, trạng thái, ngày, và phân trang.

---

## Algorithm

```
1. BUILD query conditions
   ┌─────────────────────────────────────────────────────────────┐
   │ conditions = []                                           │
   │ params = {}                                               │
   │                                                             │
   │ conditions.append("accountId = :accountId")               │
   │ params.accountId = accountId                              │
   │                                                             │
   │ IF type IS NOT NULL THEN                                  │
   │     conditions.append("type = :type")                     │
   │     params.type = type                                    │
   │ END IF                                                    │
   │                                                             │
   │ IF status IS NOT NULL THEN                                │
   │     conditions.append("status = :status")                 │
   │     params.status = status                                │
   │ END IF                                                    │
   │                                                             │
   │ IF fromDate IS NOT NULL THEN                              │
   │     conditions.append("createdAt >= :fromDate")            │
   │     params.fromDate = fromDate                            │
   │ END IF                                                    │
   │                                                             │
   │ IF toDate IS NOT NULL THEN                                │
   │     conditions.append("createdAt <= :toDate")             │
   │     params.toDate = toDate                                │
   │ END IF                                                    │
   │                                                             │
   │ whereClause = "WHERE " + JOIN(conditions, " AND ")        │
   │                                                             │
   │ Ví dụ: accountId='acc-001', type='DEPOSIT', fromDate='2026-09-01'│
   │ whereClause = "WHERE accountId = :accountId               │
   │                AND type = :type                           │
   │                AND createdAt >= :fromDate"                 │
   └─────────────────────────────────────────────────────────────┘

2. GET total count
   ┌─────────────────────────────────────────────────────────────┐
   │ sql = "SELECT COUNT(*) FROM transactions " + whereClause   │
   │                                                             │
   │ total = DB.queryScalar(sql, params)                      │
   │                                                             │
   │ Ví dụ: total = 156                                       │
   └─────────────────────────────────────────────────────────────┘

3. APPLY pagination
   ┌─────────────────────────────────────────────────────────────┐
   │ page = page OR 1                    // default page 1    │
   │ pageSize = pageSize OR 20           // default 20 items │
   │                                                             │
   │ offset = (page - 1) × pageSize                            │
   │                                                             │
   │ Ví dụ: page=3, pageSize=20                               │
   │     offset = (3-1) × 20 = 40                             │
   │                                                             │
   │ sql = "SELECT * FROM transactions " + whereClause + "      │
   │        ORDER BY createdAt DESC                             │
   │        LIMIT :pageSize OFFSET :offset"                   │
   │                                                             │
   │ transactions = DB.query(sql, params)                      │
   └─────────────────────────────────────────────────────────────┘

4. MAP to TransactionVM
   ┌─────────────────────────────────────────────────────────────┐
   │ FOR EACH tx IN transactions                               │
   │     vm = {                                               │
   │         id: tx.id,                                       │
   │         type: tx.type,                                   │
   │         amount: tx.amount,                               │
   │         fee: tx.fee,                                     │
   │         netAmount: tx.netAmount,                          │
   │         status: tx.status,                                │
   │         reference: tx.reference,                         │
   │         bankAccountNumber: tx.bankAccountNumber,         │
   │         bankAccountName: tx.bankAccountName,             │
   │         createdAt: tx.createdAt,                         │
   │         processedAt: tx.processedAt,                     │
   │         completedAt: tx.completedAt,                     │
   │         statusLabel: getStatusLabel(tx.status),          │
   │         typeLabel: getTypeLabel(tx.type),                │
   │         amountFormatted: fmtMoney(tx.amount),            │
   │         feeFormatted: fmtMoney(tx.fee),                  │
   │         netAmountFormatted: fmtMoney(tx.netAmount)       │
   │     }                                                    │
   │ END FOR                                                  │
   └─────────────────────────────────────────────────────────────┘

5. CALCULATE pagination metadata
   ┌─────────────────────────────────────────────────────────────┐
   │ totalPages = CEIL(total / pageSize)                       │
   │ hasNextPage = (page < totalPages)                        │
   │ hasPrevPage = (page > 1)                                │
   │                                                             │
   │ Ví dụ: total=156, pageSize=20                           │
   │     totalPages = CEIL(156/20) = CEIL(7.8) = 8           │
   │     hasNextPage = (3 < 8) = true                         │
   │     hasPrevPage = (3 > 1) = true                        │
   └─────────────────────────────────────────────────────────────┘

6. RETURN paginated result
   ┌─────────────────────────────────────────────────────────────┐
   │ RETURN {                                                     │
   │     transactions: [vm1, vm2, ...],                          │
   │     pagination: {                                          │
   │         page: page,                                        │
   │         pageSize: pageSize,                                │
   │         total: total,                                      │
   │         totalPages: totalPages,                            │
   │         hasNextPage: hasNextPage,                          │
   │         hasPrevPage: hasPrevPage                           │
   │     }                                                      │
   │ }                                                          │
   └─────────────────────────────────────────────────────────────┘
```

---

## Pseudocode

```
FUNCTION getTransactions(filters)
    // STEP 1: build WHERE clause
    conditions = ["accountId = :accountId"]
    params = { accountId: filters.accountId }

    IF filters.type THEN
        conditions.append("type = :type")
        params.type = filters.type
    END IF

    IF filters.status THEN
        conditions.append("status = :status")
        params.status = filters.status
    END IF

    IF filters.fromDate THEN
        conditions.append("createdAt >= :fromDate")
        params.fromDate = filters.fromDate
    END IF

    IF filters.toDate THEN
        conditions.append("createdAt <= :toDate")
        params.toDate = filters.toDate
    END IF

    where = "WHERE " + JOIN(conditions, " AND ")

    // STEP 2: total count
    total = DB.count("SELECT COUNT(*) FROM transactions " + where, params)

    // STEP 3: paginated query
    page = filters.page OR 1
    pageSize = filters.pageSize OR 20
    offset = (page - 1) * pageSize

    transactions = DB.query("""
        SELECT * FROM transactions """ + where + """
        ORDER BY createdAt DESC
        LIMIT :pageSize OFFSET :offset
    """, { ...params, pageSize: pageSize, offset: offset })

    // STEP 4: map to VM
    vms = transactions.map(tx => toTransactionVM(tx))

    // STEP 5: pagination
    totalPages = CEIL(total / pageSize)

    // STEP 6: return
    RETURN {
        transactions: vms,
        pagination: {
            page: page,
            pageSize: pageSize,
            total: total,
            totalPages: totalPages,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1
        }
    }
END FUNCTION
```

---

## Filter Combinations

| Filter | Example URL Param |
|---|---|
| No filter | GET /transactions?accountId=acc-001 |
| By type | GET /transactions?accountId=acc-001&type=DEPOSIT |
| By status | GET /transactions?accountId=acc-001&status=PENDING |
| By date range | GET /transactions?accountId=acc-001&fromDate=2026-09-01&toDate=2026-09-30 |
| With pagination | GET /transactions?accountId=acc-001&page=2&pageSize=50 |
| Combined | GET /transactions?accountId=acc-001&type=WITHDRAW&status=COMPLETED&page=1 |

---

## View Model

```
TransactionVM
├── id: string
├── type: TransactionType
├── typeLabel: string  // "Nạp tiền" | "Rút tiền"
├── amount: number
├── amountFormatted: string  // "10.000.000 đ"
├── fee: number
├── feeFormatted: string
├── netAmount: number
├── netAmountFormatted: string
├── status: TransactionStatus
├── statusLabel: string  // "Hoàn thành" | "Đang xử lý"
├── reference: string
├── bankAccountNumber: string
├── bankAccountName: string
├── createdAt: DateTime
├── processedAt: DateTime | null
└── completedAt: DateTime | null

PaginatedTransactionsVM
├── transactions: TransactionVM[]
└── pagination: PaginationVM
    ├── page: number
    ├── pageSize: number
    ├── total: number
    ├── totalPages: number
    ├── hasNextPage: boolean
    └── hasPrevPage: boolean
```

---

## Example

```
Input:
  filters = {
    accountId: 'acc-001',
    type: 'DEPOSIT',
    status: 'COMPLETED',
    fromDate: '2026-09-01',
    toDate: '2026-09-30',
    page: 1,
    pageSize: 20
  }

Output:
  {
    transactions: [
      {
        id: 'tx-001',
        type: 'DEPOSIT',
        typeLabel: 'Nạp tiền',
        amount: 10.000.000,
        amountFormatted: '10.000.000 đ',
        fee: 0,
        feeFormatted: '0 đ',
        netAmount: 10.000.000,
        netAmountFormatted: '10.000.000 đ',
        status: 'COMPLETED',
        statusLabel: 'Hoàn thành',
        reference: 'NAP_20260929_001',
        createdAt: '2026-09-29T10:00:00Z',
        completedAt: '2026-09-29T10:00:05Z'
      },
      ...
    ],
    pagination: {
      page: 1,
      pageSize: 20,
      total: 156,
      totalPages: 8,
      hasNextPage: true,
      hasPrevPage: false
    }
  }
```

---

## Data Lineage

```
TransactionFilters (input)
    ├── accountId → WHERE condition
    ├── type → WHERE condition
    ├── status → WHERE condition
    ├── fromDate → WHERE condition
    ├── toDate → WHERE condition
    ├── page → OFFSET calculation
    └── pageSize → LIMIT

Transaction table
    └── SELECT * WHERE conditions ORDER BY createdAt DESC

TransactionVM (output)
    ├── raw fields → mapped directly
    ├── typeLabel → getTypeLabel(type)
    ├── statusLabel → getStatusLabel(status)
    ├── amountFormatted → fmtMoney(amount)
    └── pagination metadata → calculated
```

---

## Invariants

1. **ORDER BY createdAt DESC**: Luôn sorted mới nhất trước
2. **COUNT trước SELECT**: Lấy total trước khi paginate
3. **page >= 1**: page phải >= 1
4. **pageSize <= 100**: Giới hạn pageSize tối đa
5. **COUNT query KHÔNG có LIMIT/OFFSET**: COUNT phải trên toàn bộ data
