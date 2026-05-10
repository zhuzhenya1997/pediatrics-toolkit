export type Gender = 'male' | 'female';

export interface LMSValues {
  L: number;
  M: number;
  S: number;
}

export interface GrowthDataPoint {
  month: number;
  wfa: LMSValues; // Weight for Age
  hfa: LMSValues; // Stature/Height for Age
  bfa: LMSValues; // BMI for Age
}

// Data sourced from WHO simplified tables (representative points for 0-60 months)
// Boys data
export const BOYS_GROWTH_DATA: GrowthDataPoint[] = [
  { month: 0, wfa: { L: 0.3487, M: 3.3464, S: 0.1460 }, hfa: { L: 1, M: 49.88, S: 0.0379 }, bfa: { L: -1.02, M: 13.41, S: 0.0911 } },
  { month: 6, wfa: { L: 0.0524, M: 7.9044, S: 0.1200 }, hfa: { L: 1, M: 67.63, S: 0.0354 }, bfa: { L: -0.92, M: 17.21, S: 0.0765 } },
  { month: 12, wfa: { L: -0.1601, M: 9.6762, S: 0.1180 }, hfa: { L: 1, M: 75.68, S: 0.0350 }, bfa: { L: -0.82, M: 16.81, S: 0.0745 } },
  { month: 24, wfa: { L: -0.4208, M: 12.151, S: 0.1180 }, hfa: { L: 1, M: 87.13, S: 0.0370 }, bfa: { L: -0.72, M: 16.02, S: 0.0765 } },
  { month: 36, wfa: { L: -0.5699, M: 14.281, S: 0.1200 }, hfa: { L: 1, M: 96.14, S: 0.0380 }, bfa: { L: -0.62, M: 15.43, S: 0.0785 } },
  { month: 48, wfa: { L: -0.6722, M: 16.251, S: 0.1220 }, hfa: { L: 1, M: 103.31, S: 0.0400 }, bfa: { L: -0.52, M: 15.11, S: 0.0815 } },
  { month: 60, wfa: { L: -0.7456, M: 18.261, S: 0.1250 }, hfa: { L: 1, M: 110.03, S: 0.0420 }, bfa: { L: -0.42, M: 15.01, S: 0.0855 } }
];

// Girls data
export const GIRLS_GROWTH_DATA: GrowthDataPoint[] = [
  { month: 0, wfa: { L: 0.4356, M: 3.2322, S: 0.1410 }, hfa: { L: 1, M: 49.15, S: 0.0386 }, bfa: { L: -0.98, M: 13.31, S: 0.0921 } },
  { month: 6, wfa: { L: 0.0924, M: 7.2941, S: 0.1250 }, hfa: { L: 1, M: 65.73, S: 0.0364 }, bfa: { L: -0.88, M: 16.81, S: 0.0785 } },
  { month: 12, wfa: { L: -0.1201, M: 8.9462, S: 0.1230 }, hfa: { L: 1, M: 73.98, S: 0.0360 }, bfa: { L: -0.78, M: 16.31, S: 0.0765 } },
  { month: 24, wfa: { L: -0.3808, M: 11.481, S: 0.1230 }, hfa: { L: 1, M: 85.73, S: 0.0380 }, bfa: { L: -0.68, M: 15.62, S: 0.0795 } },
  { month: 36, wfa: { L: -0.5299, M: 13.841, S: 0.1250 }, hfa: { L: 1, M: 95.14, S: 0.0390 }, bfa: { L: -0.58, M: 15.33, S: 0.0825 } },
  { month: 48, wfa: { L: -0.6322, M: 16.031, S: 0.1280 }, hfa: { L: 1, M: 102.71, S: 0.0410 }, bfa: { L: -0.48, M: 15.11, S: 0.0865 } },
  { month: 60, wfa: { L: -0.7056, M: 18.201, S: 0.1310 }, hfa: { L: 1, M: 109.43, S: 0.0430 }, bfa: { L: -0.38, M: 15.01, S: 0.0915 } }
];
