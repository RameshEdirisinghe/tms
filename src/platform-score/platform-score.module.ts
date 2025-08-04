import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PlatformScore, PlatformScoreSchema } from './schemas/platform-score.schema';
import { PlatformScoreService } from './platform-score.service';
import { PlatformScoreController } from './platform-score.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PlatformScore.name, schema: PlatformScoreSchema },
    ]),
  ],
  providers: [PlatformScoreService],
  controllers: [PlatformScoreController],
  exports: [PlatformScoreService],
})
export class PlatformScoreModule {}
