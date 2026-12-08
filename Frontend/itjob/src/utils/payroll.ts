import {
  BASE_SALARY,
  EMPLOYEE_RATES,
  EMPLOYER_RATES,
  INSURANCE_CAP_MULTIPLIER,
  LUMP_SUM_SOCIAL,
  MONTHS_PER_YEAR,
  REGION_MIN_WAGE,
  TAX_REGIMES,
  UNEMPLOYMENT,
  type Region,
  type TaxRegime,
} from "@/constants/payroll";

export const formatVnd = (value: number): string => `${Math.round(value).toLocaleString("vi-VN")} ₫`;

export const getRegime = (id: TaxRegime["id"]): TaxRegime => TAX_REGIMES.find((r) => r.id === id) ?? TAX_REGIMES[0];

export interface BracketLine {
  from: number;
  to: number;
  rate: number;
  taxable: number;
  tax: number;
}

export const calcTax = (taxableIncome: number, regime: TaxRegime): { total: number; lines: BracketLine[] } => {
  const lines: BracketLine[] = [];
  let from = 0;
  let total = 0;
  for (const { upTo, rate } of regime.brackets) {
    const taxable = Math.max(0, Math.min(taxableIncome, upTo) - from);
    const tax = taxable * rate;
    lines.push({ from, to: upTo, rate, taxable, tax });
    total += tax;
    from = upTo;
  }
  return { total, lines };
};

export interface PayrollInput {
  gross: number;
  dependents: number;
  region: Region;
  regime: TaxRegime["id"];
  /** Mức lương đóng bảo hiểm; mặc định bằng gross */
  insuranceSalary?: number;
}

export interface PayrollResult {
  gross: number;
  social: number;
  health: number;
  unemployment: number;
  insuranceTotal: number;
  personalDeduction: number;
  dependentDeduction: number;
  taxableIncome: number;
  tax: number;
  net: number;
  lines: BracketLine[];
  employerContribution: number;
  employerCost: number;
}

export const calcPayroll = (input: PayrollInput): PayrollResult => {
  const regime = getRegime(input.regime);
  const base = input.insuranceSalary ?? input.gross;
  const socialBase = Math.min(base, BASE_SALARY * INSURANCE_CAP_MULTIPLIER);
  const unemploymentBase = Math.min(base, REGION_MIN_WAGE[input.region] * INSURANCE_CAP_MULTIPLIER);

  const social = socialBase * EMPLOYEE_RATES.social;
  const health = socialBase * EMPLOYEE_RATES.health;
  const unemployment = unemploymentBase * EMPLOYEE_RATES.unemployment;
  const insuranceTotal = social + health + unemployment;

  const dependentDeduction = input.dependents * regime.dependentDeduction;
  const taxableIncome = Math.max(0, input.gross - insuranceTotal - regime.personalDeduction - dependentDeduction);
  const { total: tax, lines } = calcTax(taxableIncome, regime);

  const employerContribution =
    socialBase * (EMPLOYER_RATES.social + EMPLOYER_RATES.health) + unemploymentBase * EMPLOYER_RATES.unemployment;

  return {
    gross: input.gross,
    social,
    health,
    unemployment,
    insuranceTotal,
    personalDeduction: regime.personalDeduction,
    dependentDeduction,
    taxableIncome,
    tax,
    net: input.gross - insuranceTotal - tax,
    lines,
    employerContribution,
    employerCost: input.gross + employerContribution,
  };
};

/** Net tăng đơn điệu theo gross nên tìm gross bằng chia đôi. */
export const grossFromNet = (net: number, rest: Omit<PayrollInput, "gross" | "insuranceSalary">): number => {
  let low = net;
  let high = net * 2 + 1_000_000;
  while (calcPayroll({ ...rest, gross: high }).net < net) high *= 2;
  for (let i = 0; i < 60; i += 1) {
    const mid = (low + high) / 2;
    if (calcPayroll({ ...rest, gross: mid }).net < net) low = mid;
    else high = mid;
  }
  return Math.round(high);
};

export interface UnemploymentInput {
  avgSalary6Months: number;
  contributionMonths: number;
  region: Region;
}

export interface UnemploymentResult {
  eligible: boolean;
  monthlyBenefit: number;
  months: number;
  total: number;
  capped: boolean;
}

export const calcUnemployment = ({ avgSalary6Months, contributionMonths, region }: UnemploymentInput): UnemploymentResult => {
  if (contributionMonths < UNEMPLOYMENT.minContributionMonths) {
    return { eligible: false, monthlyBenefit: 0, months: 0, total: 0, capped: false };
  }
  const cap = REGION_MIN_WAGE[region] * UNEMPLOYMENT.maxBenefitMultiplier;
  const raw = avgSalary6Months * UNEMPLOYMENT.benefitRate;
  const monthlyBenefit = Math.min(raw, cap);
  const extraYears = Math.floor(Math.max(0, contributionMonths - UNEMPLOYMENT.baseUpToMonths) / MONTHS_PER_YEAR);
  const months = Math.min(UNEMPLOYMENT.baseMonths + extraYears * UNEMPLOYMENT.monthsPerExtraYear, UNEMPLOYMENT.maxMonths);
  return { eligible: true, monthlyBenefit, months, total: monthlyBenefit * months, capped: raw > cap };
};

/** Số tháng lẻ: 1–6 tháng tính 0,5 năm, 7–11 tháng tính 1 năm. */
export const monthsToYears = (months: number): number => {
  const whole = Math.floor(months / MONTHS_PER_YEAR);
  const rest = months % MONTHS_PER_YEAR;
  if (rest === 0) return whole;
  return whole + (rest <= 6 ? 0.5 : 1);
};

export interface LumpSumInput {
  monthsBefore2014: number;
  monthsFrom2014: number;
  avgSalary: number;
}

export const calcLumpSumSocial = ({ monthsBefore2014, monthsFrom2014, avgSalary }: LumpSumInput) => {
  const yearsBefore = monthsBefore2014 / MONTHS_PER_YEAR;
  const yearsFrom = monthsToYears(monthsFrom2014);
  const multiplier = yearsBefore * LUMP_SUM_SOCIAL.multiplierBefore2014 + yearsFrom * LUMP_SUM_SOCIAL.multiplierFrom2014;
  return { yearsBefore, yearsFrom, multiplier, total: multiplier * avgSalary };
};

export interface CompoundInput {
  principal: number;
  monthly: number;
  annualRate: number;
  years: number;
}

export interface CompoundRow {
  year: number;
  deposited: number;
  interest: number;
  balance: number;
}

export const calcCompound = ({ principal, monthly, annualRate, years }: CompoundInput): CompoundRow[] => {
  const r = annualRate / 100 / MONTHS_PER_YEAR;
  const rows: CompoundRow[] = [];
  let balance = principal;
  for (let month = 1; month <= years * MONTHS_PER_YEAR; month += 1) {
    balance = balance * (1 + r) + monthly;
    if (month % MONTHS_PER_YEAR === 0) {
      const deposited = principal + monthly * month;
      rows.push({ year: month / MONTHS_PER_YEAR, deposited, interest: balance - deposited, balance });
    }
  }
  return rows;
};

export interface SavingsInput {
  target: number;
  initial: number;
  annualRate: number;
  years: number;
}

/** Số tiền cần gửi mỗi tháng để chạm mục tiêu sau `years` năm. */
export const calcMonthlySaving = ({ target, initial, annualRate, years }: SavingsInput): number => {
  const n = years * MONTHS_PER_YEAR;
  const r = annualRate / 100 / MONTHS_PER_YEAR;
  if (n <= 0) return 0;
  const grownInitial = initial * (1 + r) ** n;
  const gap = Math.max(0, target - grownInitial);
  return r === 0 ? gap / n : (gap * r) / ((1 + r) ** n - 1);
};
