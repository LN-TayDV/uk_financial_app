# Entity / VO / Enum — APA-003

> Domain: APAR — AR Receipt Recording
> Screen: APA-003 — Ghi nhận & Đối soát Thu
> Version: 1.0 — 2026-09-29

---

## Tables

### payment_receipt

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | UUID | PK | |
| receipt_number | VARCHAR(20) | NOT NULL, UNIQUE | PT-YYYYMMDD-NNNN |
| company_id | UUID | NOT NULL | FK → company |
| customer_id | UUID | NOT NULL | FK → partner (CUSTOMER) |
| customer_name | VARCHAR(200) | NOT NULL | Denormalized |
| receipt_date | DATE | NOT NULL | |
| total_amount | DECIMAL(18,2) | NOT NULL | VND |
| currency | VARCHAR(3) | NOT NULL, DEFAULT 'VND' | |
| payment_method | ENUM | NOT NULL | CASH, BANK_TRANSFER, CHEQUE, CARD |
| reference | VARCHAR(100) | nullable | Bank ref, cheque number |
| unapplied_amount | DECIMAL(18,2) | NOT NULL, DEFAULT 0 | total - applied |
| status | ENUM | NOT NULL, DEFAULT 'OPEN' | OPEN, FULLY_APPLIED |
| notes | TEXT | nullable | |
| created_by | UUID | NOT NULL | FK → user |
| created_at | TIMESTAMP | NOT NULL | auto |
| updated_at | TIMESTAMP | NOT NULL | auto |

### receipt_line

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | UUID | PK | |
| receipt_id | UUID | NOT NULL, FK → payment_receipt | |
| invoice_id | UUID | NOT NULL | FK → ar_open_item (external) |
| invoice_number | VARCHAR(50) | NOT NULL | Denormalized |
| invoice_date | DATE | NOT NULL | Denormalized |
| due_date | DATE | NOT NULL | Denormalized |
| applied_amount | DECIMAL(18,2) | NOT NULL | |
| discount_taken | DECIMAL(18,2) | NOT NULL, DEFAULT 0 | |
| write_off_amount | DECIMAL(18,2) | NOT NULL, DEFAULT 0 | |
| applied_at | TIMESTAMP | NOT NULL | auto |
| notes | TEXT | nullable | |

### write_off

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | UUID | PK | |
| receipt_line_id | UUID | NOT NULL, FK → receipt_line | |
| amount | DECIMAL(18,2) | NOT NULL | |
| reason | ENUM | NOT NULL | DISPUTE, BAD_DEBT, COURTESY |
| approved_by | UUID | NOT NULL | FK → user |
| created_at | TIMESTAMP | NOT NULL | auto |

### ar_open_item (read model — consumed, NOT owned)

| Column | Type | Notes |
|---|---|---|
| id | UUID | From APA-001 |
| customer_id | UUID | From APA-001 |
| invoice_number | VARCHAR(50) | From APA-001 |
| invoice_date | DATE | From APA-001 |
| due_date | DATE | From APA-001 |
| open_amount | DECIMAL(18,2) | From APA-001 |
| bucket | ENUM | From APA-001 |
| status | ENUM | OPEN, PARTIAL, CLOSED |

---

## Indexes

```sql
-- payment_receipt indexes
CREATE INDEX idx_receipt_company ON payment_receipt(company_id);
CREATE INDEX idx_receipt_customer ON payment_receipt(customer_id);
CREATE INDEX idx_receipt_date ON payment_receipt(receipt_date);
CREATE INDEX idx_receipt_status ON payment_receipt(status);
CREATE INDEX idx_receipt_number ON payment_receipt(receipt_number);
CREATE INDEX idx_receipt_created_at ON payment_receipt(created_at DESC);

-- receipt_line indexes
CREATE INDEX idx_line_receipt ON receipt_line(receipt_id);
CREATE INDEX idx_line_invoice ON receipt_line(invoice_id);

-- write_off indexes
CREATE INDEX idx_writeoff_line ON write_off(receipt_line_id);
```

---

## Constraints

```sql
-- Receipt total = applied + unapplied
ALTER TABLE payment_receipt
ADD CONSTRAINT chk_receipt_total
CHECK (unapplied_amount >= 0);

-- Cannot apply more than open amount (app-level check)
-- Cannot apply to CLOSED invoice (app-level check)

-- Write-off amount <= applied amount
ALTER TABLE receipt_line
ADD CONSTRAINT chk_writeoff_amount
CHECK (write_off_amount <= applied_amount);

-- Receipt number format enforced at app layer
```

---

## Relationships

```
Partner (CUSTOMER type) (1) ─── (n) ──> PaymentReceipt
PaymentReceipt (1) ─── (n) ──> ReceiptLine
ReceiptLine (1) ─── (n) ──> WriteOff
Partner (CUSTOMER type) (1) ─── (n) ──> AROpenItem (read-only, from APA-001)
AROpenItem (1) ─── (n) ──> ReceiptLine
```

---

## Auto-generated Fields

| Field | Trigger | Behavior |
|---|---|---|
| `id` | INSERT | UUID v4 |
| `receipt_number` | INSERT | `PT-{YYYYMMDD}-{NNNN}` — sequence per day |
| `unapplied_amount` | INSERT | `= total_amount` (initial) |
| `status` | INSERT | `'OPEN'` |
| `created_at` | INSERT | `NOW()` |
| `updated_at` | UPDATE | `NOW()` |
| `applied_at` | INSERT | `NOW()` |

---

## Audit Trail

| Field | Source | Notes |
|---|---|---|
| `created_by` | JWT token | User who recorded receipt |
| `approved_by` | JWT token | User who approved write-off |
| All changes | `updated_at` | Soft audit via timestamp |

---

## External References

| External Entity | Source | Sync Method |
|---|---|---|
| `Partner` | APA-101 | Event: `PartnerCreated` → add to customer list |
| `AROpenItem` | APA-001 | Event: `AROpenItemReceived` → refresh open items |
| `User` | Auth system | FK by userId from JWT |
