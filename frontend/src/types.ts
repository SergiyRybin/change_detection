// Дублює backend/src/types.ts — тримайте в синхроні.
export type Status = 'decline' | 'normal' | 'growth';

export interface FieldResult {
  id: number; name: string; area: number; crop: string;
  ndviBefore: number; ndviAfter: number; dateBefore: string; dateAfter: string;
  delta: number; deviation: number; status: Status;
}

export interface AnalysisResult {
  threshold: number;
  medians: Record<string, number>;
  fields: FieldResult[];
  noCrop: { id: number; name: string; area: number }[];
  summary: Record<Status, { fields: number; area: number }>;
}
