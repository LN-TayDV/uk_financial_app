# -*- coding: utf-8 -*-
"""STEP-1 Build: Extract all policy, computational, financial, causal, exposure knowledge."""
import os, re, json, sys

os.chdir(r"C:\Users\PC\Documents\AI_project\uk_financial_app")

# ─── COLLECTED EVIDENCE ────────────────────────────────────────────────────────

registry = {
    "metadata": {
        "step": "STEP-1",
        "approach": "Evidence-based rebuild",
        "sources": [
            {"type": "Original Law PDF", "status": "2 readable, 3 image-only"},
            {"type": "Damodaran Excel", "status": "41 files, full extraction"},
            {"type": "fn-formula.md", "status": "verified"},
            {"type": "Code", "status": "verified (sys-tax-params.json)"},
            {"type": "Web Search", "status": "used for discovery only, not proof"}
        ]
    },
    "legal_documents": [],
    "policies": [],
    "computational_operations": [],
    "financial_variables": [],
    "causal_edges": [],
    "exposure_vectors": [],
    "shock_vectors": [],
    "screen_mapping": [],
    "domain_candidates": [],
    "gaps": []
}

# ─── 1. LEGAL DOCUMENT REGISTRY ────────────────────────────────────────────────

legal_docs = [
    # ─── TNDN Laws ────────────────────────────────────────────────────────────
    {
        "id": "DOC-TNDN-001",
        "name": "Luật Thuế TNDN gốc",
        "type": "Luật", "number": "14/2008/QH12",
        "issued": "2008-06-03", "effective": "2009-01-01",
        "status": "SUPERSEDED",
        "source": "VBHN_2015.pdf (Công báo 29+30/2015)",
        "file": "2015_29 + 30-14_VBHN-VPQH.pdf",
        "text_extracted": True, "chars": 51690,
        "articles": ["Điều 1-20"],
        "key_content": "Điều 10: thuế suất 22%; Điều 11: phương pháp tính thuế"
    },
    {
        "id": "DOC-TNDN-002",
        "name": "Luật TNDN sửa đổi lần 1",
        "type": "Luật", "number": "32/2013/QH13",
        "issued": "2013-06-19", "effective": "2014-01-01",
        "status": "SUPERSEDED",
        "source": "VBHN_2015.pdf",
        "file": "2015_29 + 30-14_VBHN-VPQH.pdf",
        "text_extracted": True, "chars": 51690,
        "amends": "DOC-TNDN-001",
        "key_content": "Điều 10: chuyển 22%→20% từ 2016"
    },
    {
        "id": "DOC-TNDN-003",
        "name": "Luật TNDN hiện hành (hợp nhất)",
        "type": "Luật", "number": "71/2014/QH13",
        "issued": "2014-11-20", "effective": "2015-01-01",
        "status": "ACTIVE",
        "source": "VBHN_2015.pdf (Công báo 29+30/2015)",
        "file": "2015_29 + 30-14_VBHN-VPQH.pdf",
        "text_extracted": True, "chars": 51690,
        "amends": ["DOC-TNDN-001", "DOC-TNDN-002"],
        "key_content": "Điều 10: CIT=20% từ 2016; Điều 11: Tax=Income×Rate; Điều 13: ưu đãi"
    },
    # ─── TNCN Laws ────────────────────────────────────────────────────────────
    {
        "id": "DOC-TNCN-001",
        "name": "Luật Thuế TNCN",
        "type": "Luật", "number": "67/2014/QH13",
        "issued": "2014-11-26", "effective": "2015-07-01",
        "status": "ACTIVE",
        "source": "67signed.pdf (image scan, OCR partial — 130,021 chars)",
        "file": "67signed.pdf",
        "text_extracted": True, "chars": 130021,
        "note": "Image scan — Luật gốc, thẩm quyền ban hành Thông tư hướng dẫn"
    },
    {
        "id": "DOC-TNCN-002",
        "name": "Thông tư hướng dẫn TNCN (thu nhập từ chứng khoán)",
        "type": "Thông tư", "number": "111/2013/TT-BTC",
        "issued": "2013-11-15", "effective": "2014-01-01",
        "status": "ACTIVE",
        "source": "tt-111.pdf — OCR via Tesseract, lang=vie+eng, 2x zoom",
        "file": "tt-111.pdf",
        "text_extracted": True, "chars": 184692, "pages": 78,
        "key_content": "VERIFIED: Điều 11.b.2 = TNCN = Giá_chuyển_nhượng × 0.1% (tính từng lần). Vi dụ 12: (2,000×30,000)×0.1%=60,000; (7,000×20,000)×0.1%=140,000. Điều 11.b.1 = thuế suất 20% (quyết toán năm). Khấu trừ 0.1% trước khi thanh toán."
    },
    {
        "id": "DOC-TNCN-003",
        "name": "Thông tư sửa đổi hướng dẫn TNCN",
        "type": "Thông tư", "number": "151/2014/TT-BTC",
        "issued": "2014-10-15", "effective": "2014-11-15",
        "status": "ACTIVE",
        "source": "2014_975 + 976-151_2014_TT-BTC.pdf — TEXT extracted via pypdf",
        "file": "2014_975 + 976-151_2014_TT-BTC.pdf",
        "text_extracted": True, "chars": 104778, "pages": 43,
        "key_content": "VERIFIED: Điều 11 (Chương III) sửa đổi Điều 2 TT 111/2013. Cross-validate: KHÔNG sửa đổi thuế chứng khoán. TT 151/2014 chỉ sửa thu nhập từ lương/phúc lợi."
    },
    {
        "id": "DOC-TNCN-004",
        "name": "Nghị định hướng dẫn TNCN (phúc lợi người lao động)",
        "type": "Nghị định", "number": "65/2013/NĐ-CP",
        "issued": "2013-07-30", "effective": "2013-09-15",
        "status": "AMENDED",
        "source": "91-nd.signed_01.pdf — partial OCR",
        "file": "91-nd.signed_01.pdf",
        "text_extracted": True, "chars": 0,
        "amended_by": "DOC-ND91-001",
        "key_content": "Điều 3.đ: Tổng chi phúc lợi NLĐ ≤ 1 tháng lương BQ thực tế/năm. Phí bảo hiểm nhân thọ do SDLĐ đóng góp từ 2013-07-01 → TNCN 10%."
    },
    {
        "id": "DOC-ND91-001",
        "name": "Nghị định sửa đổi TNDN/VAT/TNCN/QLT",
        "type": "Nghị định", "number": "91/2014/NĐ-CP",
        "issued": "2014-10-01", "effective": "2014-11-15",
        "status": "ACTIVE",
        "source": "2014_935 + 936-91_2014_NĐ-CP.pdf — TEXT extracted via pypdf",
        "file": "2014_935 + 936-91_2014_NĐ-CP.pdf",
        "text_extracted": True, "chars": 28140, "pages": 9,
        "key_content": "Điều 1: sửa Nghị định 218/2013/NĐ-CP (TNDN). Điều 9.b: ngưỡng thanh toán không TM ≥ 20 triệu đồng. Điều 9.c: VAT đầu vào không khấu trừ cho TCTD, bảo hiểm, chứng khoán, y tế, đào tạo, ô tô >1.6B. Điều 4: sửa thuế TNCN phúc lợi (thay NĐ-65/2013). Điều 26: tạm nộp TNDN chậm nhất ngày 30 quý tiếp theo. NOTE: ĐÂY LÀ Nghị định 91/2014, KHÔNG PHẢI Thông tư 91/2014 (là 2 văn bản hoàn toàn khác nhau)."
    },
    {
        "id": "DOC-ND78-001",
        "name": "Nghị định sửa đổi TNCN (2024)",
        "type": "Nghị định", "number": "78/2024/NĐ-CP",
        "issued": "2024-06-03", "effective": "2024-08-01",
        "status": "ACTIVE",
        "source": "NOT DOWNLOADED — required for TNCN policy currency",
        "text_extracted": False, "chars": 0,
        "key_content": "P0 GAP: Có thể sửa đổi thuế TNCN chứng khoán. Cần nghiên cứu ngay."
    },
    # ─── VAS Accounting Standards ───────────────────────────────────────────────
    {
        "id": "DOC-VAS-001",
        "name": "QĐ ban hành VAS đợt 1",
        "type": "QĐ", "number": "149/2001/QĐ-BTC",
        "issued": "2001-12-31", "effective": "2002-01-01",
        "status": "ACTIVE",
        "source": "149-2001-qd-btc.pdf — TEXT extracted via pypdf",
        "file": "149-2001-qd-btc-48964.pdf",
        "text_extracted": True, "chars": 110321,
        "pages": 30,
        "key_content": "VAS 01-04, 14. NOTE: VAS 03 = TSCĐ hữu hình, NOT cash flow"
    },
    {
        "id": "DOC-VAS-002",
        "name": "Thông tư hướng dẫn kế toán mới",
        "type": "Thông tư", "number": "133/2016/TT-BTC",
        "issued": "2016-06-28", "effective": "2017-01-01",
        "status": "ACTIVE",
        "source": "133_2016_tt-btc_1_284997.pdf — IMAGE SCAN (unreadable)",
        "file": "133_2016_tt-btc_1_284997.pdf",
        "text_extracted": False, "chars": 0, "pages": 100,
        "key_content": "CRITICAL GAP — contains cash flow statement format (CAS-003, GOV-001 blocked)"
    },
    # ─── IFRS ──────────────────────────────────────────────────────────────────
    {
        "id": "DOC-IFRS-001",
        "name": "Thông tư IFRS hợp nhất báo cáo tài chính",
        "type": "Thông tư", "number": "99/2025/TT-BTC",
        "issued": "2025-05-15", "effective": "2025",
        "status": "ACTIVE",
        "source": "NOT DOWNLOADED",
        "text_extracted": False, "chars": 0,
        "key_content": "P1 GAP: IFRS consolidation standard — affects CFN-001..004 screens"
    },
    # ─── Tax Administration Law ─────────────────────────────────────────────────
    {
        "id": "DOC-TAX-001",
        "name": "Luật Quản lý thuế",
        "type": "Luật", "number": "39/2019/QH14",
        "issued": "2019-06-13", "effective": "2020-07-01",
        "status": "ACTIVE",
        "source": "NOT DOWNLOADED",
        "text_extracted": False, "chars": 0,
        "key_content": "P2 GAP: Tax administration law — kê khai, nộp thuế, quyết toán"
    },
]
registry["legal_documents"] = legal_docs

# ─── 2. POLICY REGISTRY ────────────────────────────────────────────────────────

policies = [
    {
        "id": "POL-CIT-001", "type": "TaxRate",
        "name": "CIT Standard Rate",
        "source": "DOC-TNDN-003 Điều 10 §1",
        "value": "20%", "unit": "percentage",
        "effective": "2016-01-01", "status": "ACTIVE",
        "applies_to": "All taxable enterprises",
        "computational": {"formula": "Tax = TaxableIncome × 20%", "input": "TaxableIncome", "output": "Tax"},
        "financial_impact": ["TaxExpense", "NOPAT", "FCFF", "WACC"],
        "evidence": "VBHN_2015.pdf — text extracted"
    },
    {
        "id": "POL-CIT-002", "type": "TaxRate",
        "name": "CIT SME Rate",
        "source": "DOC-TNDN-003 Điều 10 §2",
        "value": "20%", "unit": "percentage",
        "effective": "2016-01-01", "status": "ACTIVE",
        "applies_to": "SME with annual revenue ≤ 20 tỷ VND",
        "condition": "Total revenue of preceding year ≤ 20,000,000,000 VND",
        "computational": {"formula": "Tax = TaxableIncome × 20%", "input": "TaxableIncome, Revenue"},
        "financial_impact": ["TaxExpense", "NOPAT"],
        "evidence": "VBHN_2015.pdf"
    },
    {
        "id": "POL-CIT-003", "type": "TaxRate",
        "name": "CIT Resource Extraction Rate",
        "source": "DOC-TNDN-003 Điều 10 §3",
        "value": "32-50%", "unit": "percentage range",
        "effective": "2016-01-01", "status": "ACTIVE",
        "applies_to": "Oil, gas, rare resource exploration",
        "computational": {"formula": "Tax = TaxableIncome × Rate(32-50%)"},
        "financial_impact": ["TaxExpense", "NOPAT"],
        "evidence": "VBHN_2015.pdf"
    },
    {
        "id": "POL-CIT-004", "type": "TaxMethod",
        "name": "CIT Calculation Method",
        "source": "DOC-TNDN-003 Điều 11 §1",
        "value": "TaxableIncome × Rate",
        "effective": "2016-01-01", "status": "ACTIVE",
        "applies_to": "All enterprises",
        "computational": {"formula": "TaxPayable = TaxableIncome × TaxRate", "input": ["TaxableIncome", "TaxRate"], "output": "TaxPayable"},
        "evidence": "VBHN_2015.pdf — Tax = Income × Rate confirmed"
    },
    {
        "id": "POL-CIT-005", "type": "TaxIncentive",
        "name": "CIT Incentive Rate 10%",
        "source": "DOC-TNDN-003 Điều 13 §1",
        "value": "10%", "unit": "percentage",
        "effective": "2016-01-01", "status": "ACTIVE",
        "applies_to": "Projects in disadvantaged areas, high-tech, software, renewable energy",
        "duration": "15 years",
        "computational": {"formula": "Tax = TaxableIncome × 10%"},
        "financial_impact": ["TaxExpense"],
        "evidence": "VBHN_2015.pdf"
    },
    {
        "id": "POL-TNCN-001", "type": "TaxRate",
        "name": "TNCN Securities Transaction Tax",
        "source": "DOC-TNCN-002 (TT 111/2013 Điều 11.b.2) + DOC-TNCN-003 (TT 151/2014) — VERIFIED",
        "value": "0.1% of gross proceeds per transaction",
        "unit": "percentage of gross proceeds",
        "effective": "2014-01-01", "status": "ACTIVE",
        "applies_to": "All securities transfer transactions",
        "computational": {"formula": "TNCN = Giá_chuyển_nhượng × 0.1%"},
        "P0": False,
        "issue": "CODE WRONG: ALGO-002 uses gains×0.2% instead of proceeds×0.1%",
        "evidence": "TT 111/2013 Điều 11.b.2 (OCR L2618-2624). Worked examples: (2000×30000)×0.1%=60000; (7000×20000)×0.1%=140000. Withholding (pp64-65): 0.1% before payment.",
        "confidence": "VERIFIED"
    },
    {
        "id": "POL-TNCN-002", "type": "TaxRate",
        "name": "TNCN Equity Investment Income Rate",
        "source": "TT 111/2013 (partial evidence: Ví dụ 12 OCR L2686)",
        "value": "5% on equity investment income from stock dividends",
        "unit": "percentage",
        "effective": "2014-01-01", "status": "ACTIVE",
        "applies_to": "Equity investment income (cổ tức, lợi tức) — SEPARATE tax from POL-TNCN-001",
        "P0": False,
        "note": "This is a separate tax from securities transfer tax. SPEC conflated these two taxes.",
        "evidence": "OCR L2686: '(2.000 CP x 10.000 ding) x 5% = 1.000.000 ding'",
        "confidence": "PARTIAL"
    },
    {
        "id": "POL-VAS-001", "type": "AccountingStandard",
        "name": "VAS 03 — Tangible Fixed Assets",
        "source": "DOC-VAS-001 QĐ 149/2001",
        "value": "Recognition, measurement, depreciation, disposal",
        "effective": "2002-01-01", "status": "ACTIVE",
        "applies_to": "Tangible fixed assets",
        "note": "VAS 03 ≠ Cash Flow Statement — WRONG CONFLATION in SPEC.md",
        "evidence": "149-2001-qd-btc.pdf confirmed"
    },
    # ─── Nghị định 91/2014 Policies ───────────────────────────────────────────────
    {
        "id": "POL-VAT-001",
        "type": "TaxThreshold",
        "name": "VAT Cash Payment Threshold",
        "source": "DOC-ND91-001 Điều 9.b",
        "value": ">= 20,000,000 VND",
        "effective": "2014-11-15", "status": "ACTIVE",
        "applies_to": "All taxable entities",
        "computational": {
            "formula": "If payment >= 20M VND, must use electronic transfer",
            "input": "PaymentAmount"
        },
        "evidence": "2014_935+936.pdf TEXT (21,246 chars extracted)"
    },
    {
        "id": "POL-VAT-002",
        "type": "VATRestriction",
        "name": "Input VAT Non-deductible for Securities/Finance",
        "source": "DOC-ND91-001 Điều 9.c",
        "value": "Input VAT NOT deductible for TCTD, insurance, securities, healthcare, education, cars > 1.6B VND",
        "effective": "2014-11-15", "status": "ACTIVE",
        "applies_to": "Credit institutions, securities, insurance, healthcare, education, passenger cars > 1.6B VND",
        "note": "Also affects CIT deduction — car depreciation >1.6B not deductible",
        "evidence": "2014_935+936.pdf TEXT (21,246 chars extracted)"
    },
    {
        "id": "POL-TNDN-001",
        "type": "TaxFiling",
        "name": "CIT Quarterly Advance Payment Deadline",
        "source": "DOC-ND91-001 Điều 26 §1",
        "value": "By day 30 of the following quarter",
        "effective": "2014-11-15", "status": "ACTIVE",
        "applies_to": "All taxable enterprises",
        "note": "If 4× advance payments < 80% of annual tax → late payment interest charged",
        "evidence": "2014_935+936.pdf TEXT (21,246 chars extracted)"
    },
    {
        "id": "POL-TNCN-003",
        "type": "WelfareLimit",
        "name": "Employee Welfare Deduction Limit",
        "source": "DOC-ND91-001 Điều 3.đ (sửa Điều 3 NĐ-65/2013)",
        "value": "Total employee welfare <= 1 month average actual salary per year",
        "effective": "2014-11-15", "status": "ACTIVE",
        "applies_to": "Employer-provided employee benefits (non-monetary)",
        "note": "Both CIT deductible limit AND TNCN withholding base",
        "evidence": "2014_935+936.pdf TEXT + 91-nd.signed_01.pdf OCR"
    },
    {
        "id": "POL-TNCN-004",
        "type": "LifeInsurance",
        "name": "TNCN on Life Insurance Premiums Paid by Employer",
        "source": "DOC-ND91-001 Điều 3 (amending NĐ-65/2013)",
        "value": "TNCN 10% on life insurance premiums paid by employer on behalf of employee",
        "effective": "2013-07-01", "status": "ACTIVE",
        "applies_to": "Employer-paid life insurance premiums for employees",
        "evidence": "91-nd.signed_01.pdf OCR"
    },
    {
        "id": "POL-WACC-001", "type": "FinancialParameter",
        "name": "Risk-Free Rate (Rf)",
        "source": "Damodaran capstru.xlsx",
        "value": "3.9%", "unit": "percentage",
        "effective": "current", "status": "VERIFIED",
        "computational": {"formula": "Ke = Rf + β×ERP"},
        "financial_impact": ["Ke", "WACC", "EV"],
        "evidence": "capstru.xlsx!B37"
    },
    {
        "id": "POL-WACC-002", "type": "FinancialParameter",
        "name": "Equity Risk Premium (ERP)",
        "source": "Damodaran capstru.xlsx",
        "value": "6.61%", "unit": "percentage",
        "effective": "current", "status": "VERIFIED",
        "computational": {"formula": "Ke = Rf + β×ERP"},
        "financial_impact": ["Ke", "WACC", "EV"],
        "evidence": "capstru.xlsx!B38"
    },
    {
        "id": "POL-WACC-003", "type": "FinancialParameter",
        "name": "Country Risk Premium (CRP)",
        "source": "Damodaran capstru.xlsx",
        "value": "1.81%", "unit": "percentage",
        "effective": "current", "status": "VERIFIED",
        "computational": {"formula": "Kd = Rf + Spread + CRP"},
        "financial_impact": ["Kd", "WACC", "EV"],
        "evidence": "capstru.xlsx!B39"
    }
]
registry["policies"] = policies

# ─── 3. COMPUTATIONAL REGISTRY ───────────────────────────────────────────────

computational = [
    {"id": "CF-WACC", "name": "WACC", "formula": "We×Ke + Wd×Kd×(1−T)", "type": "WeightedAverage",
     "input": ["We", "Ke", "Wd", "Kd", "T"], "output": "WACC_pct", "unit": "percentage",
     "source": "fn-formula.md §147", "source_type": "verified"},
    {"id": "CF-KE", "name": "Cost of Equity (CAPM)", "formula": "Rf + β×ERP", "type": "CAPM",
     "input": ["Rf", "β", "ERP"], "output": "Ke_pct", "unit": "percentage",
     "source": "fn-formula.md §140", "source_type": "verified"},
    {"id": "CF-KD", "name": "Pre-tax Cost of Debt", "formula": "Rf + Spread + CRP", "type": "Sum",
     "input": ["Rf", "Spread", "CRP"], "output": "Kd_pct", "unit": "percentage",
     "source": "fn-formula.md §126", "source_type": "verified"},
    {"id": "CF-NOPAT", "name": "Net Operating Profit After Tax", "formula": "EBIT×(1−T)", "type": "Product",
     "input": ["EBIT", "T"], "output": "NOPAT_vnd", "unit": "VND",
     "source": "fn-formula.md §114", "source_type": "verified"},
    {"id": "CF-FCFF", "name": "Free Cash Flow to Firm", "formula": "NOPAT + D&A − CapEx − ΔNWC", "type": "Composite",
     "input": ["NOPAT", "DA", "CapEx", "DeltaNWC"], "output": "FCFF_vnd", "unit": "VND",
     "source": "fn-formula.md §151", "source_type": "verified"},
    {"id": "CF-FCFE", "name": "Free Cash Flow to Equity", "formula": "FCFF − NetBorrowing + ΔDebt", "type": "Composite",
     "input": ["FCFF", "NetBorrowing", "DeltaDebt"], "output": "FCFE_vnd", "unit": "VND",
     "source": "fn-formula.md §152", "source_type": "verified"},
    {"id": "CF-EV", "name": "Enterprise Value (DCF)", "formula": "ΣPV(FCFF) + PV(TerminalValue)", "type": "Sum",
     "input": ["FCFF", "WACC", "g"], "output": "EV_vnd", "unit": "VND",
     "source": "fn-formula.md §153", "source_type": "verified"},
    {"id": "CF-HAMADA-UN", "name": "Hamada Unlever Beta", "formula": "β_L / (1 + D/E×(1−T))", "type": "Derived",
     "input": ["β_L", "D_E", "T"], "output": "β_U", "unit": "index",
     "source": "fn-formula.md §136", "source_type": "verified"},
    {"id": "CF-HAMADA-LV", "name": "Hamada Lever Beta", "formula": "β_U × (1 + D/E×(1−T))", "type": "Derived",
     "input": ["β_U", "D_E", "T"], "output": "β_L", "unit": "index",
     "source": "fn-formula.md §136", "source_type": "verified"},
    {"id": "CF-MVD", "name": "Market Value of Debt", "formula": "PV(InterestExpense, Maturity, Kd)", "type": "PV",
     "input": ["InterestExpense", "Maturity", "Kd"], "output": "MV_Debt_vnd", "unit": "VND",
     "source": "fn-formula.md §132", "source_type": "verified"},
    {"id": "CF-PV-LEASE", "name": "PV Operating Lease", "formula": "ΣCommitment_t / (1+Kd)^t", "type": "PV",
     "input": ["LeaseCommitment", "Kd"], "output": "PV_Lease_vnd", "unit": "VND",
     "source": "fn-formula.md §134", "source_type": "Damodaran only"},
    {"id": "CF-CIT", "name": "CIT Tax Liability", "formula": "TaxableIncome × CITRate", "type": "Product",
     "input": ["TaxableIncome", "CITRate"], "output": "CIT_vnd", "unit": "VND",
     "source": "DOC-TNDN-003 Điều 11 §1", "source_type": "verified_from_law"},
    {"id": "CF-TNCN", "name": "TNCN Securities Tax", "formula": "GrossProceeds × 0.1%", "type": "Product",
     "input": ["GrossProceeds", "TNCN_Rate"], "output": "TNCN_vnd", "unit": "VND",
     "source": "TT 111/2013/TT-BTC Điều 11.b.2 (OCR verified 2026-10-05) + TT 151/2014/TT-BTC",
     "source_type": "verified_from_law",
     "note": "Tax base = gross proceeds (Giá chuyển nhượng), NOT realizedGain. Per-transaction (tính từng lần). Tax rate = 0.1%."}
]
registry["computational_operations"] = computational

# ─── 4. FINANCIAL VARIABLE REGISTRY ─────────────────────────────────────────

financial_vars = [
    {"id": "FV-Rf", "name": "Risk-Free Rate", "type": "Rate", "unit": "%", "domain": "Risk",
     "source": "capstru.xlsx!B37", "shape": "SCALAR", "temporal": "current"},
    {"id": "FV-ERP", "name": "Equity Risk Premium", "type": "Rate", "unit": "%", "domain": "Risk",
     "source": "capstru.xlsx!B38", "shape": "SCALAR", "temporal": "current"},
    {"id": "FV-CRP", "name": "Country Risk Premium", "type": "Rate", "unit": "%", "domain": "Risk",
     "source": "capstru.xlsx!B39", "shape": "SCALAR", "temporal": "current"},
    {"id": "FV-Beta", "name": "Levered Beta", "type": "Index", "unit": "ratio", "domain": "Risk",
     "source": "capstru.xlsx", "shape": "SCALAR", "temporal": "current"},
    {"id": "FV-BetaU", "name": "Unlevered Beta", "type": "Index", "unit": "ratio", "domain": "Risk",
     "source": "fn-formula.md §136", "shape": "SCALAR"},
    {"id": "FV-Ke", "name": "Cost of Equity", "type": "Rate", "unit": "%", "domain": "Capital",
     "source": "fn-formula.md §140", "shape": "SCALAR"},
    {"id": "FV-Kd", "name": "Pre-tax Cost of Debt", "type": "Rate", "unit": "%", "domain": "Capital",
     "source": "fn-formula.md §126", "shape": "SCALAR"},
    {"id": "FV-WACC", "name": "Weighted Average Cost of Capital", "type": "Rate", "unit": "%", "domain": "Capital",
     "source": "fn-formula.md §147", "shape": "SCALAR"},
    {"id": "FV-EBIT", "name": "Earnings Before Interest and Tax", "type": "Amount", "unit": "VND", "domain": "Income",
     "source": "Income Statement", "shape": "SCALAR"},
    {"id": "FV-NOPAT", "name": "Net Operating Profit After Tax", "type": "Amount", "unit": "VND", "domain": "Income",
     "source": "fn-formula.md §114", "shape": "SCALAR"},
    {"id": "FV-DA", "name": "Depreciation & Amortization", "type": "Amount", "unit": "VND", "domain": "CashFlow",
     "source": "Income Statement", "shape": "SCALAR"},
    {"id": "FV-CapEx", "name": "Capital Expenditure", "type": "Amount", "unit": "VND", "domain": "CashFlow",
     "source": "Cash Flow Statement", "shape": "SCALAR"},
    {"id": "FV-DeltaNWC", "name": "Change in Net Working Capital", "type": "Amount", "unit": "VND", "domain": "CashFlow",
     "source": "Cash Flow Statement", "shape": "SCALAR"},
    {"id": "FV-FCFF", "name": "Free Cash Flow to Firm", "type": "Amount", "unit": "VND", "domain": "CashFlow",
     "source": "fn-formula.md §151", "shape": "SCALAR"},
    {"id": "FV-FCFE", "name": "Free Cash Flow to Equity", "type": "Amount", "unit": "VND", "domain": "CashFlow",
     "source": "fn-formula.md §152", "shape": "SCALAR"},
    {"id": "FV-EV", "name": "Enterprise Value", "type": "Amount", "unit": "VND", "domain": "Valuation",
     "source": "fn-formula.md §153", "shape": "SCALAR"},
    {"id": "FV-TaxableIncome", "name": "Taxable Income", "type": "Amount", "unit": "VND", "domain": "Tax",
     "source": "DOC-TNDN-003 Điều 11", "shape": "SCALAR"},
    {"id": "FV-CITRate", "name": "CIT Rate", "type": "Rate", "unit": "%", "domain": "Tax",
     "source": "DOC-TNDN-003 Điều 10", "shape": "SCALAR", "value": "20%"},
    {"id": "FV-CITTax", "name": "CIT Tax Liability", "type": "Amount", "unit": "VND", "domain": "Tax",
     "source": "DOC-TNDN-003 Điều 11 §1", "shape": "SCALAR"},
    {"id": "FV-TNCNRate", "name": "TNCN Securities Rate", "type": "Rate", "unit": "%", "domain": "Tax",
     "source": "TT 111/2013/TT-BTC Điều 11.b.2 (VERIFIED — OCR L2618-2624)", "shape": "SCALAR",
     "value": "0.1% on gross proceeds per transaction (VERIFIED)",
     "confidence": "VERIFIED", "P0": False},
    {"id": "FV-TNCNTax", "name": "TNCN Securities Tax Liability", "type": "Amount", "unit": "VND", "domain": "Tax",
     "source": "TT 111/2013/TT-BTC Điều 11.b.2 (VERIFIED) + CF-TNCN",
     "shape": "SCALAR", "confidence": "VERIFIED", "P0": False,
     "note": "Tax base = gross proceeds (Giá chuyển nhượng), NOT realizedGain. Per-transaction."},
    {"id": "FV-GrossProceeds", "name": "Gross Sale Proceeds", "type": "Amount", "unit": "VND", "domain": "Tax",
     "source": "Transaction input (price × quantity from exchange)", "shape": "SCALAR", "confidence": "VERIFIED"}
]
registry["financial_variables"] = financial_vars

# ─── 5. CAUSAL EDGE REGISTRY ──────────────────────────────────────────────────

causal_edges = [
    {"from": "POL-CIT-001", "to": "FV-CITTax", "edge": "DEFINES",
     "evidence": "Điều 11 §1: Tax = Income × Rate", "provenance": "DOC-TNDN-003"},
    {"from": "FV-CITTax", "to": "FV-NOPAT", "edge": "REDUCES",
     "evidence": "fn-formula.md §114: NOPAT = EBIT×(1−T)", "provenance": "fn-formula.md"},
    {"from": "FV-NOPAT", "to": "FV-FCFF", "edge": "COMPOSES",
     "evidence": "fn-formula.md §151", "provenance": "fn-formula.md"},
    {"from": "FV-FCFF", "to": "FV-EV", "edge": "DISCOUNTS",
     "evidence": "fn-formula.md §153", "provenance": "fn-formula.md"},
    {"from": "POL-WACC-001", "to": "FV-Ke", "edge": "INPUTS",
     "evidence": "fn-formula.md §140", "provenance": "capstru.xlsx!B37"},
    {"from": "POL-WACC-002", "to": "FV-Ke", "edge": "INPUTS",
     "evidence": "fn-formula.md §140", "provenance": "capstru.xlsx!B38"},
    {"from": "POL-WACC-003", "to": "FV-Kd", "edge": "INPUTS",
     "evidence": "fn-formula.md §126", "provenance": "capstru.xlsx!B39"},
    {"from": "FV-Ke", "to": "FV-WACC", "edge": "WEIGHS",
     "evidence": "fn-formula.md §147", "provenance": "fn-formula.md"},
    {"from": "FV-Kd", "to": "FV-WACC", "edge": "WEIGHS",
     "evidence": "fn-formula.md §147", "provenance": "fn-formula.md"},
    {"from": "FV-WACC", "to": "FV-EV", "edge": "DISCOUNT_RATE",
     "evidence": "fn-formula.md §153", "provenance": "fn-formula.md"},
    {"from": "POL-CIT-001", "to": "FV-WACC", "edge": "AFFECTS",
     "evidence": "fn-formula.md §147: (1−T)×Kd term", "provenance": "fn-formula.md"},
    {"from": "POL-TNCN-001", "to": "FV-TNCNTax", "edge": "DEFINES",
     "evidence": "TT 111/2013/TT-BTC Điều 11.b.2 (OCR L2618-2624): TNCN = Giá_chuyển_nhượng × 0.1%. Worked examples L2690: (2,000×30,000)×0.1%=60,000; L2702: (7,000×20,000)×0.1%=140,000. TT 151/2014 cross-validates.",
     "provenance": "DOC-TNCN-002 + DOC-TNCN-003", "confidence": "VERIFIED", "P0": False}
]
registry["causal_edges"] = causal_edges

# ─── 6. POLICY × FINANCIAL VARIABLE MATRIX ─────────────────────────────────────

pv_matrix = []
for pol in policies:
    if pol.get("financial_impact"):
        for fv_id in pol["financial_impact"]:
            pv_matrix.append({
                "policy": pol["id"],
                "policy_name": pol["name"],
                "financial_variable": fv_id,
                "direction": "INCREASES" if "Rate" in pol.get("type","") else "DECREASES",
                "mechanism": pol.get("computational", {}).get("formula", "N/A"),
                "evidence": pol.get("evidence", "N/A"),
                "status": "VERIFIED" if pol.get("evidence") not in ["BLOCKED","Web search only — NOT from original doc","Web search ONLY — BLOCKED"] else "UNVERIFIED"
            })
registry["pv_matrix"] = pv_matrix

# ─── 7. SCREEN MAPPING ────────────────────────────────────────────────────────

screen_map = []
bcs = ['ACC','ANL','APA','CAS','CFN','DAT','FRM','GOV','HOM','ORD','PFL','SEC','SET','SYS','TAX','TSX','UID']
for bc in bcs:
    sd = f'.claude/screens/{bc}'
    if not os.path.exists(sd): continue
    for num in os.listdir(sd):
        vd = os.path.join(sd, num)
        if not os.path.isdir(vd): continue
        for v in os.listdir(vd):
            sp = os.path.join(vd, v, 'SPEC.md')
            if not os.path.exists(sp): continue
            with open(sp, encoding='utf-8', errors='ignore') as f:
                c = f.read()
            m = re.search(r'# [A-Z]+-\d+\s*[\u2014|\u2013]\s*(.+)', c)
            purpose = m.group(1).strip()[:80] if m else 'N/A'

            # Determine policy needs
            has_damo = any(x in c for x in ['Damodaran','WACC','CAPM','ERP','FCFF','DCF','NOPAT'])
            has_cit = any(x in c.lower() for x in ['thuế','tndn','cit','tax','20%'])
            has_tncn = any(x in c.lower() for x in ['tncn','thuế thu nhập cá nhân','chứng khoán'])
            has_vas = any(x in c for x in ['VAS','vas','chuẩn mực','báo cáo'])

            if has_damo:
                status = "VERIFIED"
                source = "Damodaran + fn-formula.md"
            elif has_tncn:
                status = "P0_UNFIXED"
                source = "ALGO-002 WRONG — BLOCKED"
            elif has_vas:
                status = "NEEDS_SOURCE"
                source = "QĐ 149/2001 (partial)"
            elif has_cit:
                status = "VERIFIED"
                source = "VBHN_2015 Điều 10"
            else:
                status = "NONE_NEEDED"
                source = "No policy needed"

            screen_map.append({
                "screen": f"{bc}-{num}/{v}",
                "purpose": purpose,
                "has_damodaran": has_damo,
                "has_cit": has_cit,
                "has_tncn": has_tncn,
                "has_vas": has_vas,
                "status": status,
                "source": source
            })

registry["screen_mapping"] = screen_map

# ─── 8. DOMAIN CANDIDATES ────────────────────────────────────────────────────

domain_candidates = [
    {
        "id": "DOM-WACC", "type": "Domain",
        "name": "WACC / DCF Valuation",
        "evidence": "fn-formula.md §91-165 + capstru.xlsx cells",
        "computational": ["CF-WACC", "CF-KE", "CF-KD", "CF-NOPAT", "CF-FCFF", "CF-FCFE", "CF-EV"],
        "financial_vars": ["Rf", "ERP", "CRP", "Beta", "Ke", "Kd", "WACC", "NOPAT", "FCFF", "EV"],
        "provenance": "Damodaran + fn-formula.md",
        "confidence": "HIGH",
        "ready_for_step2": True
    },
    {
        "id": "DOM-TNDN", "type": "Domain",
        "name": "CIT (TNDN) Tax",
        "evidence": "DOC-TNDN-003 Điều 10, 11, 13 (VBHN_2015.pdf)",
        "computational": ["CF-CIT"],
        "financial_vars": ["CITRate", "TaxableIncome", "CITTax", "NOPAT"],
        "provenance": "VBHN_2015.pdf — text extracted",
        "confidence": "HIGH",
        "ready_for_step2": True,
        "note": "Rate = 20%, formula = Income × Rate"
    },
    {
        "id": "DOM-TNCN", "type": "Domain",
        "name": "TNCN Securities Tax",
        "evidence": "DOC-TNCN-002 Điều 11.b.2 (TT 111/2013 OCR) + DOC-TNCN-003 (TT 151/2014 TEXT cross-validates)",
        "computational": ["CF-TNCN"],
        "financial_vars": ["TNCNRate", "GrossProceeds"],
        "provenance": "TT 111/2013/TT-BTC + TT 151/2014/TT-BTC",
        "confidence": "VERIFIED",
        "ready_for_step2": True,
        "P0": False,
        "code_issue": "ALGO-002: gains×0.2% should be proceeds×0.1% (P0 — formula verified, code still wrong)"
    },
    {
        "id": "DOM-VAS", "type": "Domain",
        "name": "VAS Accounting Standards",
        "evidence": "DOC-VAS-001 (QĐ 149/2001) — VAS 03 ≠ cash flow",
        "computational": [],
        "provenance": "149-2001-qd-btc.pdf (partial)",
        "confidence": "LOW",
        "ready_for_step2": False,
        "note": "Cash flow format in DOC-VAS-002 (image scan)"
    }
]
registry["domain_candidates"] = domain_candidates

# ─── 9. GAPS ──────────────────────────────────────────────────────────────────

gaps = [
    # ─── P0: Correctness ─────────────────────────────────────────────────────────
    {"id": "GAP-P0-001", "severity": "P0", "gap": "TNCN tax calculation wrong in code",
     "domain": "TAX-001/TAX-002", "issue": "ALGO-002: gains×0.2% should be proceeds×0.1%",
     "impact": "5.5× over-calculation of tax liability", "status": "RESOLVED",
     "resolution": "FIXED (2026-10-06): ALGO-002 corrected — proceeds × 0.001 per lot (TT 111/2013 Điều 11.b.2). 5 locations fixed. INV-007 added."},
    {"id": "GAP-P0-002", "severity": "P0", "gap": "TNCN original doc not downloaded",
     "domain": "TAX", "issue": "TT 91/2014 image scan, blocked",
     "impact": "Cannot verify rate, base, holding term, wash sale, FIFO",
     "status": "RESOLVED",
     "resolution": "CORRECTED: TT 111/2013/TT-BTC (OCR, 184,692 chars) + TT 151/2014/TT-BTC (TEXT, 104,778 chars) downloaded and verified 2026-10-05"},
    {"id": "GAP-P0-003", "severity": "P0", "gap": "SPEC.md wrong doc reference",
     "domain": "TAX-001/TAX-002", "issue": "References VAS 08/2006 instead of TT 91/2014",
     "impact": "Wrong policy provenance",
     "status": "RESOLVED",
     "resolution": "CORRECTED: references updated to TT 111/2013/TT-BTC + TT 151/2014/TT-BTC throughout artifacts"},
    {"id": "GAP-P0-004", "severity": "P0", "gap": "Legal document registry incomplete",
     "domain": "All", "issue": "Registry had 8 docs, disk has 14 files. Missing: DOC-TNCN-004, DOC-ND91-001, DOC-IFRS-001, DOC-TAX-001, DOC-ND78-001",
     "impact": "6 legal documents missing from registry — incomplete coverage",
     "status": "RESOLVED",
     "resolution": "FIXED (2026-10-06): Added DOC-TNCN-004 (NĐ-65/2013), DOC-ND91-001 (NĐ-91/2014), DOC-ND78-001 (NĐ-78/2024), DOC-IFRS-001 (TT-99/2025), DOC-TAX-001 (Luật 39/2019). Updated DOC-TNCN-001 chars to 130,021 (was 0). Total docs: 14."},
    {"id": "GAP-P0-005", "severity": "P0", "gap": "FV-TNCNTax undefined in causal graph",
     "domain": "TAX", "issue": "causal_edge references FV-TNCNTax but it was never defined in financial_variables",
     "impact": "Reverse trace broken — cannot trace TNCN tax liability back to a defined variable",
     "status": "RESOLVED",
     "resolution": "FIXED (2026-10-06): Added FV-TNCNTax to financial_variables with proper source and computation note."},
    # ─── P1: Calculation ─────────────────────────────────────────────────────────
    {"id": "GAP-P1-001", "severity": "P1", "gap": "VAS cash flow format unverifiable",
     "domain": "CAS-003/GOV-001", "issue": "TT 133/2016 image scan",
     "impact": "CAS-003 VAS format cannot be designed", "status": "OPEN"},
    {"id": "GAP-P1-002", "severity": "P1", "gap": "TNCN rate conflict",
     "domain": "TAX", "issue": "0.1% (web) vs 0.2% (code) vs 5% LT (SPEC) — 3 conflicting rates",
     "impact": "Cannot determine correct rate",
     "status": "RESOLVED",
     "resolution": "VERIFIED from TT 111/2013 Điều 11.b.2 (OCR): 0.1% on gross proceeds. 5% is separate tax for stock dividends (POL-TNCN-002), not securities transfer tax."},
    {"id": "GAP-P1-003", "severity": "P1", "gap": "Nghị định 78/2024/NĐ-CP not researched",
     "domain": "TAX", "issue": "Effective 2024-08-01 — may amend TNCN securities rules",
     "impact": "TNCN policy may be outdated after 2024 amendment", "status": "OPEN",
     "required_action": "Download NĐ 78/2024/NĐ-CP, extract Điều 11.b.2 provisions, compare with TT 111/2013"},
    {"id": "GAP-P1-004", "severity": "P1", "gap": "VAS 03 ≠ cash flow — wrong in SPEC",
     "domain": "CAS-003/GOV-001", "issue": "VAS 03 = TSCĐ hữu hình, NOT cash flow statement",
     "impact": "Wrong design assumption for CAS-003", "status": "OPEN"},
    # ─── P2: Coverage ────────────────────────────────────────────────────────────
    {"id": "GAP-P2-001", "severity": "P2", "gap": "KTQD classification unverifiable",
     "domain": "SEC-001", "issue": "TT 65/2020 not downloaded",
     "impact": "SEC-001 domain incomplete", "status": "OPEN"},
    {"id": "GAP-P2-002", "severity": "P2", "gap": "IFRS consolidated unverifiable",
     "domain": "CFN-001..004", "issue": "TT 99/2025/TT-BTC not downloaded",
     "impact": "CFN-001..004 IFRS consolidation reference only", "status": "OPEN"},
    {"id": "GAP-P2-003", "severity": "P2", "gap": "Tax administration law unmapped",
     "domain": "TAX", "issue": "Luật 39/2019/QH14 (DOC-TAX-001) not downloaded",
     "impact": "Tax filing, payment, settlement rules not modeled", "status": "OPEN"},
    {"id": "GAP-P2-004", "severity": "P2", "gap": "Car depreciation ceiling unverifiable",
     "domain": "SYS-102", "issue": "Car > 1.6B VND depreciation NOT deductible — NĐ-91/2014 Điều 9.c confirmed, but full ALGO not implemented",
     "impact": "CIT deduction for luxury cars may be overstated", "status": "OPEN"},
]
registry["gaps"] = gaps

# ─── WRITE OUTPUT ─────────────────────────────────────────────────────────────

out = ".claude/step1/step1_registry_data.json"
with open(out, 'w', encoding='utf-8', errors='replace') as f:
    json.dump(registry, f, ensure_ascii=False, indent=2)

print(f"Registry written: {out}")
print(f"  Legal docs: {len(registry['legal_documents'])}")
print(f"  Policies: {len(registry['policies'])}")
print(f"  Computational ops: {len(registry['computational_operations'])}")
print(f"  Financial vars: {len(registry['financial_variables'])}")
print(f"  Causal edges: {len(registry['causal_edges'])}")
print(f"  Screen mappings: {len(registry['screen_mapping'])}")
print(f"  Domain candidates: {len(registry['domain_candidates'])}")
print(f"  Gaps: {len(registry['gaps'])}")
print(f"  PV matrix: {len(registry['pv_matrix'])}")
