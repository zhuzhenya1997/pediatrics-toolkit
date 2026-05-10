import { BOYS_GROWTH_DATA, GIRLS_GROWTH_DATA, type Gender, type LMSValues } from '../data/growthData';

/**
 * Calculates Z-score using Cole's LMS method
 * Z = (((X/M)^L) - 1) / (L * S)
 * If L = 0, Z = ln(X/M) / S
 */
export function calculateZScore(value: number, lms: LMSValues): number {
  const { L, M, S } = lms;
  if (L === 0) {
    return Math.log(value / M) / S;
  }
  return (Math.pow(value / M, L) - 1) / (L * S);
}

/**
 * Normal Distribution Cumulative Distribution Function (CDF)
 * Used to convert Z-score to Percentile
 */
export function zToPercentile(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp(-z * z / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + 1.330274 * t))));
  return z > 0 ? 100 * (1 - p) : 100 * p;
}

/**
 * Linear interpolation between values
 */
function interpolate(x: number, x1: number, x2: number, y1: number, y2: number): number {
  if (x1 === x2) return y1;
  return y1 + (x - x1) * (y2 - y1) / (x2 - x1);
}

/**
 * Get interpolated LMS values for a specific month
 */
export function getInterpolatedLMS(month: number, gender: Gender, type: 'wfa' | 'hfa' | 'bfa'): LMSValues {
  const data = gender === 'male' ? BOYS_GROWTH_DATA : GIRLS_GROWTH_DATA;
  
  // Find surrounding milestones
  let lower = data[0];
  let upper = data[data.length - 1];

  for (let i = 0; i < data.length - 1; i++) {
    if (month >= data[i].month && month <= data[i+1].month) {
      lower = data[i];
      upper = data[i+1];
      break;
    }
  }

  return {
    L: interpolate(month, lower.month, upper.month, lower[type].L, upper[type].L),
    M: interpolate(month, lower.month, upper.month, lower[type].M, upper[type].M),
    S: interpolate(month, lower.month, upper.month, lower[type].S, upper[type].S),
  };
}

export function getStatus(z: number): { label: string; color: string } {
  if (z > 2) return { label: '显著超出', color: 'text-red-500' };
  if (z > 1) return { label: '偏高', color: 'text-orange-500' };
  if (z >= -1) return { label: '正常', color: 'text-green-500' };
  if (z >= -2) return { label: '偏低', color: 'text-orange-500' };
  return { label: '显著偏低', color: 'text-red-500' };
}
