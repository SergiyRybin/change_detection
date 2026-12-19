import { Controller, Get, HttpException, HttpStatus, NotImplementedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CropwiseService } from '../cropwise/cropwise.service';
import { mockRows } from '../mock/mock-data';
import { analyse } from './analysis';
import { AnalysisResult, FieldRow } from '../types';

@Controller()
export class AnalysisController {
  constructor(private readonly config: ConfigService, private readonly cropwise: CropwiseService) {}

  private get useMock() {
    return this.config.get('USE_MOCK', 'true') === 'true' || !this.config.get('CROPWISE_TOKEN');
  }

  @Get('health')
  health() {
    return { ok: true, mock: this.useMock };
  }

  @Get('analysis')
  async analysis(): Promise<AnalysisResult> {
    try {
      const rows = await this.loadRows();
      return analyse(rows, Number(this.config.get('THRESHOLD_PCT', '15')));
    } catch (e) {
      if (e instanceof HttpException) throw e;
      throw new HttpException((e as Error).message, HttpStatus.BAD_GATEWAY);
    }
  }

  /** Дані у форматі FieldRow: демо або з Cropwise. */
  private async loadRows(): Promise<FieldRow[]> {
    if (this.useMock) return mockRows();
    // TODO: з'єднати fields + historyItems(рік) + ndviStats у FieldRow[]
    // (назви полів відповідей перевірити на реальній відповіді API).
    const fields = await this.cropwise.fields();
    throw new NotImplementedException(`Отримано ${fields.length} полів. Допишіть loadRows() у analysis.controller.ts.`);
  }
}
