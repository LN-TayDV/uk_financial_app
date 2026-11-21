# Historical Screen Inventory

## Overview
This document inventories all screens in the system and categorizes them based on their relationship to historical data. The categorization helps identify gaps in historical data management functionality.

## Categorization Criteria

### 1. Business Historical Data
Screens that display or manage historical business transactions, positions, orders, or events.
Examples: Transaction history screens, position history screens, order history screens.

### 2. Historical Data Source
Screens that manage or display historical reference data, such as historical prices, interest rates, exchange rates, or economic indicators.
Examples: Historical price screen, historical indicator screen.

### 3. Historical Data Governance
Screens that manage the import, validation, deduplication, correction, versioning, provenance, or audit of historical data.
Examples: Data import screen, data validation screen, data correction screen, data audit screen.

### 4. Computed Historical Data
Screens that display or manage historical metrics, time-series data, or analytical computations over time.
Examples: Historical metric trend screen, time-series analysis screen, historical KPI screen.

### 5. Not Historical
Screens that do not primarily deal with historical data (e.g., real-time dashboards, configuration screens for current data, master data maintenance screens).

## Inventory

The following table lists each screen ID, its title, a brief description, its historical data category, and any notes.

| Screen ID | Title | Description | Historical Category | Notes |
|-----------|-------|-------------|---------------------|-------|
| ACC-001-a | Chi tiết Dòng tiền & Thanh khoản | Cash flow statement dashboard showing historical cash flow transactions. | Business Historical Data | Displays historical cash flow transactions with filtering and trends. |
| ACC-002-a | Quản lý Tài khoản | Account management screen. | Not Historical | Master data maintenance for accounts (current state). |
| ACC-002-b | Quản lý Tài khoản (Cash Flow & Liquidity) | Account management for cash flow. | Not Historical |  |
| ACC-002-c | Quản lý Tài khoản (Cash Flow & Liquidity) | Account management for cash flow. | Not Historical |  |
| ACC-003-a | Chi tiết Dòng tiền & Thanh khoản | Cash flow statement dashboard. | Business Historical Data |  |
| ACC-005-a | Chi tiết Dòng tiền & Thanh khoản | Cash flow statement dashboard. | Business Historical Data |  |
| ACC-101-a | Quản lý Tài khoản | Account management. | Not Historical |  |
| ACC-102-a | Quản lý Tài khoản | Account management. | Not Historical |  |
| ANL-001-a | Phân tích Danh mục đầu tư (Hỗ trợ — Dịch vụ miền) | Portfolio analytics screen. | Computed Historical Data | Displays historical performance metrics and analytics. |
| ANL-002-a | Cân bằng Đầu tư danh mục (Hỗ trợ — Dịch vụ miền) | Portfolio rebalancing screen. | Business Historical Data | Shows historical order and transaction history for rebalancing. |
| APA-001-a | Phân tích Có thể thu (APAR) — Nguyên lai | Accounts receivable analysis screen. | Business Historical Data | Shows historical AR transactions and aging. |
| APA-002-a | Phân tích Có thể trả (APAR) — Nguyên lai | Accounts payable analysis screen. | Business Historical Data | Shows historical AP transactions and aging. |
| APA-003-a | Phân tích Có thể thu/trả (APAR) — Nguyên lai | Accounts payable/receivable analysis screen. | Business Historical Data |  |
| APA-101-a | Cài đặt Có thể thu/trả (APAR) | APAR settings screen. | Not Historical | Configuration of APAR rules (current state). |
| APA-102-a | Cài đặt Có thể thu/trả (APAR) | APAR settings screen. | Not Historical |  |
| CAS-001-a | Bảng Điều kiện Dòng tiền | Cash flow dashboard. | Business Historical Data | Shows historical bank transactions and positions. |
| CAS-002-a | Báo cáo Dòng tiền | Cash flow statement (consumer). | Business Historical Data | Shows historical cash flow from bank feeds. |
| CAS-003-a | Chi tiết Dòng tiền | Cash flow detail (consumer). | Business Historical Data | Shows historical transaction details. |
| CAS-101-a | Cấu hình Nguồn dữ liệu Dòng tiền | Cash flow data source configuration. | Historical Data Governance | Configures connections to bank feeds and other data sources (import governance). |
| CAS-102-a | Kịch bản Dự báo Dòng tiền | Cash flow forecast scenarios. | Computed Historical Data | Manages historical forecast scenarios (what-if analysis). |
| CFN-001-a | Quản lý Giao hạn Tin dụng | Covenant management screen. | Computed Historical Data | Manages historical covenant data and calculations. |
| CFN-002-a | Phân tích Tài chính Solvency | Solvency analytics screen. | Computed Historical Data | Shows historical solvency metrics over time. |
| CFN-003-a | Phân tích Ngân sách Vốn | Capital budgeting screen. | Computed Historical Data | Shows historical capital budgeting data and metrics. |
| CFN-004-a | Quản lý Giao hạn Tin dụng | Covenant management screen. | Computed Historical Data |  |
| CFN-101-a | Cài đặt Phân tích CFO | CFO analytics settings screen. | Not Historical | Configuration of CFO analytics (current state). |
| CFN-102-a | Bảng điều khiển Phân tích CFO | CFO analytics dashboard screen. | Computed Historical Data | Displays historical CFO metrics. |
| DAT-001-a | Trung tâm & Ma trận sẵn sàng dữ liệu | Data readiness center and matrix. | Historical Data Governance | Shows data readiness status and manages data import governance. |
| DAT-002-a | Nạp dữ liệu Báo cáo tài chính | Financial statement data import screen. | Historical Data Governance | Imports historical financial statement data. |
| DAT-003-a | Nạp dữ liệu Tiền gửi Ngân hàng | Bank cash data import screen. | Historical Data Governance | Imports historical bank cash data. |
| DAT-004-a | Nạp dữ liệu Có thể thu/trả | Receivables/payables data import screen. | Historical Data Governance | Imports historical AR/AP data. |
| DAT-005-a | Nạp dữ liệu Giả định Dự báo | Forecast assumptions import screen. | Historical Data Governance | Imports historical forecast assumptions. |
| DAT-006-a | Nạp dữ liệu Lịch sử Bulk | Bulk history import screen. | Historical Data Governance | Imports bulk historical data (primary historical data import screen). |
| DAT-101-a | Kết nối nguồn & lịch nạp | Source connection and schedule screen. | Historical Data Governance | Manages source connections and load schedules (import governance). |
| DAT-102-a | Áp dụng Ánh xạ Dữ liệu | Data mapping screen. | Historical Data Governance | Maps source data to target schema (import governance). |
| DAT-103-a | Giám sát Dữ liệu | Data monitoring screen. | Historical Data Governance | Monitors data quality and load status (governance). |
| FRM-001-a | Thư viện Công thức | Formula library screen. | Not Historical | Formula catalog (current definitions). |
| FRM-002-a | Quản lý Công thức (Hỗ trợ — Dịch vụ miền) | Formula management screen. | Not Historical | Formula creation and management (current state). |
| FRM-101-a | Quản lý Biến số | Variable management screen. | Not Historical | Variable management for formulas (current state). |
| FRM-102-a | Môi trường Thử nghiệm | Test environment screen. | Not Historical | Formula testing environment (current state). |
| GOV-001-a | Chốt kỳ báo cáo & Quản trị dữ liệu | Period certification and data governance screen. | Historical Data Governance | Manages period certification and data governance (includes historical data governance aspects). |
| HOM-001-a | Trung tâm Ra quyết định Tài chính | Financial decision support hub. | Not Historical | Main dashboard (real-time or current state). |
| ORD-001-a | Quản lý Đơn hàng (Giao dịch — Kinh doanh) | Order management screen. | Business Historical Data | Shows historical order transactions and status. |
| ORD-002-a | Quản lý Đơn hàng (Giao dịch — Kinh doanh) | Order management screen. | Business Historical Data |  |
| ORD-002-b | Quản lý Đơn hàng (Giao dịch — Kinh doanh) | Order management screen. | Business Historical Data |  |
| PFL-001-a | Danh sách Danh mục đầu tư | Portfolio list screen. | Business Historical Data | Shows historical portfolio positions and performance. |
| PFL-002-a | Danh sách Danh mục đầu tư | Portfolio list screen. | Business Historical Data |  |
| PFL-002-b | Mô hình Danh mục đầu tư | Portfolio management screen (core domain model). | Business Historical Data | Shows historical portfolio holdings and transactions. |
| PFL-002-c | Mô hình Danh mục đầu tư | Portfolio management screen (core domain model). | Business Historical Data |  |
| PFL-002-d | Mô hình Danh mục đầu tư | Portfolio management screen (core domain model). | Business Historical Data |  |
| SEC-001-a | Dữ liệu Tham chiếu Thị trường (Hỗ trợ — Dữ liệu tham chiếu cốt lõi) | Market data reference screen. | Historical Data Source | Shows historical market data (prices, indicators) as reference data. |
| SEC-002-a | Dữ liệu Tham chiếu Thị trường (Hỗ trợ — Dữ liệu tham chiếu cốt lõi) | Market data reference screen. | Historical Data Source |  |
| SEC-002-b | Quản lý Chứng khoán (Mô hình — Mô hình miền) | Securities management screen. | Business Historical Data | Shows historical securities transactions and holdings. |
| SEC-003-a | Quản lý Chứng khoán (Hỗ trợ — Dịch vụ miền) | Securities management screen. | Business Historical Data |  |
| SET-001-b | Quản lý Người dùng (Hỗ trợ — Chung chung) | User management screen. | Not Historical | User management (current state). |
| SET-001-c | Quản lý Người dùng (Hỗ trợ — Chung chung) | User management screen. | Not Historical |  |
| SET-001-d | Quản lý Người dùng (Hỗ trợ — Chung chung) | User management screen. | Not Historical |  |
| SYS-101-a | Quyền kết nối & Lịch nạp (Hỗ trợ — Tập lệnh giao dịch) | Data governance (transaction script) screen. | Historical Data Governance | Manages data connections and load schedules (similar to DAT-101a). |
| SYS-102-a | Cài đặt (Hỗ trợ — Chung chung) | Settings screen. | Not Historical | General settings (current state). |
| SYS-103-a | Cài đặt (Hỗルト — Chung chung) | Settings screen. | Not Historical |  |
| SYS-104-a | Cài đặt (Hỗ trợ — Chung chung) | Settings screen. | Not Historical |  |
| SYS-105-a | Cài đặt (Hỗ trợ — Chung chung) | Settings screen. | Not Historical |  |
| SYS-106-a | Cấu hình Hệ thống | System configuration screen. | Not Historical | System configuration (current state). |
| SYS-107-a | Cài đặt (Hỗ trợ — Chung chung) | Settings screen. | Not Historical |  |
| TAX-001-a | Quản lý Thuế (Hỗ trợ — Dịch vụ miền) | Tax management screen. | Not Historical | Tax management (current state and historical filings?). |
| TAX-002-a | Quản lý Thuế (Hỗルト — Dịch vụ miền) | Tax management screen. | Not Historical |  |
| TSX-001-a | Bảng Đa kỳ (bảng × chart) | Time series multi-period workspace. | Computed Historical Data | Displays historical time-series data for metrics. |
| TSX-001-b | Tab Tối đa hoá Tiền tệ | Multi-currency tab. | Computed Historical Data | Shows historical multi-currency data. |
| TSX-001-c | Tab Xuất | Export tab. | Not Historical | Export function (not inherently historical). |
| TSX-002-a | Bảng Đa kỳ (bảng × chart) | Time series multi-period workspace. | Computed Historical Data |  |
| TSX-002-b | Phân tích Phương sai | Variance analysis screen. | Computed Historical Data | Shows historical variance analysis. |
| TSX-003-a | Bảng Đa kỳ (bảng × chart) | Time series multi-period workspace. | Computed Historical Data |  |
| TSX-101-a | Bộ metric yêu thích & dải kỳ mặc định | Favorite metrics and default period span. | Not Historical | Configuration of metrics and period (current state). |
| TSX-102-a | Cấu hình Period spine & horizon hệ thống | Period spine and horizon configuration screen. | Historical Data Governance | Configures the historical horizon and period settings (historical data governance). |
| UID-001-a | Trí tuệ Phân tích / Giải thích KPI (Hỗ trợ — Dịch vụ miền) | Analytics intelligence / KPI explain screen. | Computed Historical Data | Explains historical KPIs and their trends. |
| UID-002-a | Trí tuệ Phân tích (Hỗ trợ — Dịch vụ miền) | Analytics intelligence screen. | Computed Historical Data |  |

## Gap Analysis

Based on the inventory, the following gaps in historical data management are identified:

### 1. Missing Historical Data Governance Screens
- **Data Validation Screen**: No dedicated screen for validating historical data (e.g., viewing validation errors, correcting validation issues).
- **Data Correction Screen**: No dedicated screen for managing historical data corrections (beyond the correction chain mechanism).
- **Data Audit Trail Screen**: No dedicated screen for viewing the audit trail of historical data changes (who changed what and when).
- **Data Versioning Screen**: No dedicated screen for viewing and managing different versions of historical data (e.g., restoring to a previous version).

### 2. Missing Historical Data Source Screens
- **Historical Price Screen**: No dedicated screen for viewing and managing historical prices (e.g., historical security prices, historical index levels).
- **Historical Indicator Screen**: No dedicated screen for viewing and managing historical economic indicators (e.g., historical GDP, inflation rates).
- **Historical Exchange Rate Screen**: No dedicated screen for viewing and managing historical exchange rates.

### 3. Missing Business Historical Data Screens
- **Position History Screen**: No dedicated screen for viewing historical portfolio positions over time (beyond the current position snapshot in PFL screens).
- **Transaction History Screen (Generic)**: While some screens show transaction history (e.g., CAS-001, ORD-001), there is no generic transaction history screen that spans multiple data types (e.g., cash flows, orders, transactions) in a unified view.
- **Order History Screen**: While ORD screens show order history, there is no dedicated screen for viewing historical order lifecycle and execution details.

### 4. Missing Computed Historical Data Screens
- **Historical Metric Definition Screen**: No dedicated screen for defining and managing historical metrics (beyond the metric definition in TSX subsystem, which is not exposed as a screen).
- **Historical Correlation Screen**: No dedicated screen for viewing historical correlations between metrics.
- **Historical Regression Screen**: No dedicated screen for viewing historical regression analysis.

### 5. Incomplete Historical Data Import Screens
- While we have import screens for specific data types (financial statements, bank cash, AR/AP, forecast assumptions, bulk history), there is no unified import management screen that provides a holistic view of all import activities, schedules, and statuses.

### 6. Missing Historical Data Quality Screens
- No dedicated screen for monitoring historical data quality metrics (e.g., data completeness, timeliness, accuracy) over time.

## Recommended Actions

To address these gaps, the following new screens should be considered for design and implementation:

### New Historical Data Governance Screens
1. **Historical Data Validation Screen** (DAT-104-a): View and manage validation errors for historical data imports.
2. **Historical Data Correction Screen** (DAT-105-a): Manage the correction process for historical data.
3. **Historical Data Audit Trail Screen** (DAT-106-a): View the audit trail of historical data changes.
4. **Historical Data Versioning Screen** (DAT-107-a): View and manage different versions of historical data.

### New Historical Data Source Screens
1. **Historical Price Screen** (SEC-004-a): View and manage historical security prices and index levels.
2. **Historical Indicator Screen** (TSX-003-a): View and manage historical economic indicators (note: TSX-003 already exists but is a time-series workspace; consider a dedicated indicator management screen).
3. **Historical Exchange Rate Screen** (CAS-103-a): View and manage historical exchange rates.

### New Business Historical Data Screens
1. **Position History Screen** (PFL-003-a): View historical portfolio holdings over time.
2. **Generic Transaction History Screen** (CAS-104-a): Unified view of historical transactions across data types.
3. **Order History Screen** (ORD-003-a): Detailed view of historical order lifecycle and execution.

### New Computed Historical Data Screens
1. **Historical Metric Definition Screen** (TSX-103-a): Define and manage historical metrics (if not already covered by existing TSX screens).
2. **Historical Correlation Screen** (TSX-104-a): View historical correlations between metrics.
3. **Historical Regression Screen** (TSX-105-a): View historical regression analysis.

### Enhanced Historical Data Import Screens
1. **Import Management Dashboard** (DAT-108-a): Holistic view of all import activities, schedules, and statuses.

### New Historical Data Quality Screens
1. **Historical Data Quality Screen** (DAT-109-a): Monitor historical data quality metrics over time.

## Notes
- Some of these gaps may be addressed by existing screens that are not clearly categorized (e.g., the existing TSX screens may already provide some historical metric definition capabilities).
- The inventory and gap analysis are based on the available SPEC files and entity design.md files. Further investigation may reveal additional screens or refine the categorization.
- The recommended new screens are proposals and should be validated against user needs and business requirements.
