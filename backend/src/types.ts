/** Рядок вхідних даних: одне поле з середнім NDVI на дві дати. */
export interface FieldRow {
  id: number;
  name: string;
  area: number;           // га
  crop: string | null;    // null — культуру в сівозміні не вказано
  ndviBefore: number;
  ndviAfter: number;
  dateBefore: string;     // YYYY-MM-DD
  dateAfter: string;
}

export type Status = 'decline' | 'normal' | 'growth';

export interface FieldResult extends FieldRow {
  crop: string;
  delta: number;          // Δ, %
  deviation: number;      // Δ − медіана культури, п.п.
  status: Status;
}

export interface AnalysisResult {
  threshold: number;
  medians: Record<string, number>;
  fields: FieldResult[];
  noCrop: { id: number; name: string; area: number }[];
  summary: Record<Status, { fields: number; area: number }>;
}
