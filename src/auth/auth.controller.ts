import { Body, Controller, Get, Post, Render, Request, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UserService } from 'src/users/user.service';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './local-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly userService: UserService,
    private readonly authService: AuthService,
  ) {}

  @Get('register')
  @Render('user/register')
  async register() {}

  @Post('register')
  async postRegister(
    @Body() dto: CreateUserDto,
    @Res() res: Response,
  ) {
    try {
      await this.userService.create(dto);
      res.redirect('/user/login');
    } catch(e) {
      throw e; // @todo
    }
  }

  @Get('login')
  @Render('auth/login')
  login() {}

  @UseGuards(LocalAuthGuard)
  @Post('login')
  async postLogin(@Request() req) {
    console.log('Logged in', req.user);

    return this.authService.login(req.user);
  }
}
