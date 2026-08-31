/**
 * Generates FormulaExtendedGoldenCases.java — 4 textbook cases × 20 groups (80 cases).
 * Run: node generate-extended-golden-cases.mjs
 */
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
let repoRoot = __dirname;
for (let i = 0; i < 20; i++) {
    if (fs.existsSync(path.join(repoRoot, 'uk.fn', 'fn.ctx', 'func'))) break;
    repoRoot = path.dirname(repoRoot);
}
const outPath = path.join(
    repoRoot,
    'uk.fn/fn.ctx/func/nts.uk.ctx.func.dom/src/main/java/nts/uk/ctx/func/dom/formula/eval/FormulaExtendedGoldenCases.java',
);

const prob = ['0.25', '0.25', '0.25', '0.25'];
const ret = ['0.10', '0.12', '0.08', '0.14'];
const mkt = ['0.08', '0.10', '0.06', '0.12'];
const w3 = ['0.5', '0.3', '0.2'];
const coup3 = ['0.05', '0.06', '0.04'];
const mat3 = ['2', '5', '7'];
const betas2 = ['0.6', '0.4'];
const betas2b = ['1.2', '0.8'];
const ret2 = ['0.10', '0.12'];
const facB = ['0.6', '0.4'];
const facP = ['0.04', '0.02'];
const portP = ['c11', '0.04', 'c12', '0.006', 'c22', '0.09', 'riskFree', '0.03', 'portfolioValue', '1000000', 'zScore', '1.645'];

function npv(r, cfs) {
    return cfs.reduce((s, cf, i) => s + cf / Math.pow(1 + r, i), 0);
}

const er = prob.reduce((s, p, i) => s + +p * +ret[i], 0);
const erm = prob.reduce((s, p, i) => s + +p * +mkt[i], 0);
let cov76 = 0;
for (let i = 0; i < 4; i++) cov76 += +prob[i] * (ret[i] - er) * (mkt[i] - erm);
const wam = (0.5 * 2 + 0.3 * 5 + 0.2 * 7) / 1;
const wac = (0.5 * 0.05 + 0.3 * 0.06 + 0.2 * 0.04) / 1;
const pvar = 0.6 ** 2 * 0.04 + 0.4 ** 2 * 0.09 + 2 * 0.6 * 0.4 * 0.006;
const dd223 = Math.sqrt(((-0.03) ** 2) / 2);
const sort224 = (0.1 - 0.05) / dd223;
const var313 = [1, 2, 3, 4];
const mean313 = var313.reduce((a, b) => a + b, 0) / 4;
const svar313 = var313.reduce((s, x) => s + (x - mean313) ** 2, 0) / 3;

/** @type {Array<{g:number,id:string,num:number,title:string,params?:Record<string,string>,cf?:string[],cf2?:string[],cf3?:string[],exp:number,tol:number}>} */
const CASES = [
    {
        g: 1,
        id: 'EG-G1-01',
        num: 1,
        title: 'G1 #1 NWC = CA-CL',
        params: {currentAssets: '100', currentLiabilities: '40'},
        exp: 60,
        tol: 1e-6
    },
    {
        g: 1,
        id: 'EG-G1-04',
        num: 4,
        title: 'G1 #4 OCF = EBIT(1-T)+Dep',
        params: {ebit: '100', taxRate: '0.25', depreciation: '20'},
        exp: 95,
        tol: 1e-6
    },
    {
        g: 1,
        id: 'EG-G1-22',
        num: 22,
        title: 'G1 #22 Profit margin',
        params: {netIncome: '50', sales: '500'},
        exp: 0.1,
        tol: 1e-6
    },
    {
        g: 1,
        id: 'EG-G1-25',
        num: 25,
        title: 'G1 #25 ROE',
        params: {netIncome: '50', equity: '400'},
        exp: 0.125,
        tol: 1e-6
    },
    {
        g: 2,
        id: 'EG-G2-31',
        num: 31,
        title: 'G2 #31 FV = PV(1+r)^n',
        params: {presentValue: '100', rate: '0.08', periods: '10'},
        exp: 215.89249972727882,
        tol: 1e-3
    },
    {
        g: 2,
        id: 'EG-G2-36',
        num: 36,
        title: 'G2 #36 PV annuity',
        params: {payment: '100', rate: '0.08', periods: '10'},
        exp: 671.0081398941447,
        tol: 1e-2
    },
    {
        g: 2,
        id: 'EG-G2-39',
        num: 39,
        title: 'G2 #39 PV perpetuity C/r',
        params: {cashFlow: '10', rate: '0.05'},
        exp: 200,
        tol: 1e-6
    },
    {
        g: 2,
        id: 'EG-G2-29',
        num: 29,
        title: 'G2 #29 Equity multiplier',
        params: {assets: '1000', equity: '400'},
        exp: 2.5,
        tol: 1e-6
    },
    {
        g: 3,
        id: 'EG-G3-54',
        num: 54,
        title: 'G3 #54 D1 = D0(1+g)',
        params: {dividend0: '1.92', growth: '0.04'},
        exp: 1.9968,
        tol: 1e-6
    },
    {
        g: 3,
        id: 'EG-G3-46',
        num: 46,
        title: 'G3 #46 Coupon = rate×Face',
        params: {couponRate: '0.10', faceValue: '100'},
        exp: 10,
        tol: 1e-6
    },
    {
        g: 3,
        id: 'EG-G3-59',
        num: 59,
        title: 'G3 #59 g = ROE×b',
        params: {roe: '0.15', retentionRatio: '0.60'},
        exp: 0.09,
        tol: 1e-6
    },
    {
        g: 3,
        id: 'EG-G3-62',
        num: 62,
        title: 'G3 #62 NPV',
        params: {rate: '0.10'},
        cf: ['-100', '30', '40', '50'],
        exp: npv(0.1, [-100, 30, 40, 50]),
        tol: 1e-2
    },
    {g: 4, id: 'EG-G4-72', num: 72, title: 'G4 #72 E(R)=ΣPi Ri', cf: prob, cf2: ret, exp: er, tol: 1e-6},
    {g: 4, id: 'EG-G4-76', num: 76, title: 'G4 #76 Covariance', cf: prob, cf2: ret, cf3: mkt, exp: cov76, tol: 1e-6},
    {
        g: 4,
        id: 'EG-G4-82',
        num: 82,
        title: 'G4 #82 Sharpe',
        params: {portfolioReturn: '0.12', riskFree: '0.03', portfolioStdDev: '0.18'},
        exp: 0.5,
        tol: 1e-6
    },
    {
        g: 4,
        id: 'EG-G4-80',
        num: 80,
        title: 'G4 #80 β = Cov/Var',
        params: {covarianceWithMarket: '0.0015', marketVariance: '0.0225'},
        exp: 0.0015 / 0.0225,
        tol: 1e-6
    },
    {
        g: 5,
        id: 'EG-G5-107',
        num: 107,
        title: 'G5 #107 Put payoff max(K-S,0)',
        params: {spot: '50', strike: '55'},
        exp: 5,
        tol: 1e-6
    },
    {
        g: 5,
        id: 'EG-G5-91',
        num: 91,
        title: 'G5 #91 DOL = %ΔEBIT/%ΔSales',
        params: {percentChangeEbit: '0.20', percentChangeSales: '0.10'},
        exp: 2,
        tol: 1e-6
    },
    {
        g: 5,
        id: 'EG-G5-92',
        num: 92,
        title: 'G5 #92 DFL = %ΔEPS/%ΔEBIT',
        params: {percentChangeEps: '0.30', percentChangeEbit: '0.20'},
        exp: 1.5,
        tol: 1e-6
    },
    {
        g: 5,
        id: 'EG-G5-94',
        num: 94,
        title: 'G5 #94 EPS = (NI-Pref)/S',
        params: {netIncome: '100', preferredDividends: '10', sharesOutstanding: '50'},
        exp: 1.8,
        tol: 1e-6
    },
    {
        g: 6,
        id: 'EG-G6-137',
        num: 137,
        title: 'G6 #137 BE = FC/(P-VC)',
        params: {fixedCost: '10000', price: '50', variableCost: '30'},
        exp: 500,
        tol: 1e-6
    },
    {
        g: 6,
        id: 'EG-G6-138',
        num: 138,
        title: 'G6 #138 CM = P-VC',
        params: {price: '50', variableCost: '30'},
        exp: 20,
        tol: 1e-6
    },
    {
        g: 6,
        id: 'EG-G6-141',
        num: 141,
        title: 'G6 #141 EVA = NOPAT-Charge',
        params: {nopat: '112.5', capitalCharge: '100'},
        exp: 12.5,
        tol: 1e-6
    },
    {
        g: 6,
        id: 'EG-G6-142',
        num: 142,
        title: 'G6 #142 Charge = WACC×IC',
        params: {wacc: '0.10', investedCapital: '1000'},
        exp: 100,
        tol: 1e-6
    },
    {
        g: 7,
        id: 'EG-G7-179',
        num: 179,
        title: 'G7 #179 Net debt = D-Cash',
        params: {totalDebt: '300', cash: '100'},
        exp: 200,
        tol: 1e-6
    },
    {
        g: 7,
        id: 'EG-G7-181',
        num: 181,
        title: 'G7 #181 Return pt = L+h/3',
        params: {lowerLimit: '10000', spread: '6000'},
        exp: 12000,
        tol: 1e-6
    },
    {
        g: 7,
        id: 'EG-G7-188',
        num: 188,
        title: 'G7 #188 NOPAT = EBIT(1-T)',
        params: {ebit: '150', taxRate: '0.25'},
        exp: 112.5,
        tol: 1e-6
    },
    {
        g: 7,
        id: 'EG-G7-189',
        num: 189,
        title: 'G7 #189 Interest tax shield',
        params: {interest: '20', taxRate: '0.25'},
        exp: 5,
        tol: 1e-6
    },
    {
        g: 8,
        id: 'EG-G8-207',
        num: 207,
        title: 'G8 #207 E(Rp)=ΣWi Ri',
        cf: ['0.6', '0.4'],
        cf2: ret2,
        exp: 0.108,
        tol: 1e-6
    },
    {
        g: 8,
        id: 'EG-G8-209',
        num: 209,
        title: 'G8 #209 CML return',
        params: {riskFree: '0.03', marketReturn: '0.10', marketStdDev: '0.15', portfolioStdDev: '0.18'},
        exp: 0.114,
        tol: 1e-4
    },
    {
        g: 8,
        id: 'EG-G8-210',
        num: 210,
        title: 'G8 #210 SML CAPM',
        params: {riskFree: '0.03', beta: '1.2', marketReturn: '0.10'},
        exp: 0.114,
        tol: 1e-4
    },
    {
        g: 8,
        id: 'EG-G8-215',
        num: 215,
        title: 'G8 #215 Rebalance |Δw|×V',
        params: {targetWeight: '0.60', currentWeight: '0.55', portfolioValue: '1000000'},
        exp: 50000,
        tol: 1e-6
    },
    {
        g: 9,
        id: 'EG-G9-234',
        num: 234,
        title: 'G9 #234 ROIC = NOPAT/IC',
        params: {nopat: '112.5', investedCapital: '1000'},
        exp: 0.1125,
        tol: 1e-6
    },
    {
        g: 9,
        id: 'EG-G9-235',
        num: 235,
        title: 'G9 #235 IC = D+E-Cash',
        params: {debt: '300', equity: '400', cash: '100'},
        exp: 600,
        tol: 1e-6
    },
    {
        g: 9,
        id: 'EG-G9-233',
        num: 233,
        title: 'G9 #233 Economic spread',
        params: {roic: '0.12', wacc: '0.10'},
        exp: 0.02,
        tol: 1e-6
    },
    {
        g: 9,
        id: 'EG-G9-224',
        num: 224,
        title: 'G9 #224 Sortino ratio',
        params: {portfolioReturn: '0.10', mar: '0.05'},
        cf: ['0.02', '0.10'],
        exp: sort224,
        tol: 1e-3
    },
    {
        g: 10,
        id: 'EG-G10-236',
        num: 236,
        title: 'G10 #236 Altman Z',
        params: {
            workingCapitalToAssets: '0.15',
            retainedEarningsToAssets: '0.25',
            ebitToAssets: '0.12',
            marketEquityToLiabilities: '1.5',
            salesToAssets: '1.2'
        },
        exp: 3.026,
        tol: 1e-3
    },
    {
        g: 10,
        id: 'EG-G10-237',
        num: 237,
        title: 'G10 #237 EPS accretion %',
        params: {proFormaEps: '2.20', acquirerStandaloneEps: '2.00'},
        exp: 0.1,
        tol: 1e-6
    },
    {
        g: 10,
        id: 'EG-G10-239',
        num: 239,
        title: 'G10 #239 LBO MoIC = Exit/Invested',
        params: {exitEquity: '500', equityInvested: '200'},
        exp: 2.5,
        tol: 1e-6
    },
    {
        g: 10,
        id: 'EG-G10-278',
        num: 278,
        title: 'G10 #278 Cost/income',
        params: {operatingCosts: '400', operatingIncome: '600'},
        exp: 400 / 600,
        tol: 1e-6
    },
    {
        g: 11,
        id: 'EG-G11-262',
        num: 262,
        title: 'G11 #262 EL = PD×LGD×EAD',
        params: {probabilityOfDefault: '0.02', lossGivenDefault: '0.45', exposureAtDefault: '1000000'},
        exp: 9000,
        tol: 1e-6
    },
    {
        g: 11,
        id: 'EG-G11-264',
        num: 264,
        title: 'G11 #264 PD ≈ spread/(1-R)',
        params: {creditSpread: '0.015', recoveryRate: '0.40'},
        exp: 0.025,
        tol: 1e-6
    },
    {
        g: 11,
        id: 'EG-G11-285',
        num: 285,
        title: 'G11 #285 RO RWA = NI/RWA',
        params: {netIncome: '80', riskWeightedAssets: '1200'},
        exp: 80 / 1200,
        tol: 1e-6
    },
    {
        g: 11,
        id: 'EG-G11-283',
        num: 283,
        title: 'G11 #283 CET1 ratio',
        params: {cet1Capital: '140', riskWeightedAssets: '1200'},
        exp: 140 / 1200,
        tol: 1e-6
    },
    {g: 12, id: 'EG-G12-287', num: 287, title: 'G12 #287 WAM', cf: w3, cf2: mat3, exp: wam, tol: 1e-6},
    {
        g: 12,
        id: 'EG-G12-288',
        num: 288,
        title: 'G12 #288 Pool factor',
        params: {currentBalance: '800', originalBalance: '1000'},
        exp: 0.8,
        tol: 1e-6
    },
    {
        g: 12,
        id: 'EG-G12-290',
        num: 290,
        title: 'G12 #290 CE = Junior/Pool',
        params: {juniorTrancheBalance: '100', totalPoolBalance: '1000'},
        exp: 0.1,
        tol: 1e-6
    },
    {
        g: 12,
        id: 'EG-G12-289',
        num: 289,
        title: 'G12 #289 OC = Collateral/Tranche',
        params: {collateralValue: '1100', trancheNotional: '1000'},
        exp: 1.1,
        tol: 1e-6
    },
    {
        g: 13,
        id: 'EG-G13-311',
        num: 311,
        title: 'G13 #311 Roy safety-first',
        params: {expectedReturn: '0.10', thresholdReturn: '0.05', portfolioStdDev: '0.15'},
        exp: 1 / 3,
        tol: 1e-6
    },
    {g: 13, id: 'EG-G13-312', num: 312, title: 'G13 #312 Chebyshev 1-1/k²', params: {k: '2'}, exp: 0.75, tol: 1e-6},
    {
        g: 13,
        id: 'EG-G13-313',
        num: 313,
        title: 'G13 #313 Sample variance',
        cf: ['1', '2', '3', '4'],
        exp: svar313,
        tol: 1e-4
    },
    {
        g: 13,
        id: 'EG-G13-320',
        num: 320,
        title: 'G13 #320 σp² two assets',
        params: {weight1: '0.6', weight2: '0.4', variance1: '0.04', variance2: '0.09', covariance12: '0.006'},
        exp: pvar,
        tol: 1e-6
    },
    {
        g: 14,
        id: 'EG-G14-337',
        num: 337,
        title: 'G14 #337 Levered return',
        params: {portfolioReturn: '0.10', riskFree: '0.03', leverage: '1.5'},
        exp: 0.135,
        tol: 1e-6
    },
    {
        g: 14,
        id: 'EG-G14-350',
        num: 350,
        title: 'G14 #350 Altman Z (levels)',
        params: {
            workingCapital: '120',
            retainedEarnings: '200',
            ebit: '150',
            marketValueEquity: '500',
            sales: '1000',
            totalAssets: '800',
            totalLiabilities: '400'
        },
        exp: 3.14875,
        tol: 1e-3
    },
    {
        g: 14,
        id: 'EG-G14-352',
        num: 352,
        title: 'G14 #352 CFO/NI',
        params: {cashFlowFromOperations: '95', netIncome: '80'},
        exp: 95 / 80,
        tol: 1e-6
    },
    {
        g: 14,
        id: 'EG-G14-338',
        num: 338,
        title: 'G14 #338 Weight drift',
        params: {currentWeight: '0.55', targetWeight: '0.60'},
        exp: 0.05,
        tol: 1e-6
    },
    {
        g: 15,
        id: 'EG-G15-362',
        num: 362,
        title: 'G15 #362 Tax-equiv yield',
        params: {taxFreeYield: '0.04', marginalTaxRate: '0.30'},
        exp: 0.04 / 0.7,
        tol: 1e-6
    },
    {
        g: 15,
        id: 'EG-G15-378',
        num: 378,
        title: 'G15 #378 Money multiplier',
        params: {reserveRequirementRatio: '0.10'},
        exp: 10,
        tol: 1e-6
    },
    {
        g: 15,
        id: 'EG-G15-379',
        num: 379,
        title: 'G15 #379 Price elasticity',
        params: {percentChangeQuantity: '-0.05', percentChangePrice: '0.10'},
        exp: -0.5,
        tol: 1e-6
    },
    {
        g: 15,
        id: 'EG-G15-363',
        num: 363,
        title: 'G15 #363 After-tax return',
        params: {preTaxReturn: '0.10', marginalTaxRate: '0.25'},
        exp: 0.075,
        tol: 1e-6
    },
    {
        g: 16,
        id: 'EG-G16-276',
        num: 276,
        title: 'G16 #276 NIM',
        params: {interestIncome: '120', interestExpense: '60', averageEarningAssets: '2000'},
        exp: 0.03,
        tol: 1e-6
    },
    {
        g: 16,
        id: 'EG-G16-277',
        num: 277,
        title: 'G16 #277 NII = II-IE',
        params: {interestIncome: '120', interestExpense: '60'},
        exp: 60,
        tol: 1e-6
    },
    {
        g: 16,
        id: 'EG-G16-387',
        num: 387,
        title: 'G16 #387 Gordon terminal',
        params: {fcffNextPeriod: '120', wacc: '0.10', perpetualGrowth: '0.03'},
        exp: 120 / 0.07,
        tol: 1e-2
    },
    {
        g: 16,
        id: 'EG-G16-388',
        num: 388,
        title: 'G16 #388 Rf+Σβ×RP',
        params: {riskFree: '0.03'},
        cf: facB,
        cf2: facP,
        exp: 0.062,
        tol: 1e-6
    },
    {
        g: 17,
        id: 'EG-G17-408',
        num: 408,
        title: 'G17 #408 Fisher exact',
        params: {nominalRate: '0.05', inflationRate: '0.03'},
        exp: 1.05 / 1.03 - 1,
        tol: 1e-6
    },
    {
        g: 17,
        id: 'EG-G17-409',
        num: 409,
        title: 'G17 #409 Fisher approx',
        params: {realRate: '0.02', inflationRate: '0.03'},
        exp: 0.05,
        tol: 1e-6
    },
    {
        g: 17,
        id: 'EG-G17-411',
        num: 411,
        title: 'G17 #411 MM Prop II',
        params: {unleveredCostOfEquity: '0.12', costOfDebt: '0.06', debtToEquity: '0.5'},
        exp: 0.15,
        tol: 1e-6
    },
    {
        g: 17,
        id: 'EG-G17-451',
        num: 451,
        title: 'G17 #451 FF5 E(R)',
        params: {
            riskFree: '0.02',
            marketRiskPremium: '0.06',
            smbPremium: '0.02',
            hmlPremium: '0.03',
            rmwPremium: '0.01',
            cmaPremium: '0.01',
            betaMarket: '1.0',
            betaSize: '0.2',
            betaValue: '0.1',
            betaProfitability: '0.05',
            betaInvestment: '0.05'
        },
        exp: 0.088,
        tol: 1e-4
    },
    {
        g: 18,
        id: 'EG-G18-453',
        num: 453,
        title: 'G18 #453 β×Premium',
        params: {beta: '0.5', factorPremium: '0.03'},
        exp: 0.015,
        tol: 1e-6
    },
    {
        g: 18,
        id: 'EG-G18-457',
        num: 457,
        title: 'G18 #457 E/D',
        params: {debt: '400', equity: '600'},
        exp: 600 / 400,
        tol: 1e-6
    },
    {
        g: 18,
        id: 'EG-G18-460',
        num: 460,
        title: 'G18 #460 MM Re with tax',
        params: {unleveredCostOfEquity: '0.12', costOfDebt: '0.06', debtToEquity: '0.5', taxRate: '0.30'},
        exp: 0.141,
        tol: 1e-4
    },
    {
        g: 18,
        id: 'EG-G18-410',
        num: 410,
        title: 'G18 #410 MM V_L=V_U',
        params: {unleveredValue: '900'},
        exp: 900,
        tol: 1e-6
    },
    {
        g: 19,
        id: 'EG-G19-461',
        num: 461,
        title: 'G19 #461 WACC',
        params: {debt: '400', equity: '600', costOfDebt: '0.06', costOfEquity: '0.14', taxRate: '0.30'},
        exp: 0.4 * 0.06 * 0.7 + 0.6 * 0.14,
        tol: 1e-4
    },
    {
        g: 19,
        id: 'EG-G19-464',
        num: 464,
        title: 'G19 #464 EPS',
        params: {ebit: '200', interest: '24', taxRate: '0.30', preferredDividends: '0', sharesOutstanding: '50'},
        exp: ((200 - 24) * 0.7) / 50,
        tol: 1e-4
    },
    {
        g: 19,
        id: 'EG-G19-465',
        num: 465,
        title: 'G19 #465 EBIT-EPS indifference',
        params: {interestPlanA: '100', sharesPlanA: '100', interestPlanB: '50', sharesPlanB: '80'},
        exp: -150,
        tol: 1e-4
    },
    {
        g: 19,
        id: 'EG-G19-477',
        num: 477,
        title: 'G19 #477 V_L=V_U+T_c D',
        params: {unleveredValue: '900', taxRate: '0.30', debt: '400'},
        exp: 1020,
        tol: 1e-6
    },
    {
        g: 20,
        id: 'EG-G20-458',
        num: 458,
        title: 'G20 #458 W_d = D/(D+E)',
        params: {debt: '400', equity: '600'},
        exp: 0.4,
        tol: 1e-6
    },
    {
        g: 20,
        id: 'EG-G20-466',
        num: 466,
        title: 'G20 #466 I = K_d×D',
        params: {costOfDebt: '0.06', debt: '400'},
        exp: 24,
        tol: 1e-6
    },
    {
        g: 20,
        id: 'EG-G20-468',
        num: 468,
        title: 'G20 #468 S1 = S0-Repurch',
        params: {sharesBefore: '50', sharesRepurchased: '5'},
        exp: 45,
        tol: 1e-6
    },
    {
        g: 20,
        id: 'EG-G20-472',
        num: 472,
        title: 'G20 #472 E = V-D',
        params: {firmValue: '1000', debt: '400'},
        exp: 600,
        tol: 1e-6
    },
];

function emitParams(params) {
    if (!params || !Object.keys(params).length) return 'Map.of()';
    const entries = Object.entries(params).map(([k, v]) => `                                "${k}", bd("${v}")`);
    return `Map.of(\n${entries.join(',\n')})`;
}

function emitArr(name, arr) {
    if (!arr) return 'null';
    return `arr(${arr.map((v) => `"${v}"`).join(', ')})`;
}

const body = CASES.map((c) => {
    const cf = c.cf ? `,\n                                ${emitArr('cf', c.cf)}` : ',\n                                null';
    const cf2 = c.cf2 ? `,\n                                ${emitArr('cf2', c.cf2)}` : ',\n                                null';
    const cf3 = c.cf3 ? `,\n                                ${emitArr('cf3', c.cf3)}` : ',\n                                null';
    const cf3val = c.cf3 ? emitArr('cf3', c.cf3) : 'null';
    return `                new FormulaReviewGroupGoldenCases.GroupCase(
                        ${c.g},
                        "${c.id}",
                        "${c.title}",
                        new FormulaEvaluateRequest(
                                ${c.num},
                                ${emitParams(c.params)}${c.cf ? `,\n                                ${emitArr('cf', c.cf)}` : ',\n                                null'}${c.cf2 ? `,\n                                ${emitArr('cf2', c.cf2)}` : c.cf && !c.cf3 ? ',\n                                null' : ''}${c.cf2 && !c.cf3 ? ',\n                                null' : ''}${c.cf3 ? `,\n                                ${cf3val}` : c.cf && !c.cf2 ? ',\n                                null,\n                                null' : ''}),
                        ${c.exp},
                        ${c.tol === 1e-6 ? 'FormulaEvalTestSupport.DEFAULT_TOL' : c.tol})`;
}).join(',\n');

// Fix request emission - cleaner helper
function emitCase(c) {
    const parts = [`${c.num}`, emitParams(c.params)];
    parts.push(c.cf ? emitArr('cf', c.cf) : 'null');
    parts.push(c.cf2 ? emitArr('cf2', c.cf2) : 'null');
    parts.push(c.cf3 ? emitArr('cf3', c.cf3) : 'null');
    const req = `new FormulaEvaluateRequest(\n                                ${parts.join(',\n                                ')})`;
    const tol = c.tol === 1e-6 ? 'FormulaEvalTestSupport.DEFAULT_TOL' : String(c.tol);
    return `                new FormulaReviewGroupGoldenCases.GroupCase(
                        ${c.g},
                        "${c.id}",
                        "${c.title}",
                        ${req},
                        ${c.exp},
                        ${tol})`;
}

const java = `package nts.uk.ctx.func.dom.formula.eval;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

/**
 * Extended golden evaluate — 4 textbook cases × 20 review groups (80 cases).
 * Merged with {@link FormulaReviewGroupGoldenCases} via {@link FormulaEvaluateGoldenCases}.
 */
public final class FormulaExtendedGoldenCases {

    private FormulaExtendedGoldenCases() {
    }

    public static List<FormulaReviewGroupGoldenCases.GroupCase> all() {
        return List.of(
${CASES.map(emitCase).join(',\n')});
    }

    public static void runAll() {
        for (FormulaReviewGroupGoldenCases.GroupCase c : all()) {
            FormulaReviewGroupGoldenCases.runCase(c);
        }
    }

    private static BigDecimal bd(String v) {
        return new BigDecimal(v);
    }

    private static BigDecimal[] arr(String... v) {
        BigDecimal[] out = new BigDecimal[v.length];
        for (int i = 0; i < v.length; i++) {
            out[i] = bd(v[i]);
        }
        return out;
    }
}
`;

fs.writeFileSync(outPath, java, 'utf8');
console.log(`Wrote ${CASES.length} cases → ${outPath}`);
