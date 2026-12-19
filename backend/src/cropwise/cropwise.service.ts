import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

/**
 * Клієнт Cropwise Operations API v3.
 * Ресурси fields, crops, history_items — з документації v3.
 * TODO: ресурс супутникових знімків і назви полів NDVI перевірити в
 * https://cropwiseoperations.docs.apiary.io/ (не вигадувати).
 */
@Injectable()
export class CropwiseService {
  private readonly log = new Logger(CropwiseService.name);
  constructor(private readonly config: ConfigService) {}

  private get baseUrl() {
    return (this.config.get<string>('CROPWISE_BASE_URL') ?? 'https://operations.cropwise.com/api/v3').replace(/\/$/, '');
  }

  /** Забирає всі сторінки ресурсу (API віддає дані порціями: data + meta). */
  async getAll<T = Record<string, unknown>>(resource: string, params: Record<string, string | number> = {}): Promise<T[]> {
    const out: T[] = [];
    for (let page = 1; ; page++) {
      const qs = new URLSearchParams({ page: String(page), ...Object.fromEntries(Object.entries(params).map(([k, v]) => [k, String(v)])) });
      const res = await fetch(`${this.baseUrl}/${resource}?${qs}`, {
        headers: { 'X-User-Api-Token': this.config.get<string>('CROPWISE_TOKEN') ?? '', 'Content-Type': 'application/json' },
      });
      if (!res.ok) throw new Error(`Cropwise ${resource}: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
      const body = (await res.json()) as { data?: T[]; meta?: { response?: { limit?: number } } };
      const data = body.data ?? [];
      out.push(...data);
      const limit = body.meta?.response?.limit;
      if (!data.length || !limit || data.length < limit) break;
    }
    this.log.debug(`${resource}: ${out.length}`);
    return out;
  }

  fields() { return this.getAll('fields'); }
  crops() { return this.getAll('crops'); }
  /** Сівозміна: яка культура на якому полі в сезоні. */
  historyItems(year: number) { return this.getAll('history_items', { year }); }
  /** TODO: перевірити назву ресурсу й параметри в документації. */
  ndviStats(fieldId: number) { return this.getAll('field_satellite_images', { field_id: fieldId }); }
}
