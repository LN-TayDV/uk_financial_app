# ACC-001 — Domain Design

## Bounded Context: Account Management

## Aggregates

### Account (Aggregate Root)

```typescript
interface Account {
  id: string;
  userId: string;
  type: 'CASH' | 'MARGIN' | 'RETIREMENT';
  currency: string;
  availableBalance: number;
  pendingBalance: number;
  
  // Methods
  deposit(amount: number): void;
  withdraw(amount: number): void;
  freeze(amount: number): void;
  unfreeze(amount: number): void;
}
```

### Transaction Entity

```typescript
interface Transaction {
  id: string;
  accountId: string;
  type: 'DEPOSIT' | 'WITHDRAW' | 'TRADE' | 'DIVIDEND' | 'FEE';
  amount: number;
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  reference: string;
  createdAt: Date;
}
```

## Domain Services

```typescript
class AccountService {
  getBalance(accountId: string): AccountBalance;
  getTransactions(accountId: string, filters: TransactionFilters): Transaction[];
  deposit(accountId: string, amount: number, method: PaymentMethod): Transaction;
  withdraw(accountId: string, amount: number, method: PaymentMethod): Transaction;
}
```
