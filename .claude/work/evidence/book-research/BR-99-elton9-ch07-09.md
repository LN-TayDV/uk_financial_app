# BR-99-elton9-ch07-09 — Elton, Gruber, Brown, Goetzmann: Modern Portfolio Theory and Investment Analysis 9th Ed — Chapters 7–9

**Source:** ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. (754p)
**Extraction:** Chapter bodies span lines ~14639–23902 (pages ~126–210; Part 2 Portfolio Analysis, Section 1 continues). Ch7 @14639, Ch8 @18255, Ch9 @20175.
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-99-elton9-ch07-001 — The Single-Index Model

| Field | Value |
|-------|-------|
| evidence_id | BR-99-elton9-ch07-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 7 |
| section | 7.1 The Inputs to Portfolio Analysis; 7.2 Single-Index Models: An Overview; 7.3–7.5 Characteristics, Input Reduction, Portfolio Beta/Alpha |
| page | ~126–135 (lines 14639–15900) |
| content_supported | **Inputs problem:** defining the efficient frontier needs N expected returns, N variances, and N(N−1)/2 correlations (150–250 stocks → 11,175–31,125 correlation coefficients) — infeasible to estimate directly. **Single-index model:** Ri = αi + βi·Rm + ei, where αi = component independent of market (αi = αi + ei), βi = sensitivity of Ri to market, ei = random residual with E(ei)=0. **Assumptions:** (1) E[ei(Rm−Rm)]=0 (index unrelated to unique return); (2) E(eiej)=0 (securities related only through common market response — no industry effects). **Derived results:** E(Ri)=αi+βi·Rm; σi² = βi²σm² + σei² (market risk + unique/residual risk); σij = βiβjσm² (covariance depends *only* on market risk — key simplification; unique risk does not cause co-movement). **Input reduction:** 3N+2 estimates (or 3N+1 with mean/variance/beta/market variance) vs 11,175–31,125 — for 150–250 stocks only 452–752 estimates. **Portfolio beta** βP = ΣXi·βi and **portfolio alpha** αP = ΣXi·αi, so RP = αP + βP·Rm. Market portfolio has βP=1, αP=0 → β=1 for the market; stocks with β>1 riskier than market, β<1 less risky. Beta estimated via time-series regression (Ri on Rm); β = σim/σm² (example β=12/8=1.5). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-053 (single-index model equation), ELT-054 (market vs unique/residual risk), ELT-055 (single-index covariance structure), ELT-056 (input reduction 3N+2), ELT-057 (portfolio beta/alpha) |
| linked_test | none-yet |
| source_file | `BR-99-elton9-ch07-09.md` |

---

## BR-99-elton9-ch08-001 — The Multi-Index Model

| Field | Value |
|-------|-------|
| evidence_id | BR-99-elton9-ch08-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 8 |
| section | 8.1 The Multi-Index Model (Industry Index Models, How Well Do Multi-Index Models Work?) |
| page | ~157–162 (lines 18255–18900) |
| content_supported | **Multi-index model:** Ri = ai + bi1I1 + bi2I2 + … + biL·IL + ci, where Ik are L indexes (e.g. market + industry), bik = sensitivity to index k, ci = residual. **Assumptions:** E(ci)=0; E[(Ij−Ij)(Ik−Ik)]=0 (indexes mutually uncorrelated — by construction); E[ci(Ij−Ij)]=0 (residual uncorrelated with each index — by construction); E(cicj)=0 (residuals of different stocks uncorrelated — the *assumption* that only comovement through the specified indexes matters). **Derived:** E(Ri)=ai+Σbik·Ik; σi² = Σ bik²·σIk² + σci²; σij = Σ bik·bjk·σIk² (covariances only through common indexes). **Input reduction:** 2N + 2L + L·N estimates (150–250 stocks, 10 indexes → 1,820–3,020 inputs — more than single-index but far less than full matrix). **Industry index models** (King 1966; market + industry): Ri = ai + bim·Im + bij·Ij + ci; covariance = bim·bkm·σm² + bij·bkj·σIj² (same industry) or bim·bkm·σm² (different industry); inputs cut to 4N + 2L + 2. **King (1966) finding:** over 1927–1960, a market index explained ~50% of total variation in stock price (later ~30%), industry factors an additional ~10% — evidence that industry effects exist beyond the single market index. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-058 (multi-index model equation), ELT-059 (index covariance structure), ELT-060 (industry index models), ELT-061 (market vs industry factor contribution — King 1966) |
| linked_test | none-yet |
| source_file | `BR-99-elton9-ch07-09.md` |

---

## BR-99-elton9-ch09-001 — Simple Technique: Ranking by Excess Return to Beta (Single-Index Model)

| Field | Value |
|-------|-------|
| evidence_id | BR-99-elton9-ch09-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 9 |
| section | 9.1 Simple Techniques for Determining the Efficient Frontier (The Single-Index Model: Ranking Securities, Cutoff Rate) |
| page | ~177–185 (lines 20175–21150) |
| content_supported | When the single-index model describes covariances, a **single number ranks the desirability** of including a stock: the **excess return-to-beta ratio (Ri − RF)/βi** = additional return (beyond the riskless rate) per unit of nondiversifiable (beta) risk. **Ranking rule:** order stocks from highest to lowest (Ri−RF)/βi; if a stock with ratio (Ri−RF)/βi is included in the optimum portfolio, all stocks with *higher* ratios are included; if a stock is excluded, all with lower ratios are excluded. **Cutoff rate C*:** a unique cutoff such that all stocks with (Ri−RF)/βi > C* are included and those below are excluded — stocks are selected *by inspection* once C* is known. **Cutoff-rate formula** (Table 9.2): Ci = [σm²·Σj (Rj−RF)βj/σej²] / [1 + σm²·Σj βj²/σej²], computed cumulatively over ranked stocks; C* is the Ci at the last included security. Example (σm²=10, RF=5%, 10 stocks): ranking ratios 10,8,7,6,6,4,3,2.5,2,1.0; C*≈5.45 → securities 1–5 included. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-062 (excess return-to-beta ratio), ELT-063 (stock ranking by (Ri−RF)/βi), ELT-064 (cutoff rate C* & formula) |
| linked_test | none-yet |
| source_file | `BR-99-elton9-ch07-09.md` |

---

## BR-99-elton9-ch09-002 — Simple Technique: Ranking by Excess Return to Standard Deviation & Portfolio Weights

| Field | Value |
|-------|-------|
| evidence_id | BR-99-elton9-ch09-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 9 |
| section | 9.2 Ranking by Excess Return to Standard Deviation; 9.3 Determining the Amount to Invest |
| page | ~186–200 (lines 22200–23200) |
| content_supported | **When the single-index model is NOT assumed**, an analogous simple ranking uses the **excess return-to-standard-deviation ratio (Ri − RF)/σi**. Ranking rule: include all stocks with (Ri−RF)/σi greater than a cutoff Ci, where Ci = [Σj (Rj−RF)/σj] / [Σj 1/σj²], evaluated cumulatively (Table 9.7). **C\* occurs where (Ri−RF)/σi = Ci** — the only point where all stocks ranked 1..i have higher excess return to standard deviation and all stocks i+1..N have lower. Example (Table 9.6/9.7, RF=5%): ranked (Ri−RF)/σi = 8.0,7.0,6.0,5.0,4.5,4.0,3.5,3.0,2.0,2.0,1.5,1.0; C*=C3=5.25 → securities 1–3 included. **Determining amounts:** the optimum proportion to invest in each security is computed from the cutoff C* and each security's parameters (residual variance σei² / σi², beta or standard deviation) via a closed-form formula (Appendix B); amounts decrease as a security's ranking ratio approaches C*, and all included weights are scaled so ΣXi=1. **Short sales** extend the procedure (securities below C* are sold short; a second cutoff governs the short list). These ranking techniques reproduce the optimum portfolios of Chapter 6 with far less computation. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-065 (excess return-to-standard-deviation ratio), ELT-066 (cutoff Ci formula, no single-index), ELT-067 (optimal weight allocation), ELT-068 (short-sale extension) |
| linked_test | none-yet |
| source_file | `BR-99-elton9-ch07-09.md` |

---

## Chapter Summary

Section 1 of Part 2 closes with correlation-structure models and the simple techniques they enable. **Chapter 7 (Single-Index Model):** the full covariance matrix is infeasible (11,175–31,125 correlations for 150–250 stocks), so comovement is assumed to arise from a single common market index: Ri = αi + βi·Rm + ei, with E(ei)=0 and E(eiej)=0 (the key assumption — securities move together only through the market). This yields E(Ri)=αi+βi·Rm, σi² = βi²σm² + σei² (systematic + unique risk), and σij = βiβjσm² (covariance only via market). It cuts inputs to 3N+2; portfolio beta βP=ΣXiβi, market β=1. **Chapter 8 (Multi-Index Models):** add L indexes (e.g. market + industries), Ri = ai+Σbik·Ik+ci, with E(cicj)=0; σij = Σbik·bjk·σIk²; inputs 2N+2L+LN; the industry model (King 1966) uses market + one industry and cuts inputs to 4N+2L+2 (King found market ≈50%, industry ≈10% of variation). **Chapter 9 (Simple Techniques):** with the single-index model, rank stocks by **excess return to beta** (Ri−RF)/βi and include all above a **cutoff rate C*** (C*=Ci=[σm²·Σ(Rj−RF)βj/σej²]/[1+σm²·Σβj²/σej²]); without the single-index model, rank by **excess return to standard deviation** (Ri−RF)/σi with cutoff Ci=[Σ(Rj−RF)/σj]/[Σ1/σj²]. Optimal weights follow a closed form from C* and each security's parameters, with short-sale extensions. These rules reproduce Chapter 6's optimum with far less computation.

**Related evidence:** BR-98-elton9-ch04-06 (Ch4-6 mean-variance & Z-matrix — predecessor); BR-97-elton9-ch01-03 (Ch1-3 foundations); BR-02-elton9-* (existing Ch5/7/13/16/24/26 records); CON-001 Efficient Frontier, CON-177 Covariance & Correlation, CON-181 Z-Matrix Method (concept registry); Bodie Ch9 (BR-12/concepts) CAPM & beta; Ross Ch13 (BR-45) CAPM beta.