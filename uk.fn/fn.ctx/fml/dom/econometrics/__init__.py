"""fml.dom.econometrics — Model Registry + eligibility gate + estimation engines.

New capability, additive only. Does not modify fml.dom.formula's #1-510 catalog.
Diagnostics (#511-519) are formula-registry entries (fml/dom/formula/eval/formula_evaluate_phase6.py),
not part of this package — this package owns the Model Registry / Model Estimate primitive only,
per the approved Architecture Contract (2 execution primitives: Formula Evaluate, Model Estimate).
"""
from __future__ import annotations

from fml.dom.econometrics.eligibility import EligibilityResult, SeriesMeta, checkEligibility
from fml.dom.econometrics.model_registry import MODEL_REGISTRY, ModelSpec, RegistryStatus
from fml.dom.econometrics.model_run_store import getRunStore

__all__ = [
    "MODEL_REGISTRY",
    "ModelSpec",
    "RegistryStatus",
    "SeriesMeta",
    "EligibilityResult",
    "checkEligibility",
    "getRunStore",
]
