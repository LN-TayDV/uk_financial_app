"""nts.arc.func.financial.ingest.damodaran — Damodaran Excel Ingestion Pipeline."""

from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from pathlib import Path
from typing import Optional, List, Dict, Any, Iterator
from datetime import datetime

import openpyxl
import xlrd


@dataclass
class CellEvidence:
    """Cell-level evidence from Excel extraction."""
    workbook: str
    sheet: str
    cell: str  # e.g., "C23"
    label: str
    value: Any
    formula: Optional[str]
    cell_type: str  # input, output, assumption, label


@dataclass
class SheetEvidence:
    """Sheet-level evidence."""
    workbook: str
    sheet_name: str
    rows: int
    cols: int
    cells: List[CellEvidence]


@dataclass
class WorkbookEvidence:
    """Workbook-level evidence."""
    file_path: str
    file_name: str
    file_size: int
    sheets: List[SheetEvidence]
    extracted_at: datetime


class DamodaranExtractor:
    """Extract structured data from Damodaran Excel workbooks.
    
    Phase 1: Structural Extraction
    - Read all sheets, rows, cells, formulas
    - Classify cells: input, output, assumption, label
    - Preserve cross-sheet references
    """
    
    def __init__(self, base_path: Path) -> None:
        self.base_path = base_path
        self.damodaran_path = base_path / "damodaran"
    
    def extract_workbook(self, file_name: str) -> WorkbookEvidence:
        """Extract all data from a single workbook."""
        file_path = self.damodaran_path / file_name
        
        if not file_path.exists():
            raise FileNotFoundError(f"Workbook not found: {file_path}")
        
        file_size = file_path.stat().st_size
        sheets = []
        
        if file_name.endswith(".xlsx"):
            wb = openpyxl.load_workbook(file_path, data_only=False)
            for sheet_name in wb.sheetnames:
                ws = wb[sheet_name]
                sheets.append(self._extract_sheet_openpyxl(ws, sheet_name, file_name))
        else:
            wb = xlrd.open_workbook(str(file_path))
            for sheet_name in wb.sheet_names():
                ws = wb.sheet_by_name(sheet_name)
                sheets.append(self._extract_sheet_xlrd(ws, sheet_name, file_name))
        
        return WorkbookEvidence(
            file_path=str(file_path),
            file_name=file_name,
            file_size=file_path.stat().st_size,
            sheets=sheets,
            extracted_at=datetime.now(),
        )
    
    def _extract_sheet_openpyxl(self, ws, sheet_name: str, file_name: str) -> SheetEvidence:
        cells = []
        
        for row in ws.iter_rows(min_row=1, max_row=ws.max_row, max_col=ws.max_col, values_only=False):
            for cell in row:
                if cell.value is not None:
                    cell_ref = cell.coordinate
                    value = cell.value
                    formula = cell.formula if cell.formula else None
                    
                    # Classify cell type
                    cell_type = self._classify_cell(cell, ws)
                    
                    cells.append(CellEvidence(
                        workbook=cell.parent.title if cell.parent else "",
                        sheet=sheet_name,
                        cell=cell_ref,
                        label=self._get_cell_label(ws, cell),
                        value=cell.value,
                        formula=formula,
                        cell_type=self._classify_cell_type(cell, ws),
                    ))
        
        return SheetEvidence(
            workbook="",
            sheet_name=sheet_name,
            rows=ws.max_row,
            cols=ws.max_column,
            cells=cells,
        )
    
    def _extract_sheet_xlrd(self, ws, sheet_name: str, file_name: str) -> SheetEvidence:
        cells = []
        
        for row_idx in range(ws.nrows):
            for col_idx in range(ws.ncols):
                cell = ws.cell(row_idx, col_idx)
                if cell.value != "" and cell.value is not None:
                    cell_ref = xlrd.colname(col_idx) + str(row_idx + 1)
                    value = cell.value
                    
                    # xlrd doesn't easily give formulas, so we store as-is
                    formula = None  # xlrd doesn't easily expose formulas
                    
                    cells.append(CellEvidence(
                        workbook=file_name,
                        sheet=sheet_name,
                        cell=cell_ref,
                        label=f"R{row_idx+1}C{col_idx+1}",
                        value=cell.value,
                        formula=formula,
                        cell_type="value",
                    ))
        
        return SheetEvidence(
            workbook="",
            sheet_name=sheet_name,
            rows=ws.nrows,
            cols=ws.ncols,
            cells=cells,
        )
    
    def _classify_cell(self, cell, ws) -> str:
        """Classify cell type: input, output, assumption, label."""
        # Heuristics based on position and formatting
        if cell.font and cell.font.bold:
            return "label"
        if cell.value is None:
            return "empty"
        # In practice, would use more sophisticated heuristics
        # e.g., colored cells, named ranges, formula presence
        return "value"
    
    def _classify_cell_type(self, cell, ws) -> str:
        if cell.formula:
            return "formula"
        if cell.value is None:
            return "empty"
        if isinstance(cell.value, (int, float)):
            return "number"
        return "text"
    
    def _get_cell_label(self, ws, cell) -> str:
        # Try to find label in adjacent cells
        row, col = cell.row, cell.column
        if col > 1:
            left_cell = ws.cell(row=row, column=col-1)
            if left_cell.value and isinstance(left_cell.value, str):
                return left_cell.value
        return ""


@dataclass
class ExtractionMatrix:
    """Consolidated extraction matrix across all workbooks."""
    
    workbooks: List[object]  # WorkbookEvidence
    total_files: int
    total_sheets: int
    total_cells: int
    total_formulas: int
    extracted_at: datetime
    
    @classmethod
    def from_extractor(cls, extractor: "DamodaranExtractor") -> "ExtractionMatrix":
        workbooks = []
        total_sheets = 0
        total_cells = 0
        total_formulas = 0
        
        damodaran_dir = extractor.damodaran_path
        for file_path in damodaran_dir.glob("*.xls*"):
            if "converted" in str(file_path) or "extracted" in str(file_path):
                continue
            wb_evidence = extractor.extract_workbook(file_path.name)
            workbooks.append(wb_evidence)
            total_sheets += len(wb_evidence.sheets)
            total_cells += sum(len(s.cells) for s in wb_evidence.sheets)
            total_formulas += sum(1 for s in wb_evidence.sheets for c in s.cells if c.formula)
        
        return cls(
            workbooks=workbooks,
            total_files=len(workbooks),
            total_sheets=total_sheets,
            total_cells=total_cells,
            total_formulas=total_formulas,
            extracted_at=datetime.now(),
        )


@dataclass
class NormalizedConcept:
    """A normalized financial concept from Damodaran extraction."""
    
    concept_id: str
    concept_name: str
    definition: str
    formula: Optional[str]
    inputs: List[str]  # input concept IDs
    outputs: List[str]  # output concept IDs
    unit: str  # percentage, decimal, currency, ratio
    scale: str  # absolute, millions, billions
    source_files: List[str]  # which Excel files
    source_cells: List[str]  # specific cell references
    
    # Damodaran chapter reference
    damodaran_chapter: Optional[str] = None
    damodaran_section: Optional[str] = None
    
    # Business rules
    validation_rules: List[str] = None
    business_rules: List[str] = None


class DamodaranNormalizer:
    """Normalize extracted Excel data into domain concepts."""
    
    CONCEPT_MAPPINGS = {
        # Risk & Cost of Capital
        "RiskFreeRate": ("Risk-Free Rate", "Rf", "Rf = YTM of 10-year government bond"),
        "EquityRiskPremium": ("Equity Risk Premium", "ERP", "ERP = E(Rm) - Rf"),
        "Beta": ("Beta", "β", "β = Cov(Ri,Rm)/Var(Rm)"),
        "UnleveredBeta": ("Unlevered Beta", "βU", "βU = βL / (1 + D/E × (1-t))"),
        "LeveredBeta": ("Levered Beta", "βL", "βL = βU × (1 + D/E × (1-t))"),
        "CostOfEquity": ("Cost of Equity", "Ke", "Ke = Rf + β × ERP"),
        "CostOfDebt": ("Pre-tax Cost of Debt", "Kd", "Kd = Rf + Default Spread"),
        "AfterTaxCostOfDebt": ("After-tax Cost of Debt", "Kd(1-t)", "Kd×(1-t)"),
        "WACC": ("WACC", "WACC", "WACC = w_e×Ke + w_d×Kd×(1-t)"),
        
        # FCFF Valuation
        "FCFF": ("Free Cash Flow to Firm", "FCFF", "FCFF = NOPAT + D&A - CapEx - ΔWC"),
        "NOPAT": ("Net Operating Profit After Tax", "NOPAT", "NOPAT = EBIT × (1-t)"),
        "TerminalValue": ("Terminal Value", "TV", "TV = FCFF_n × (1+g) / (WACC - g)"),
        "EnterpriseValue": ("Enterprise Value", "EV", "EV = ΣPV(FCFF) + PV(TV)"),
        "EquityValue": ("Equity Value", "EqV", "EqV = EV - Debt + Cash"),
        
        # EVA
        "EVA": ("Economic Value Added", "EVA", "EVA = NOPAT - WACC × CI"),
        "CapitalInvested": ("Capital Invested", "CI", "CI_t = CI_(t-1) + NetCapEx_t + ΔWC_t"),
        "EVA_Reconciliation": ("EVA Reconciliation", "EV_EVA", "EV_EVA = CI_0 + ΣPV(EVA) + PV(EVA_TV)"),
        
        # Relative Valuation
        "PERatio": ("P/E Ratio", "P/E", "P/E = Price / EPS"),
        "EV_EBITDA": ("EV/EBITDA", "EV/EBITDA", "EV/EBITDA = Enterprise Value / EBITDA"),
        "PB_Ratio": ("P/B Ratio", "P/B", "P/B = Price / Book Value per Share"),
        
        # Options
        "BlackScholes": ("Black-Scholes", "BS", "C = S·e^(-qT)·N(d1) - K·e^(-rT)·N(d2)"),
        "Delta": ("Delta", "Δ", "Δ = ∂V/∂S"),
        "Gamma": ("Gamma", "Γ", "Γ = ∂²V/∂S²"),
        "Vega": ("Vega", "ν", "ν = ∂V/∂σ"),
    }
    
    @classmethod
    def normalize_cell(cls, cell_label: str, cell_value: Any, workbook: str, sheet: str, cell_ref: str) -> Optional[NormalizedConcept]:
        """Map a cell to a normalized concept."""
        # Match label to known concepts
        for concept_id, (name, abbr, formula) in cls.CONCEPT_MAPPINGS.items():
            if concept_id.lower() in cell_label.lower() or abbr.lower() in cell_label.lower():
                return NormalizedConcept(
                    concept_id=concept_id,
                    concept_name=name,
                    definition=formula,
                    formula=None,  # would need formula extraction
                    inputs=[],
                    outputs=[concept_id],
                    unit="percentage" if "rate" in concept_id.lower() or "premium" in concept_id.lower() else "decimal",
                    scale="decimal",
                    source_files=[workbook],
                    source_cells=[f"{sheet}!{cell_ref}"],
                )
        return None


@dataclass
class DamodaranIngestionPipeline:
    """End-to-end ingestion pipeline for Damodaran Excel files."""
    
    base_path: Path
    extractor: "DamodaranExtractor" = None
    normalizer: "DamodaranNormalizer" = None
    
    def __post_init__(self):
        if self.extractor is None:
            self.extractor = DamodaranExtractor(self.base_path)
        if self.normalizer is None:
            self.normalizer = DamodaranNormalizer()
    
    def run_full_extraction(self) -> dict:
        """Run complete extraction pipeline on all Damodaran files."""
        matrix = ExtractionMatrix.from_extractor(self.extractor)
        
        # Normalize all concepts
        concepts = []
        for wb in matrix.workbooks:
            for sheet in wb.sheets:
                for cell in sheet.cells:
                    concept = self.normalizer.normalize_cell(
                        cell.label, cell.value, wb.file_name, sheet.sheet_name, cell.cell
                    )
                    if concept:
                        # Would store in database
                        pass
        
        return {
            "matrix": matrix,
            "concepts_extracted": len([]),  # would be actual count
            "extracted_at": datetime.now().isoformat(),
        }