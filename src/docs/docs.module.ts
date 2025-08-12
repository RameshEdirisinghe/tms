import { Docs, DocsSchema } from './schemas/docs.schema';
import { DocsService } from './docs.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';
import { DocsController } from './docs.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: Docs.name, schema: DocsSchema }])],
  providers: [DocsService],
  controllers: [DocsController],
  exports: [DocsService]
})
export class DocsModule {}