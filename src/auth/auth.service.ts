import { Injectable } from '@nestjs/common';
import { UserService } from 'src/users/user.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    // private readonly jwtService: JwtService,
  ) {}

  async validateUser(email: string, passowrd: string): Promise<any> {
    const user = await this.userService.findByEmail(email);
    // todo: use bcrypt for password hashing.
    console.log('in auth service; user:', user);

    if (user && user.password === passowrd) {
      const { password: redactedPassword, ...result} = user;
      return result;
    }

    return null;
  }

  // async login(user: any) {
  //   const payload = {
  //     email: user.email,
  //     username: user.name,
  //     sub: user.id,
  //   };

  //   return {
  //     access_token: this.jwtService.sign(payload),
  //   }
  // }
}
