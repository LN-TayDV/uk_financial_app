# ALGO-010: Daily Limit Reset

## Metadata

| Field | Value |
|---|---|
| **Service** | AccountService |
| **Method** | dailyLimitReset |
| **Trigger** | Cron job 00:00:00 Asia/Ho_Chi_Minh |
| **Scope** | All ACTIVE accounts |
| **Location** | `domain/service/ALGO-010_daily-limit-reset.md` |

---

## Purpose

Reset giới hạn nạp/rút trong ngày về 0 cho tất cả tài khoản ACTIVE.
Chạy vào 00:00:00 mỗi ngày (hoặc khi có timezone change).

---

## Algorithm

```
1. GET timezone context
   ┌─────────────────────────────────────────────────────────────┐
   │ timezone = 'Asia/Ho_Chi_Minh'  // hoặc user timezone      │
   │ now = CURRENT_TIMESTAMP IN timezone                          │
   │                                                             │
   │ Ví dụ: 2026-09-30 00:00:00 ICT                           │
   └─────────────────────────────────────────────────────────────┘

2. QUERY accounts cần reset
   ┌─────────────────────────────────────────────────────────────┐
   │ accounts = SELECT * FROM accounts                         │
   │ WHERE status = 'ACTIVE'                                   │
   │ AND DATE(lastLimitResetAt) < DATE(now)                  │
   │                                                             │
   │ RATIONALE:                                               │
   │ - Chỉ ACTIVE accounts                                    │
   │ - Chỉ những accounts chưa reset hôm nay                │
   │ - accounts đã reset rồi → skip                          │
   └─────────────────────────────────────────────────────────────┘

3. FOR EACH account IN batch (batch size: 100)
   ┌─────────────────────────────────────────────────────────────┐
   │ BEGIN TRANSACTION                                         │
   │                                                             │
   │     UPDATE accounts                                       │
   │     SET todayDepositAmount = 0,                           │
   │         todayWithdrawAmount = 0,                          │
   │         lastLimitResetAt = now                            │
   │     WHERE id = account.id                                 │
   │                                                             │
   │ COMMIT                                                     │
   │                                                             │
   │ LOG {                                                     │
   │     event: 'DailyLimitReset',                           │
   │     accountId: account.id,                                 │
   │     timestamp: now                                       │
   │ }                                                         │
   └─────────────────────────────────────────────────────────────┘
   END FOR

4. EMIT domain event
   ┌─────────────────────────────────────────────────────────────┐
   │ EMIT DailyLimitResetCompleted({                           │
   │     timestamp: now,                                       │
   │     accountCount: COUNT(accounts),                       │
   │     timezone: timezone,                                   │
   │     resetAccounts: [accountIds...]                        │
   │ })                                                        │
   └─────────────────────────────────────────────────────────────┘

5. RETURN summary
   ┌─────────────────────────────────────────────────────────────┐
   │ RETURN {                                                     │
   │     timestamp: now,                                          │
   │     accountCount: COUNT(accounts),                          │
   │     timezone: timezone,                                      │
   │     status: 'SUCCESS'                                      │
   │ }                                                           │
   └─────────────────────────────────────────────────────────────┘
```

---

## Pseudocode

```
FUNCTION dailyLimitReset()
    // STEP 1
    timezone = 'Asia/Ho_Chi_Minh'
    now = GET_CURRENT_TIMESTAMP(timezone)

    // STEP 2
    accounts = DB.query("""
        SELECT id FROM accounts
        WHERE status = 'ACTIVE'
        AND DATE(lastLimitResetAt) < DATE(:now)
    """, {now: now})

    // STEP 3
    FOR batch IN CHUNK(accounts, size=100)
        FOR account IN batch
            DB.update("""
                UPDATE accounts
                SET todayDepositAmount = 0,
                    todayWithdrawAmount = 0,
                    lastLimitResetAt = :now
                WHERE id = :id
            """, {id: account.id, now: now})
            LOG("DailyLimitReset", account.id, now)
        END FOR
    END FOR

    // STEP 4
    EMIT DailyLimitResetCompleted({
        timestamp: now,
        accountCount: LEN(accounts),
        timezone: timezone
    })

    // STEP 5
    RETURN {
        timestamp: now,
        accountCount: LEN(accounts),
        timezone: timezone
    }
END FUNCTION
```

---

## Cron Configuration

```
┌─────────────────────────────────────────────────────────────┐
│ CRON EXPRESSION: 0 0 * * * Asia/Ho_Chi_Minh              │
│                                                             │
│ Meaning: Chạy vào 00:00:00 mỗi ngày (VN time)            │
│                                                             │
│ Hoặc dùng scheduler service:                               │
│ - AWS EventBridge: cron(0 17 * * ? *)  // 00:00 ICT      │
│ - Kubernetes CronJob: schedule: "0 0 * * *"               │
│ - Node.js: node-cron, agenda                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Timezone Handling

```
┌─────────────────────────────────────────────────────────────┐
│ ⚠️ CRITICAL: Timezone phải nhất quán                       │
│                                                             │
│ PROBLEM:                                                   │
│ - Server ở UTC → 00:00 UTC = 07:00 ICT                   │
│ - Nếu reset ở 00:00 UTC, user VN thấy limit reset lúc 7h │
│ - User có thể exploit: limit reset 1 lần nhưng "dài      │
│   hơn 1 ngày" nếu ở timezone khác                        │
│                                                             │
│ SOLUTION:                                                  │
│ 1. Lưu timestamp luôn là UTC trong database               │
│ 2. Áp dụng timezone khi so sánh ngày                      │
│ 3. Reset dựa trên DATE(timestamp AT TIME ZONE 'Asia/HCM') │
│                                                             │
│ Công thức:                                                 │
│ lastResetAt VN = lastResetAt UTC AT TIME ZONE 'Asia/HCM' │
│ today VN = DATE(NOW() AT TIME ZONE 'Asia/Ho_Chi_Minh')    │
│ IF DATE(lastResetAt VN) < today VN → RESET                 │
└─────────────────────────────────────────────────────────────┘
```

---

## Multi-Timezone Support (Future)

```
┌─────────────────────────────────────────────────────────────┐
│ Nếu hệ thống có user ở nhiều timezone:                  │
│                                                             │
│ FOR EACH timezone IN ['Asia/Ho_Chi_Minh', 'Asia/Tokyo',  │
│                        'Asia/Singapore'] DO               │
│     midnight = GET_MIDNIGHT(timezone)                      │
│     IF NOW() >= midnight AND NOW() < midnight + 1h THEN   │
│         // Reset cho timezone này                          │
│         resetAccounts(timezone)                            │
│     END IF                                                 │
│ END FOR                                                    │
└─────────────────────────────────────────────────────────────┘
```

---

## Edge Cases

| Case | Behavior |
|---|---|
| Không có account nào cần reset | Return count = 0, log info |
| Reset fail giữa chừng | Transaction rollback, retry next cron |
| Server restart khi cron đang chạy | Idempotent: re-check DATE(lastResetAt), skip đã reset |
| Timezone change | Áp dụng timezone ở query layer |

---

## Data Lineage

```
CronTrigger
    └── now: CURRENT_TIMESTAMP

Account table
    ├── SELECT: id WHERE status='ACTIVE' AND DATE(lastResetAt) < today
    └── UPDATE: todayDepositAmount=0, todayWithdrawAmount=0, lastResetAt=now

AuditLog
    └── event: 'DailyLimitReset', accountId, timestamp

Domain Event
    └── DailyLimitResetCompleted
```

---

## Invariants

1. **Chỉ reset ACTIVE accounts**: FROZEN/CLOSED không reset
2. **Mỗi ngày reset đúng 1 lần**: DATE(lastResetAt) check prevent duplicate
3. **Atomic per account**: Mỗi account reset là 1 transaction riêng
4. **Timezone nhất quán**: Dùng Asia/Ho_Chi_Minh cho mọi so sánh ngày
5. **Idempotent**: Chạy 2 lần trong 1 ngày không ảnh hưởng
