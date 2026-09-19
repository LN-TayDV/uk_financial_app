# Transaction Capture Gap (FINAL)

**Status: RESEARCH — READ-ONLY, NO CODE CHANGED.** Independent re-verification of the prior audit's
claim ("no real transaction-capture entity exists anywhere"), per the review directive's §5. Traced
by class definition AND full create→persist→read path, not by filename.

## Search performed

`grep -rn "class\s+(Invoice|Receivable|Payable|BankTransaction|CashTransaction|SalesTransaction|
ExpenseTransaction|InventoryTransaction|JournalEntry|Ledger|Payment|Receipt)\b" uk.fn/fn.ctx`
→ **zero matches, confirmed this pass.**

## What exists instead, examined directly (not assumed from the name)

**`FinancialOrder`** (`ffr/dom/order/financial_order.py:9-30`) — the only class with "financial" +
a transaction-like verb (`submit()`) in its name. Read in full: `id`, `title` (a bare string),
`status` (DRAFT/SUBMITTED enum), one method (`submit()`). **No amount, no counterparty, no date, no
line items, no currency.** This is a DDD-pattern scaffold demonstrating the `AggregateRoot` base
class, not a usable financial transaction entity by any definition. Backed by
`InMemoryOrderRepository` (class-level dict, non-durable). Its router (`ffr.ws.order`) was flagged
in the prior pass as possibly unmounted — **re-confirmed this pass**: absent from `api.py`'s router
list (`01_SYSTEM_ARCHITECTURE_CURRENT.md` §2's full 15-router enumeration has no `order` entry).

**`CashFlowActual`** (`ffr/dom/cashflow/cash_flow_actual.py:9-64`) — read in full: `period`
(a `CashFlowPeriod` value), `cfo`/`cfi`/`cff`/`capex`/`change_nwc` (5 period-level aggregate
amounts). This is a **statement-level summary** (like one row of a cash-flow statement), not a
transaction ledger — it has no concept of an individual deposit, withdrawal, invoice, or payment.
Backed by `FakeCashFlowActualRepository`, non-durable, and — per `03_SCREEN_REGISTRY.md` — its
router (`ffr.ws.cashflow`, mounted at `/api/v1/cf`) has **zero confirmed screen callers** either
(`CF001-004A` all use local hardcoded mocks instead).

## Classification table (per the directive's exact taxonomy)

| Concept | Class exists? | Real create→persist→read chain? | Classification |
|---|---|---|---|
| Invoice | No | N/A | **MISSING** |
| Receivable | No | N/A | **MISSING** |
| Payable | No | N/A | **MISSING** |
| Transaction (generic) | No | N/A | **MISSING** |
| BankTransaction | No | N/A | **MISSING** |
| CashTransaction | No (`CashFlowActual` is period-aggregate, not transaction-level) | No — no screen writes to it | **MISSING** (the nearest scaffold is a STUB with zero live consumers) |
| SalesTransaction | No | N/A | **MISSING** |
| ExpenseTransaction | No | N/A | **MISSING** |
| InventoryTransaction | No | N/A | **MISSING** |
| JournalEntry | No | N/A | **MISSING** |
| Ledger | No | N/A | **MISSING** |
| Payment | No | N/A | **MISSING** |
| Receipt | No | N/A | **MISSING** |
| (nearest scaffold) `FinancialOrder` | Yes, class exists | No — `InMemoryOrderRepository`, router unmounted, zero screen callers | **STUB, unreachable by construction** |
| (nearest scaffold) `CashFlowActual`/`CashFlowForecast`/`CashFlowSetting` | Yes, classes exist | No — `Fake*Repository`, router mounted but zero screen callers | **STUB** |

## Full create→persist→read trace, attempted for the nearest real candidate (`CashFlowActual`)

```
User enters a cash-flow actual value
        ↓ HTTP request?           — a real Ninja endpoint exists under ffr.ws.cashflow
        ↓ Backend endpoint?       — YES, mounted at /api/v1/cf
        ↓ Validation?             — UNKNOWN, not traced (no caller to observe it from)
        ↓ Persistence?            — FakeCashFlowActualRepository — an in-memory dict, non-durable
        ↓ Database/file?          — NO real file/DB, confirmed (01_SYSTEM_ARCHITECTURE_CURRENT.md §3)
        ↓ Reload?                 — would lose all data (in-memory only)
        ↓ Other screen reads it?  — NO — CF001-004A all use independent local mocks instead
```
**Chain breaks at Persistence (non-durable) AND has no real Input screen driving it at all** — this
is worse than a broken chain, it's an unused one.

## Conclusion

The prior audit's finding is **confirmed, not merely repeated**: independently re-verified by class
search (zero hits for the requested entity names) and by opening the two nearest scaffold classes in
full. **No real transaction-capture entity exists anywhere in this codebase.** `FinancialOrder` and
`CashFlowActual`/`Forecast`/`Setting` are the closest things that exist, and both are DDD scaffolding
with in-memory-only persistence and zero confirmed screen callers — closer to unused example code
than to production infrastructure. Any implementation task that assumes these can simply be
"connected" to (rather than built out with real persistence, real validation, and a real Input
screen first) would repeat this gate's central corrected mistake.

**Implication for task classification** (per the review directive's §14, explicitly named as
important for exactly this list): building real Invoice/Receivable/BankTransaction capture is
**IMPLEMENT**, not CONNECT — there is nothing real to connect to. If `FinancialOrder`/
`CashFlowActual` are reused at all, it should be as a durability upgrade (swap `InMemoryRepository`
for a `SbizStore`-pattern JSON-file singleton) plus real field additions (amount/counterparty/date),
which is itself closer to IMPLEMENT than REPAIR given how minimal the existing shape is.
