import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { KanbanItem, KanbanItemSchema } from './schemas/kanban-item.schema';
import { KanbanItemService } from './kanban-item.service';
import { KanbanItemController } from './kanban-item.controller';
import { PlatformScoreModule } from '../platform-score/platform-score.module';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: KanbanItem.name, schema: KanbanItemSchema },
    ]),
    PlatformScoreModule,
    UsersModule,
  ],
  controllers: [KanbanItemController],
  providers: [KanbanItemService],
})
export class KanbanItemModule {}
