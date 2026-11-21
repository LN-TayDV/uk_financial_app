"""Test DAT-001 ReadinessMatrix domain + service + endpoint.

Coverage:
  - ReadinessMatrix entity (computed fields: overall_ready_pct, has_error_cell, can_publish_draft, can_certify)
  - ReadinessService (find_matrix, get_history, publish_draft)
  - GET /api/v1/data/readiness/matrix?period_id=
  - GET /api/v1/data/readiness/history
  - POST /api/v1/data/publish-draft?period_id=
"""
from __future__ import annotations

from decimal import Decimal

import pytest
from django.test import Client

from fml.app.dat.readiness_service import ReadinessService
from fml.dom.dat.readiness_matrix import (
    PackReadiness,
    ReadinessMatrix,
    SourceReadiness,
    TodoItem,
)
from fml.infra.repository.dat.in_memory_readiness_matrix_repository import (
    InMemoryReadinessMatrixRepository,
)


@pytest.mark.django_db
class TestReadinessMatrixDomain:
    """Domain entity tests."""

    def test_overall_ready_pct(self):
        """Tinh ty le pack Du (READY) tren tong so pack."""
        packs = [
            PackReadiness("Dupont", "Dupont", [SourceReadiness("BCTC", "OK")], "READY"),
            PackReadiness("TS_RANGE", "TS RANGE", [SourceReadiness("BCTC", "MISSING")], "MISSING"),
            PackReadiness("CF-02", "CF-02", [SourceReadiness("BCTC", "OK")], "WARNING"),
        ]
        matrix = ReadinessMatrix("2026-Q2", packs)

        assert matrix.overall_ready_pct == 33.33  # 1/3 * 100

    def test_has_error_cell(self):
        """Kiem tra co o Loi."""
        packs = [
            PackReadiness("Dupont", "Dupont", [SourceReadiness("BCTC", "OK")], "READY"),
            PackReadiness("CF-02", "CF-02", [SourceReadiness("Drivers", "ERROR")], "ERROR"),
        ]
        matrix = ReadinessMatrix("2026-Q2", packs)

        assert matrix.has_error_cell is True

    def test_can_publish_draft_disabled_on_error(self):
        """BR-DAT001-006: Publish nhap disabled neu co o LOI."""
        packs = [
            PackReadiness("CF-02", "CF-02", [SourceReadiness("Drivers", "ERROR")], "ERROR"),
        ]
        matrix = ReadinessMatrix("2026-Q2", packs)

        ok, reason = matrix.can_publish_draft()
        assert ok is False
        assert reason is not None

    def test_can_certify_disabled_on_missing(self):
        """BR-DAT001-007: Chot so disabled neu co o THIEU."""
        packs = [
            PackReadiness("TS_RANGE", "TS RANGE", [SourceReadiness("BCTC", "MISSING")], "MISSING"),
        ]
        matrix = ReadinessMatrix("2026-Q2", packs)

        ok, reason = matrix.can_certify()
        assert ok is False

    def test_can_certify_allowed_on_stale(self):
        """BR-DAT001-008: Chot so du (co confirm) neu chi co o STALE."""
        packs = [
            PackReadiness("CF-02", "CF-02", [SourceReadiness("Drivers", "STALE")], "WARNING"),
        ]
        matrix = ReadinessMatrix("2026-Q2", packs)

        ok, reason = matrix.can_certify()
        assert ok is True
        assert reason is not None

    def test_to_dict(self):
        """Serialize to wire format."""
        packs = [
            PackReadiness("Dupont", "Dupont", [SourceReadiness("BCTC", "OK")], "READY"),
        ]
        matrix = ReadinessMatrix("2026-Q2", packs)

        wire = matrix.to_dict()
        assert wire["periodId"] == "2026-Q2"
        assert wire["overallReadyPct"] == 100.0
        assert wire["certificationStatus"] == "DRAFT"
        assert len(wire["packs"]) == 1
        assert wire["packs"][0]["packId"] == "Dupont"


@pytest.mark.django_db
class TestReadinessService:
    """Application service tests."""

    def test_find_matrix_creates_empty(self):
        """Lan dau goi find_matrix -> tao ma tran trong cho ky moi."""
        repo = InMemoryReadinessMatrixRepository()
        service = ReadinessService(repo)

        matrix = service.find_matrix("2026-Q3")

        assert matrix.period_id == "2026-Q3"
        assert len(matrix.packs) == 0
        assert matrix.overall_ready_pct == 0.0

    def test_find_matrix_returns_existing(self):
        """Lan thu 2 -> tra ve ma tran da luu."""
        repo = InMemoryReadinessMatrixRepository()
        service = ReadinessService(repo)

        m1 = service.find_matrix("2026-Q2")
        m2 = service.find_matrix("2026-Q2")

        assert m1 is m2

    def test_get_history(self):
        """Lay lich su san sang du lieu."""
        repo = InMemoryReadinessMatrixRepository()
        service = ReadinessService(repo)

        history = service.get_history()

        assert len(history) == 1
        assert history[0]["periodId"] == "2026-Q2"

    def test_publish_draft_success(self):
        """Xuat ban nhap thanh cong khi khong co o LOI."""
        repo = InMemoryReadinessMatrixRepository()
        service = ReadinessService(repo)

        result = service.publish_draft("2026-Q2")

        assert result["success"] is True
        assert result["certificationId"] == "cert-2026-Q2"


@pytest.mark.django_db
class TestReadinessEndpoint:
    """API endpoint tests."""

    def test_get_matrix_default(self):
        """GET /api/v1/data/readiness/matrix?period_id=2026-Q2."""
        client = Client()
        response = client.get("/api/v1/data/readiness/matrix?period_id=2026-Q2")

        assert response.status_code == 200
        data = response.json()
        assert data["periodId"] == "2026-Q2"
        assert len(data["packs"]) == 3
        assert data["overallReadyPct"] == 33.33

    def test_get_history(self):
        """GET /api/v1/data/readiness/history."""
        client = Client()
        response = client.get("/api/v1/data/readiness/history")

        assert response.status_code == 200
        data = response.json()
        assert len(data) == 1
        assert data[0]["periodId"] == "2026-Q2"

    def test_post_publish_draft(self):
        """POST /api/v1/data/publish-draft?period_id=2026-Q2."""
        import json

        client = Client()
        response = client.post("/api/v1/data/publish-draft?period_id=2026-Q2")

        assert response.status_code == 200
        data = response.json()
        assert data["success"] is True


def _amount(value: float) -> Decimal:
    """Helper."""
    from fml.dom.dat.readiness_matrix import ReadinessMatrix

    return Decimal(str(value))

