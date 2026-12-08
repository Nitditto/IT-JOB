// Số liệu theo quy định Việt Nam (hiệu lực từ 2026). Đây là ước tính tham khảo:
// khi mức lương cơ sở, lương tối thiểu vùng hoặc biểu thuế đổi, chỉ cần sửa tại file này.

export const BASE_SALARY = 2_340_000;
export const INSURANCE_CAP_MULTIPLIER = 20;

export const REGION_MIN_WAGE = {
  1: 5_310_000,
  2: 4_730_000,
  3: 4_140_000,
  4: 3_700_000,
} as const;
export type Region = keyof typeof REGION_MIN_WAGE;

export const EMPLOYEE_RATES = { social: 0.08, health: 0.015, unemployment: 0.01 } as const;
export const EMPLOYER_RATES = { social: 0.175, health: 0.03, unemployment: 0.01 } as const;

export interface TaxBracket {
  /** Thu nhập tính thuế tối đa của bậc / tháng; Infinity cho bậc cuối */
  upTo: number;
  rate: number;
}

export interface TaxRegime {
  id: "2026" | "legacy";
  label: string;
  personalDeduction: number;
  dependentDeduction: number;
  brackets: TaxBracket[];
}

export const TAX_REGIMES: TaxRegime[] = [
  {
    id: "2026",
    label: "Từ 01/07/2026 (5 bậc)",
    personalDeduction: 15_500_000,
    dependentDeduction: 6_200_000,
    brackets: [
      { upTo: 10_000_000, rate: 0.05 },
      { upTo: 30_000_000, rate: 0.1 },
      { upTo: 60_000_000, rate: 0.2 },
      { upTo: 100_000_000, rate: 0.3 },
      { upTo: Infinity, rate: 0.35 },
    ],
  },
  {
    id: "legacy",
    label: "Trước 2026 (7 bậc)",
    personalDeduction: 11_000_000,
    dependentDeduction: 4_400_000,
    brackets: [
      { upTo: 5_000_000, rate: 0.05 },
      { upTo: 10_000_000, rate: 0.1 },
      { upTo: 18_000_000, rate: 0.15 },
      { upTo: 32_000_000, rate: 0.2 },
      { upTo: 52_000_000, rate: 0.25 },
      { upTo: 80_000_000, rate: 0.3 },
      { upTo: Infinity, rate: 0.35 },
    ],
  },
];

export const UNEMPLOYMENT = {
  benefitRate: 0.6,
  maxBenefitMultiplier: 5,
  minContributionMonths: 12,
  baseMonths: 3,
  baseUpToMonths: 36,
  maxMonths: 12,
  monthsPerExtraYear: 1,
} as const;

export const LUMP_SUM_SOCIAL = {
  multiplierBefore2014: 1.5,
  multiplierFrom2014: 2,
} as const;

export const MONTHS_PER_YEAR = 12;
