import { AnalysisResult, FieldResult, FieldRow, Status } from '../types';

const r1 = (x: number) => Math.round(x * 10) / 10;

export function median(xs: number[]): number {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/**
 * Висновок на рівні поля (спрощена версія ТЗ v1.6, без пікселів):
 * Δ = (після − до) / до × 100; медіана Δ — окремо для кожної культури;
 * «Падіння», якщо Δ − медіана < −T; «Ріст», якщо > T; поля без культури не рахуються.
 */
export function analyse(rows: FieldRow[], threshold: number): AnalysisResult {
  const withCrop = rows.filter((r): r is FieldRow & { crop: string } => !!r.crop);
  const deltas = withCrop.map((r) => ({ ...r, delta: r1(((r.ndviAfter - r.ndviBefore) / r.ndviBefore) * 100) }));

  const medians: Record<string, number> = {};
  for (const crop of new Set(deltas.map((r) => r.crop))) {
    medians[crop] = r1(median(deltas.filter((r) => r.crop === crop).map((r) => r.delta)));
  }

  const fields: FieldResult[] = deltas
    .map((r) => {
      const deviation = r1(r.delta - medians[r.crop]);
      const status: Status = deviation < -threshold ? 'decline' : deviation > threshold ? 'growth' : 'normal';
      return { ...r, deviation, status };
    })
    .sort((a, b) => a.deviation - b.deviation);

  const sum = (s: Status) => ({
    fields: fields.filter((f) => f.status === s).length,
    area: r1(fields.filter((f) => f.status === s).reduce((t, f) => t + f.area, 0)),
  });

  return {
    threshold,
    medians,
    fields,
    noCrop: rows.filter((r) => !r.crop).map(({ id, name, area }) => ({ id, name, area })),
    summary: { decline: sum('decline'), normal: sum('normal'), growth: sum('growth') },
  };
}
