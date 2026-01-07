import { Body, Controller, Get, InternalServerErrorException, Post, Render, Req, Res, Session, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UserService } from 'src/users/user.service';
import { Session as ExpressSession } from 'express-session';
import { LocalAuthGuard } from './guards/local-auth/local-auth.guard';
import { IsAuthenticatedGuard } from './guards/is-authenticated/is-authenticated.guard';
import { UnauthenticatedGuard } from './guards/unauthenticated/unauthenticated.guard';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly userService: UserService,
  ) {}

  @UseGuards(UnauthenticatedGuard)
  @Get('register')
  @Render('user/register')
  // @todo does it need any guards?
  async register() {}

  @UseGuards(UnauthenticatedGuard, LocalAuthGuard)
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

  @UseGuards(UnauthenticatedGuard)
  @Get('login')
  @Render('auth/login')
  login() {}

  @UseGuards(UnauthenticatedGuard, LocalAuthGuard)
  @Post('login')
  async postLogin(@Req() req, @Session() session: ExpressSession, @Res() res: Response) {
    // console.log('Logged in', req.user);
    return res.redirect('/user/profile');
    // return {user: req.user, session};
  }

  @UseGuards(IsAuthenticatedGuard)
  @Post('logout')
  async postLogout(@Req() req, @Session() session: ExpressSession) {
    const logoutError = await new Promise(
      (resolve) => req.logOut(
        { keepSessionInfo: false },
        error => resolve(error),
      ),
    );

    if (logoutError) {
      console.error(logoutError);

      throw new InternalServerErrorException('Could not log out of user');
    }

    return {
      logout: true,
    }
  }
}
