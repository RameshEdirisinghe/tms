import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PlatformScoreService } from './platform-score.service';
import { PlatformScore, PlatformScoreSchema } from './schemas/platform-score.schema';
import { PlatformScoreController } from './platform-score.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PlatformScore.name, schema: PlatformScoreSchema },
    ]),
  ],
  controllers: [PlatformScoreController],
  providers: [PlatformScoreService],
  exports: [PlatformScoreService],
})
export class PlatformScoreModule {}
