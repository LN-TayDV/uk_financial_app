# UC-ORD-002: CreateOrder

> **Screen**: ORD-001
> **Bounded Context**: Order Management (Core — Transaction)
> **Actor**: Portfolio Manager, Investor
> **Trigger**: Click New Order button on ORD-001

## Use Case Description

The actor creates a new buy or sell order by selecting the security, order type (market/limit), quantity, price, and time-in-force. System validates portfolio holdings and credit limits before submission.

## Precondition

User has trading permission; portfolio exists; security available

## Postcondition

Order created with PENDING status; OrderCreated event emitted; order in list

## Flow

### Main Flow
1. Actor clicks New Order button
2. System displays order creation form
3. Actor selects OrderSide: BUY or SELL
4. Actor selects security from available securities list
5. Actor enters OrderQuantity
6. Actor selects OrderType: MARKET or LIMIT
7. If LIMIT: actor enters OrderPrice
8. Actor selects TimeInForce: DAY, GTC, IOC, FOK
9. System validates:
   - Portfolio exists and is active
   - User has trading permission
   - For SELL: portfolio holds sufficient quantity of security
   - For BUY: credit limit not exceeded
   - Price is within allowed range
10. Actor reviews order summary
11. Actor confirms order creation
12. System creates Order aggregate with PENDING status
13. System emits OrderCreated event
14. System adds order to order list with PENDING status
15. System displays confirmation with Order ID

### Alternative Flows
- **AF-1**: Insufficient holdings for SELL → System blocks submission; displays current holding quantity
- **AF-2**: Credit limit exceeded for BUY → System blocks submission; displays available credit
- **AF-3**: Actor cancels before confirmation → System discards draft; no order created

### Exception Flows
- **EF-1**: Security not available → System blocks selection; shows unavailable indicator
- **EF-2**: Validation failure after submission → System displays error; order not created
- **EF-3**: Order creation persistence failure → System retries once; displays error if persistent

## Domain Events Emitted

| Event | When |
|---|---|
| OrderCreated | After order persisted with PENDING status |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ORD-001 | Accessed from order list; created order appears there |
| UC-ORD-003 | Cancels the PENDING order |
| UC-ORD-004 | Views the created order details |
| UC-ORD-005 | Modifies the PENDING order |
| PFL-001 | Validates holdings and credit limits |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ORD-5 | SELL orders cannot exceed available portfolio holdings |
| BR-ORD-6 | BUY orders must not exceed available credit limit |
| BR-ORD-7 | LIMIT order price must be within configured price band |
| BR-ORD-8 | MARKET orders have no price input; use current market price at execution |
| BR-ORD-9 | OrderQuantity must be positive and within lot size requirements |

## Notes

Order creation is the start of the order lifecycle. PENDING status means the order is created but not yet submitted to the market/exchange. Submission is handled by a separate order submission process.
