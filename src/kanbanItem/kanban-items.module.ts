import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { KanbanItemService } from './kanban-item.service';
import { KanbanItemController } from './kanban-item.controller';
import { KanbanItem, KanbanItemSchema } from './schemas/kanban-item.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: KanbanItem.name, schema: KanbanItemSchema }]),
  ],
  controllers: [KanbanItemController],
  providers: [KanbanItemService],
})
export class KanbanItemModule {}
