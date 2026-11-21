#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate chapter_map.json for newly extracted books."""
import json
import os

OUT_DIR = r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\work\bookresearch\extract"

# BODIE 12th Edition - Investments
BODIE12_CHAPTERS = [
    {"ch": 1, "title": "The Investment Environment", "start_page": 1, "part": "Part One: Introduction"},
    {"ch": 2, "title": "Asset Classes and Financial Instruments", "start_page": 29, "part": "Part One: Introduction"},
    {"ch": 3, "title": "How Securities Are Traded", "start_page": 59, "part": "Part One: Introduction"},
    {"ch": 4, "title": "Mutual Funds and Other Investment Companies", "start_page": 93, "part": "Part One: Introduction"},
    {"ch": 5, "title": "Risk, Return, and the Historical Record", "start_page": 119, "part": "Part Two: Portfolio Theory and Practice"},
    {"ch": 6, "title": "Capital Allocation to Risky Assets", "start_page": 159, "part": "Part Two: Portfolio Theory and Practice"},
    {"ch": 7, "title": "Efficient Diversification", "start_page": 193, "part": "Part Two: Portfolio Theory and Practice"},
    {"ch": 8, "title": "Index Models", "start_page": 243, "part": "Part Two: Portfolio Theory and Practice"},
    {"ch": 9, "title": "The Capital Asset Pricing Model", "start_page": 275, "part": "Part Three: Equilibrium in Capital Markets"},
    {"ch": 10, "title": "Arbitrage Pricing Theory and Multifactor Models of Risk and Return", "start_page": 307, "part": "Part Three: Equilibrium in Capital Markets"},
    {"ch": 11, "title": "The Efficient Market Hypothesis", "start_page": 331, "part": "Part Three: Equilibrium in Capital Markets"},
    {"ch": 12, "title": "Behavioral Finance and Technical Analysis", "start_page": 371, "part": "Part Three: Equilibrium in Capital Markets"},
    {"ch": 13, "title": "Empirical Evidence on Security Returns", "start_page": 395, "part": "Part Three: Equilibrium in Capital Markets"},
    {"ch": 14, "title": "Bond Prices and Yields", "start_page": 425, "part": "Part Four: Fixed-Income Securities"},
    {"ch": 15, "title": "The Term Structure of Interest Rates", "start_page": 467, "part": "Part Four: Fixed-Income Securities"},
    {"ch": 16, "title": "Managing Bond Portfolios", "start_page": 495, "part": "Part Four: Fixed-Income Securities"},
    {"ch": 17, "title": "Macroeconomic and Industry Analysis", "start_page": 537, "part": "Part Five: Security Analysis"},
    {"ch": 18, "title": "Equity Valuation Models", "start_page": 569, "part": "Part Five: Security Analysis"},
    {"ch": 19, "title": "Financial Statement Analysis", "start_page": 615, "part": "Part Five: Security Analysis"},
    {"ch": 20, "title": "Options Markets: Introduction", "start_page": 659, "part": "Part Six: Options, Futures, and Other Derivatives"},
    {"ch": 21, "title": "Option Valuation", "start_page": 701, "part": "Part Six: Options, Futures, and Other Derivatives"},
    {"ch": 22, "title": "Futures Markets", "start_page": 749, "part": "Part Six: Options, Futures, and Other Derivatives"},
    {"ch": 23, "title": "Futures, Swaps, and Risk Management", "start_page": 777, "part": "Part Six: Options, Futures, and Other Derivatives"},
    {"ch": 24, "title": "Portfolio Performance Evaluation", "start_page": 813, "part": "Part Seven: Applied Portfolio Management"},
    {"ch": 25, "title": "International Diversification", "start_page": 853, "part": "Part Seven: Applied Portfolio Management"},
    {"ch": 26, "title": "Hedge Funds", "start_page": 881, "part": "Part Seven: Applied Portfolio Management"},
    {"ch": 27, "title": "The Theory of Active Portfolio Management", "start_page": 905, "part": "Part Seven: Applied Portfolio Management"},
    {"ch": 28, "title": "Investment Policy and the Framework of the CFA Institute", "start_page": 929, "part": "Part Seven: Applied Portfolio Management"},
]

# ROSS 13th Edition - Corporate Finance
ROSS13_CHAPTERS = [
    {"ch": 1, "title": "Introduction to Corporate Finance", "start_page": 1, "part": "Part I: Overview"},
    {"ch": 2, "title": "Financial Statements and Cash Flow", "start_page": 20, "part": "Part I: Overview"},
    {"ch": 3, "title": "Financial Statements Analysis and Financial Models", "start_page": 42, "part": "Part I: Overview"},
    {"ch": 4, "title": "Discounted Cash Flow Valuation", "start_page": 85, "part": "Part II: Valuation and Capital Budgeting"},
    {"ch": 5, "title": "Net Present Value and Other Investment Rules", "start_page": 133, "part": "Part II: Valuation and Capital Budgeting"},
    {"ch": 6, "title": "Making Capital Investment Decisions", "start_page": 169, "part": "Part II: Valuation and Capital Budgeting"},
    {"ch": 7, "title": "Risk Analysis, Real Options, and Capital Budgeting", "start_page": 205, "part": "Part II: Valuation and Capital Budgeting"},
    {"ch": 8, "title": "Interest Rates and Bond Valuation", "start_page": 235, "part": "Part II: Valuation and Capital Budgeting"},
    {"ch": 9, "title": "Stock Valuation", "start_page": 270, "part": "Part II: Valuation and Capital Budgeting"},
    {"ch": 10, "title": "Lessons from Market History", "start_page": 299, "part": "Part III: Risk"},
    {"ch": 11, "title": "Return, Risk, and the Capital Asset Pricing Model", "start_page": 328, "part": "Part III: Risk"},
    {"ch": 12, "title": "An Alternative View of Risk and Return", "start_page": 371, "part": "Part III: Risk"},
    {"ch": 13, "title": "Risk, Cost of Capital, and Valuation", "start_page": 393, "part": "Part III: Risk"},
    {"ch": 14, "title": "Efficient Capital Markets and Behavioral Challenges", "start_page": 430, "part": "Part IV: Capital Structure and Dividend Policy"},
    {"ch": 15, "title": "Long-Term Financing", "start_page": 470, "part": "Part IV: Capital Structure and Dividend Policy"},
    {"ch": 16, "title": "Capital Structure: Basic Concepts", "start_page": 490, "part": "Part IV: Capital Structure and Dividend Policy"},
    {"ch": 17, "title": "Capital Structure: Limits to the Use of Debt", "start_page": 523, "part": "Part IV: Capital Structure and Dividend Policy"},
    {"ch": 18, "title": "Valuation and Capital Budgeting for the Levered Firm", "start_page": 555, "part": "Part IV: Capital Structure and Dividend Policy"},
    {"ch": 19, "title": "Dividends and Other Payouts", "start_page": 577, "part": "Part IV: Capital Structure and Dividend Policy"},
    {"ch": 20, "title": "Raising Capital", "start_page": 616, "part": "Part V: Long-Term Financing"},
    {"ch": 21, "title": "Leasing", "start_page": 653, "part": "Part V: Long-Term Financing"},
    {"ch": 22, "title": "Options and Corporate Finance", "start_page": 677, "part": "Part VI: Options, Futures, and Corporate Finance"},
    {"ch": 23, "title": "Options and Corporate Finance: Extensions and Applications", "start_page": 722, "part": "Part VI: Options, Futures, and Corporate Finance"},
    {"ch": 24, "title": "Warrants and Convertibles", "start_page": 745, "part": "Part VI: Options, Futures, and Corporate Finance"},
    {"ch": 25, "title": "Derivatives and Hedging Risk", "start_page": 766, "part": "Part VI: Options, Futures, and Corporate Finance"},
    {"ch": 26, "title": "Short-Term Finance and Planning", "start_page": 799, "part": "Part VII: Short-Term Finance"},
    {"ch": 27, "title": "Cash Management", "start_page": 829, "part": "Part VII: Short-Term Finance"},
    {"ch": 28, "title": "Credit and Inventory Management", "start_page": 851, "part": "Part VII: Short-Term Finance"},
    {"ch": 29, "title": "Mergers, Acquisitions, and Divestitures", "start_page": 880, "part": "Part VIII: Special Topics"},
    {"ch": 30, "title": "Financial Distress", "start_page": 923, "part": "Part VIII: Special Topics"},
    {"ch": 31, "title": "International Corporate Finance", "start_page": 939, "part": "Part VIII: Special Topics"},
]

# PIKE 5th Edition - Corporate Finance and Investment
PIKE5_CHAPTERS = [
    {"ch": 1, "title": "An overview of financial management", "start_page": 3, "part": "Part I: A Framework for Financial Decisions"},
    {"ch": 2, "title": "The financial environment", "start_page": 24, "part": "Part I: A Framework for Financial Decisions"},
    {"ch": 3, "title": "Present values and financial arithmetic", "start_page": 60, "part": "Part I: A Framework for Financial Decisions"},
    {"ch": 4, "title": "Valuation of assets, shares and companies", "start_page": 88, "part": "Part I: A Framework for Financial Decisions"},
    {"ch": 5, "title": "Investment appraisal methods", "start_page": 121, "part": "Part II: Investment Decisions and Strategies"},
    {"ch": 6, "title": "Project appraisal – applications", "start_page": 147, "part": "Part II: Investment Decisions and Strategies"},
    {"ch": 7, "title": "Investment strategy and process", "start_page": 173, "part": "Part II: Investment Decisions and Strategies"},
    {"ch": 8, "title": "Analysing investment risk", "start_page": 195, "part": "Part III: Investment Risk and Return"},
    {"ch": 9, "title": "Relationships between investments: portfolio theory", "start_page": 219, "part": "Part III: Investment Risk and Return"},
    {"ch": 10, "title": "Setting the risk premium: the Capital Asset Pricing Model", "start_page": 237, "part": "Part III: Investment Risk and Return"},
    {"ch": 11, "title": "Required rate of return and shareholder value analysis", "start_page": 271, "part": "Part III: Investment Risk and Return"},
    {"ch": 12, "title": "Identifying and valuing options", "start_page": 296, "part": "Part III: Investment Risk and Return"},
    {"ch": 13, "title": "Treasury management and working capital", "start_page": 323, "part": "Part IV: Treasury Management and Risk"},
    {"ch": 14, "title": "Short-term asset management", "start_page": 353, "part": "Part IV: Treasury Management and Risk"},
    {"ch": 15, "title": "Short- and medium-term finance", "start_page": 379, "part": "Part IV: Treasury Management and Risk"},
    {"ch": 16, "title": "Long-term finance", "start_page": 411, "part": "Part IV: Treasury Management and Risk"},
    {"ch": 17, "title": "Dividend decision", "start_page": 447, "part": "Part IV: Treasury Management and Risk"},
    {"ch": 18, "title": "Capital structure and required return", "start_page": 478, "part": "Part IV: Treasury Management and Risk"},
    {"ch": 19, "title": "Does capital structure matter?", "start_page": 512, "part": "Part IV: Treasury Management and Risk"},
    {"ch": 20, "title": "Acquisitions and restructuring", "start_page": 541, "part": "Part IV: Treasury Management and Risk"},
    {"ch": 21, "title": "Managing currency risk", "start_page": 593, "part": "Part IV: Treasury Management and Risk"},
    {"ch": 22, "title": "Foreign investment decisions", "start_page": 630, "part": "Part IV: Treasury Management and Risk"},
    {"ch": 23, "title": "Review and behavioural finance", "start_page": 661, "part": "Part IV: Treasury Management and Risk"},
]

def write_chapter_map(book_id, chapters, total_pages, source_file):
    """Write chapter map JSON file."""
    data = {
        "book_id": book_id,
        "source_file": source_file,
        "total_pages": total_pages,
        "total_chapters": len(chapters),
        "chapters": chapters,
        "generated": "2026-11-16",
        "source": "TOC extraction from PDF text"
    }
    path = os.path.join(OUT_DIR, f"{book_id}_chapter_map.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    print(f"WROTE {path} ({len(chapters)} chapters)")

if __name__ == "__main__":
    write_chapter_map("BODIE12", BODIE12_CHAPTERS, 1041, "Investments-Textbook-12th.pdf")
    write_chapter_map("ROSS13", ROSS13_CHAPTERS, 1057, "Corporate Finance-13th.pdf")
    write_chapter_map("PIKE5", PIKE5_CHAPTERS, 787, "CORPORATE-FINANCE-AND-INVESTMENT.pdf")
    print("All chapter maps generated.")