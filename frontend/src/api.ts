import type { AnalysisResult } from './types';

export async function fetchAnalysis(): Promise<AnalysisResult> {
  const res = await fetch('/api/analysis');
  const body = await res.json();
  if (!res.ok) throw new Error(body?.message ?? `HTTP ${res.status}`);
  return body;
}
