"""Dataset-first Damodaran static data extraction.

This module replaces the cell/formula inventory approach in damodaran_pipeline.py
with structured static datasets. First dataset: Country ERP (from fcffginzu.xlsx).
"""
from __future__ import annotations
import json
from dataclasses import dataclass, asdict, field
from pathlib import Path
from datetime import datetime, timezone
from typing import List, Optional, Dict, Any

try:
    import openpyxl
except ImportError:  # pragma: no cover
    openpyxl = None


@dataclass
class CountryERPRecord:
    country: str
    moodys_rating: Optional[str]
    adj_default_spread: Optional[float]
    equity_risk_premium: Optional[float]
    country_risk_premium: Optional[float]
    corporate_tax_rate: Optional[float]


@dataclass
class DatasetMetadata:
    dataset_id: str
    name: str
    source_file: str
    source_sheet: str
    source_version: str
    extracted_at: str
    record_count: int
    schema_version: str = "1.0"


class CountryERPDatasetExtractor:
    def __init__(self, base_path: Path):
        self.base_path = Path(base_path)
        self.source_file = "fcffginzu.xlsx"
        self.source_sheet = "Country ERP"

    def source_path(self) -> Path:
        return self.base_path / ".claude" / "archive" / "docs" / "excel" / "damodaran" / self.source_file

    def extract(self) -> List[CountryERPRecord]:
        if openpyxl is None:
            raise RuntimeError("openpyxl required")
        path = self.source_path()
        if not path.exists():
            raise FileNotFoundError(path)
        wb = openpyxl.load_workbook(path, data_only=True)
        ws = wb[self.source_sheet]
        records: List[CountryERPRecord] = []
        # header row 4
        for row in ws.iter_rows(min_row=5, max_row=ws.max_row):
            vals = [c.value for c in row[:6]]
            if vals[0] is None or str(vals[0]).strip() == "":
                continue
            country = str(vals[0]).strip()
            # skip footer notes / non-data rows
            if country.lower().startswith("source") or country.lower().startswith("note") or country.lower().startswith("region") or country.lower().startswith("for other"):
                continue
            def _f(v):
                try:
                    return float(v) if v is not None else None
                except (ValueError, TypeError):
                    return None
            if vals[1] is not None and not isinstance(vals[1], str):
                continue
            erp = _f(vals[3])
            if erp is None:
                continue
            records.append(CountryERPRecord(
                country=country,
                moodys_rating=(str(vals[1]).strip() if vals[1] is not None else None),
                adj_default_spread=_f(vals[2]),
                equity_risk_premium=_f(vals[3]),
                country_risk_premium=_f(vals[4]),
                corporate_tax_rate=_f(vals[5]),
            ))
        return records

    def mature_market_erp(self) -> Optional[float]:
        path = self.source_path()
        wb = openpyxl.load_workbook(path, data_only=True)
        ws = wb[self.source_sheet]
        v = ws["B1"].value
        try:
            return float(v)
        except (ValueError, TypeError):
            return None


class CountryERPQualityValidator:
    def validate(self, records: List[CountryERPRecord]) -> Dict[str, Any]:
        errors = []
        if len(records) == 0:
            errors.append("no records")
        seen = set()
        dupes = 0
        for r in records:
            if r.country in seen:
                dupes += 1
            seen.add(r.country)
            if r.equity_risk_premium is None:
                errors.append(f"missing ERP for {r.country}")
        return {
            "record_count": len(records),
            "duplicate_countries": dupes,
            "errors": errors,
            "valid": len(errors) == 0,
        }


class CountryERPStorage:
    def __init__(self, out_dir: Path):
        self.out_dir = Path(out_dir)
        self.out_dir.mkdir(parents=True, exist_ok=True)

    def save(self, records, meta: DatasetMetadata, validation: Dict[str, Any], mature_erp) -> Path:
        payload = {
            "metadata": asdict(meta),
            "mature_market_erp": mature_erp,
            "validation": validation,
            "records": [asdict(r) for r in records],
        }
        out = self.out_dir / f"{meta.dataset_id}.json"
        with open(out, "w", encoding="utf-8") as f:
            json.dump(payload, f, ensure_ascii=False, indent=2)
        return out


class CountryERPQueryService:
    def __init__(self, path: Path):
        with open(path, encoding="utf-8") as f:
            self.data = json.load(f)
        self.records = {r["country"]: r for r in self.data["records"]}

    def get(self, country: str) -> Optional[Dict[str, Any]]:
        return self.records.get(country)

    def list_countries(self) -> List[str]:
        return sorted(self.records.keys())

    def mature_market_erp(self) -> Optional[float]:
        return self.data.get("mature_market_erp")
