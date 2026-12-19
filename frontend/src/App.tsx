import { useEffect, useState } from 'react';
import { fetchAnalysis } from './api';
import { fmt, signed } from './format';
import type { AnalysisResult, Status } from './types';

const LABEL: Record<Status, string> = { decline: 'Падіння', normal: 'Як зазвичай', growth: 'Ріст' };
const ORDER: Status[] = ['decline', 'normal', 'growth'];

export default function App() {
  const [data, setData] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Status | null>(null);

  useEffect(() => {
    fetchAnalysis().then(setData).catch((e: Error) => setError(e.message));
  }, []);

  if (error) return <main><h1>Помилка</h1><p className="mu">{error}</p></main>;
  if (!data) return <main><h1>Завантаження…</h1></main>;

  const { summary, fields } = data;
  const rows = filter ? fields.filter((f) => f.status === filter) : fields;

  return (
    <main>
      <h1>{summary.decline.area ? `${fmt(summary.decline.area)} га потребують уваги` : 'Помітного падіння немає'}</h1>
      <p className="mu">Поріг ±{data.threshold}% від медіани своєї культури</p>

      <div className="tiles">
        {ORDER.map((s) => (
          <button key={s} className={`tile ${filter === s ? 'on' : ''}`} aria-pressed={filter === s}
                  onClick={() => setFilter(filter === s ? null : s)}>
            <span><i className={`dot ${s}`} />{LABEL[s]}</span>
            <b>{fmt(summary[s].area)} га</b>
            <span className="mu">{summary[s].fields} з {fields.length} полів</span>
          </button>
        ))}
      </div>

      <table>
        <thead>
          <tr><th>Поле</th><th>Культура</th><th>Площа, га</th><th>NDVI до → після</th><th>Δ, %</th><th>Медіана культури</th><th>Відхилення</th></tr>
        </thead>
        <tbody>
          {rows.map((f) => (
            <tr key={f.id}>
              <td><i className={`dot ${f.status}`} />{f.name}</td>
              <td>{f.crop}</td>
              <td>{fmt(f.area)}</td>
              <td>{fmt(f.ndviBefore, 2)} → {fmt(f.ndviAfter, 2)}</td>
              <td>{signed(f.delta)}</td>
              <td>{signed(data.medians[f.crop])}</td>
              <td><b>{signed(f.deviation)}</b></td>
            </tr>
          ))}
        </tbody>
      </table>

      {data.noCrop.length > 0 && (
        <p className="note">
          Без культури, не розраховуються: {data.noCrop.map((f) => f.name).join(', ')}. Вкажіть культуру в сівозміні.
        </p>
      )}
    </main>
  );
}
