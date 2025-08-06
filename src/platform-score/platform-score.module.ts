import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PlatformScoreService } from './platform-score.service';
import { PlatformScore, PlatformScoreSchema } from './schemas/platform-score.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PlatformScore.name, schema: PlatformScoreSchema },
    ]),
  ],
  providers: [PlatformScoreService],
  exports: [PlatformScoreService],
})
export class PlatformScoreModule {}
