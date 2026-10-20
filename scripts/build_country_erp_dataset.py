#!/usr/bin/env python3
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "uk.core"))
from nts.arc.func.financial.ingest.damodaran_static import (
    CountryERPDatasetExtractor, CountryERPQualityValidator, CountryERPStorage, DatasetMetadata,
)

root = Path(__file__).resolve().parents[1]
ext = CountryERPDatasetExtractor(root)
records = ext.extract()
val = CountryERPQualityValidator().validate(records)
meta = DatasetMetadata(
    dataset_id="damodaran_country_erp",
    name="Damodaran Country Equity Risk Premiums",
    source_file="fcffginzu.xlsx",
    source_sheet="Country ERP",
    source_version="Updated January 1, 2026",
    extracted_at=datetime.now(timezone.utc).isoformat() if False else __import__("datetime").datetime.now(__import__("datetime").timezone.utc).isoformat(),
    record_count=len(records),
)
out_dir = root / ".claude" / "archive" / "docs" / "excel" / "datasets"
storage = CountryERPStorage(out_dir)
path = storage.save(records, meta, val, ext.mature_market_erp())
print("saved", path)
print("records", len(records))
print("valid", val["valid"], "errors", val["errors"][:5])
print("mature_erp", ext.mature_market_erp())
