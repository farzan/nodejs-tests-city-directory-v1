import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('user')
export class UserController {
  constructor(
    private readonly userService: UserService,
  ) {}

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  profile() {}

  @Post('profile')
  @UseGuards(JwtAuthGuard)
  postProfile() {}
}
