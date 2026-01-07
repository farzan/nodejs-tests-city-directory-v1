import { Controller, Get, Post, Req, Session, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { IsAuthenticatedGuard } from 'src/auth/guards/is-authenticated/is-authenticated.guard';
import { Session as ExpressSession } from 'express-session';

@Controller('user')
export class UserController {
  constructor(
    private readonly userService: UserService,
  ) {}

  @UseGuards(IsAuthenticatedGuard)
  @Get('profile')
  profile(@Req() req, @Session() session: ExpressSession) {
    return {user: req.user, session};
  }

  @UseGuards(IsAuthenticatedGuard)
  @Post('profile')
  postProfile() {}
}
