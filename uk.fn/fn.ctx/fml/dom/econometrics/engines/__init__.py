"""Shared estimation engines — Architecture Contract point 1: Model Estimate primitive.

Multiple Model Registry entries reference one engine by `estimation_engine_id` (Section 1 of
the approved spec — Registry/Engine split). Only engines actually used by ENABLED /
CONDITIONALLY_ENABLED models are implemented in Phase A: ols_multivariate_v1, nls_fixed_form_v1,
adf_test_v1. The rest (garch_mle_v1, var_ols_v1, arma_mle_v1, ...) are named in the registry for
future phases but have no module here yet — calling them raises NotImplementedError, never a
mocked/fake result.
"""
