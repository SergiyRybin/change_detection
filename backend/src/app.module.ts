import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { join } from 'path';
import { AnalysisController } from './analysis/analysis.controller';
import { CropwiseService } from './cropwise/cropwise.service';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true, envFilePath: join(__dirname, '..', '..', '.env') })],
  controllers: [AnalysisController],
  providers: [CropwiseService],
})
export class AppModule {}
