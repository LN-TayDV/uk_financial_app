# SET-001c — Entity Design (Inherits from SET-001/a)

> **Bounded Context:** User Management (Supporting — Generic)
> **Parent:** SET-001/a
> **Note:** Tab of SET-001/a. Reads/writes to `user_preference` table (defined in SET-001/a/entity/design.md).

---

## Persistence

SET-001/c reads/writes to entities defined in SET-001/a:

- **`user_preference`** table — notification preferences per user
- FK reference to `user` (SET-001/a)

---

## Screen-Specific Fields

All notification preferences are stored as key-value pairs in `user_preference`:

| Preference Key          | Type      | Default |
|------------------------|-----------|---------|
| `notification.emailOrder`     | boolean | true |
| `notification.emailDividend`   | boolean | true |
| `notification.emailWeekly`     | boolean | true |
| `notification.emailMonthly`    | boolean | false |
| `notification.emailPromo`      | boolean | false |
| `notification.pushOrder`       | boolean | true |
| `notification.pushDividend`   | boolean | true |
| `notification.pushPriceAlert`  | boolean | false |
| `notification.pushNews`        | boolean | false |
| `notification.smsOtp`         | boolean | false |
| `notification.smsSecurity`    | boolean | true |
