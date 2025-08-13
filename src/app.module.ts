import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { DatabaseModule } from './database/database.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { BootstrapService } from './bootstrap.service';
import { TeamModule } from './teams/teams.module';
import { ProjectModule } from './projects/projects.module';
import { KanbanItemModule } from './kanbanItem/kanban-items.module';
import { PlatformScoreModule } from './platform-score/platform-score.module';
import { ActivityLogModule } from './activity-log/activity-log.module';
import { ChatModule } from './chat/chat.module';
import { AnnouncementModule } from './announcement/announcement.module';
import { LeaveModule } from './leave/leave.module';
import {MessageModule} from './message/message.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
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
    MessageModule,
  ],
  providers: [BootstrapService],
})
export class AppModule {}
