import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { BootstrapService } from './bootstrap.service';
import { TeamModule } from './teams/teams.module';
import { ProjectModule } from './projects/projects.module';
import { KanbanItemModule } from './kanbanItem/kanban-items.module';
import { PlatformScoreModule } from './platform-score/platform-score.module';
import { ActivityLogModule } from './activity-log/activity-log.module';
import { ChatModule } from './chat/chat.module';
import { ScheduleModule } from '@nestjs/schedule';
import { AnnouncementModule } from './announcement/announcement.module';
import { LeaveModule } from './leave/leave.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI') as string,
      }),
    }),
    ScheduleModule.forRoot(),
    UsersModule,
    AuthModule,
    TeamModule,
    ProjectModule,
    KanbanItemModule,
    PlatformScoreModule,
    ActivityLogModule,
    ChatModule,
    AnnouncementModule,
    LeaveModule,
  ],
  providers: [BootstrapService],
})
export class AppModule {}
