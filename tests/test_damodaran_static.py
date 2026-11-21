import openpyxl
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "uk.core"))
from nts.arc.func.financial.ingest.damodaran_static import (
    CountryERPDatasetExtractor, CountryERPQualityValidator, CountryERPQueryService,
)

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / ".claude" / "archive" / "docs" / "excel" / "damodaran" / "fcffginzu.xlsx"

def test_country_erp_source_samples():
    wb = openpyxl.load_workbook(SRC, data_only=True)
    ws = wb["Country ERP"]
    # first data row
    assert ws["A5"].value == "Abu Dhabi"
    assert abs(ws["D5"].value - 0.0487) < 1e-9
    # last valid country row before aggregate: scan
    ext = CountryERPDatasetExtractor(ROOT)
    recs = ext.extract()
    by_country = {r.country: r for r in recs}
    # check a middle country present
    assert "Vietnam" in by_country
    # special: a country with NR rating
    assert by_country["Algeria"].moodys_rating == "NR"
    # mature market erp
    assert abs(ext.mature_market_erp() - 0.0423) < 1e-9

def test_country_erp_extraction():
    ext = CountryERPDatasetExtractor(ROOT)
    records = ext.extract()
    assert len(records) > 180
    val = CountryERPQualityValidator().validate(records)
    assert val["valid"] is True
    assert val["duplicate_countries"] == 0

def test_country_erp_query_service():
    path = ROOT / ".claude" / "archive" / "docs" / "excel" / "datasets" / "damodaran_country_erp.json"
    qs = CountryERPQueryService(path)
    assert qs.get("Vietnam") is not None
    assert qs.mature_market_erp() == 0.0423
    assert len(qs.list_countries()) > 180
