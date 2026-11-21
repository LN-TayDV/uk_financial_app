# Domain Boundary Matrix for Finora

## Overview
This document maps each screen to one of the two business systems:
1. **Investment Portfolio Management**
2. **Corporate Financial Management**
Some screens may belong to a **Shared Platform** that supports both systems.

The assignment is based on the Bounded Context and the primary business domain of the screen.

## Subsystem to System Mapping

| Subsystem | Business System | Justification |
|-----------|-----------------|---------------|
| ACC (Accounting) | Corporate Financial Management | Manages corporate cash flow, accounts, and financial statements. |
| ANL (Analysis) | Investment Portfolio Management | Portfolio analytics and rebalancing. |
| APA (APAR) | Corporate Financial Management | Accounts payable/receivable management. |
| CAS (Cash Flow) | Corporate Financial Management | Corporate cash flow dashboard, data source configuration, and forecasting. |
| CFN (CFO Analytics) | Corporate Financial Management | CFO-focused analytics including covenants, solvency, and capital budgeting. |
| DAT (Data) | Shared Platform | Data governance, readiness, and import functions used by both systems. |
| FRM (Formula) | Shared Platform | Formula management and library shared across systems. |
| GOV (Governance) | Shared Platform | Governance functions like period certification and data governance. |
| HOM (Home) | Shared Platform | Dashboard providing entry point to both systems. |
| ORD (Orders) | Investment Portfolio Management | Securities order management. |
| PFL (Portfolio) | Investment Portfolio Management | Portfolio creation, management, and tracking. |
| SEC (Securities) | Investment Portfolio Management | Securities reference data and management. |
| SET (Settings) | Shared Platform | User and system settings shared across systems. |
| SYS (System) | Shared Platform | System configuration and settings. |
| TAX (Tax) | Corporate Financial Management | Tax management and reporting. |
| TSX (Time Series) | Shared Platform | Time-series analytics used by both systems for analysis. |
| UID (User Interface) | Shared Platform | UI components and intelligence shared across systems. |

## Screen Assignment by Subsystem

Each screen inherits the system assignment of its subsystem. The following table lists all screens by their ID and assigned system.

### ACC (Accounting) - Corporate Financial Management
- ACC-001-a: Cash Flow & Liquidity Management
- ACC-002-a: Account Management
- ACC-002-b: Account Management (Cash Flow & Liquidity)
- ACC-002-c: Account Management (Cash Flow & Liquidity)
- ACC-003-a: Cash Flow & Liquidity Management
- ACC-005-a: Cash Flow & Liquidity Management
- ACC-101-a: Account Management
- ACC-102-a: Account Management

### ANL (Analysis) - Investment Portfolio Management
- ANL-001-a: Portfolio Analytics (Supporting — Domain Service)
- ANL-002-a: Portfolio Rebalancing (Supporting — Domain Service)

### APA (APAR) - Corporate Financial Management
- APA-001-a: Accounts Receivable Analysis (APAR) — Core
- APA-002-a: Accounts Payable Analysis (APAR) — Core
- APA-003-a: APAR Analysis (APAR) — Core (assumed)
- APA-101-a: APAR Settings (assumed)
- APA-102-a: APAR Settings

### CAS (Cash Flow) - Corporate Financial Management
- CAS-001-a: Cash Flow Dashboard
- CAS-002-a: Cash Flow Statement (consumer)
- CAS-003-a: Cash Flow Detail (consumer)
- CAS-101-a: Configure Cash Flow Data Source
- CAS-102-a: Cash Flow Forecast Scenarios

### CFN (CFO Analytics) - Corporate Financial Management
- CFN-001-a: Covenant Management
- CFN-002-a: Solvency Analytics
- CFN-003-a: Capital Budgeting
- CFN-004-a: Covenant Management (assumed)
- CFN-101-a: CFO Analytics Settings
- CFN-102-a: CFO Analytics Dashboard

### DAT (Data) - Shared Platform
- DAT-001-a: Data Readiness Overview
- DAT-002-a: Financial Statement Import
- DAT-003-a: Bank Cash Import
- DAT-004-a: Receivables/Payables Import
- DAT-005-a: Forecast Assumptions Import
- DAT-006-a: Bulk History Import
- DAT-101-a: Data Governance
- DAT-102-a: Data Mapping
- DAT-103-a: Data Monitoring

### FRM (Formula) - Shared Platform
- FRM-001-a: Formula Catalog
- FRM-002-a: Formula Management (Supporting — Domain Service)
- FRM-101-a: Variable Management
- FRM-102-a: Test Environment

### GOV (Governance) - Shared Platform
- GOV-001-a: Period Certification & Data Governance

### HOM (Home) - Shared Platform
- HOM-001-a: Financial Decision Support Hub

### ORD (Orders) - Investment Portfolio Management
- ORD-001-a: Order Management (Core — Transaction)
- ORD-002-a: Order Management (Core — Transaction)
- ORD-002-b: Order Management (Core — Transaction)

### PFL (Portfolio) - Investment Portfolio Management
- PFL-001-a: Portfolio Management (Supporting — Domain Service)
- PFL-002-a: Portfolio Management (Supporting — Domain Service)
- PFL-002-b: Portfolio Management (Core — Domain Model)
- PFL-002-c: Portfolio Management (Core — Domain Model)
- PFL-002-d: Portfolio Management (Core — Domain Model)

### SEC (Securities) - Investment Portfolio Management
- SEC-001-a: Market Data (Supporting — Core Reference Data)
- SEC-002-a: Market Data (Supporting — Core Reference Data)
- SEC-002-b: Securities Management (Core — Domain Model)
- SEC-003-a: Securities Management (Supporting — Domain Service)

### SET (Settings) - Shared Platform
- SET-001-b: User Management (Supporting — Generic)
- SET-001-c: User Management (Supporting — Generic)
- SET-001-d: User Management (Supporting — Generic)

### SYS (System) - Shared Platform
- SYS-101-a: Data Governance (Supporting — Transaction Script)
- SYS-102-a: Settings (Supporting — Generic)
- SYS-103-a: Settings (Supporting — Generic)
- SYS-104-a: Settings (Supporting — Generic)
- SYS-105-a: Settings (Supporting — Generic)
- SYS-106-a: System Configuration
- SYS-107-a: Settings (Supporting — Generic)

### TAX (Tax) - Corporate Financial Management
- TAX-001-a: Tax Management (Supporting — Domain Service)
- TAX-002-a: Tax Management (Supporting — Domain Service)

### TSX (Time Series) - Shared Platform
- TSX-001-a: Time Series Analytics (Core — Analysis Service)
- TSX-001-b: Time Series — Subdomain: Multi-Currency, Type: Core, Pattern: Domain Model
- TSX-001-c: Time Series — Subdomain: Export, Type: Core, Pattern: Transaction Script
- TSX-002-a: Time Series Analytics (Core — Analysis Service)
- TSX-002-b: Time Series — Subdomain: Variance Analysis, Type: Core, Pattern: Domain Model
- TSX-003-a: Time Series Analytics (Core — Analysis Service)
- TSX-101-a: Time Series Analytics — Sub-domain: User Workspace & View Settings
- TSX-102-a: Time Series Analytics — Sub-domain: Period Spine Configuration

### UID (User Interface) - Shared Platform
- UID-001-a: Analytics Intelligence / KPI Explain (Supporting — Domain Service)
- UID-002-a: Analytics Intelligence (Supporting — Domain Service)

## Notes
1. Some screens are assumed to exist based on the subsystem naming convention (e.g., APA-003-a, APA-101-a, CFN-004-a, etc.). These should be verified during implementation.
2. The Bounded Context for each screen can be found in the entity design.md or SPEC.md files under the respective screen directory.
3. Shared Platform screens provide utility functions that are used by both business systems.
4. The assignment is based on the primary business domain of the screen, as evidenced by screen titles, user stories, and entity relationships.
