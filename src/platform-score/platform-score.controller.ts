import { Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { PlatformScoreService } from './platform-score.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('platform-score')
export class PlatformScoreController {
  constructor(private readonly service: PlatformScoreService) {}

  // @UseGuards(JwtAuthGuard)
  // @Get('user/:userId')
  // getAllByUser(@Param('userId') userId: string) {
  //   return this.service.getByUser(userId);
  // }
  //
  // @UseGuards(JwtAuthGuard)
  // @Get('today/:userId')
  // getTodayScore(@Param('userId') userId: string) {
  //   return this.service.getTodayScore(userId);
  // }
}
