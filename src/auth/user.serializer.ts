import { Injectable } from "@nestjs/common";
import { PassportSerializer } from "@nestjs/passport";
import { User } from "src/users/user.entity";
import { UserService } from "src/users/user.service";

@Injectable()
export class UserSerializer extends PassportSerializer {
  constructor(private readonly userService: UserService) {
    super();
  }

  serializeUser(user: User, done: Function) {
    console.log('serializing user:', user);


    done(null, user.email);
  }

  deserializeUser(email: string, done: Function) {
    const user = this.userService.findByEmail(email);
    if (!user) {
      return done(
        `Could not deserialize user: user with email ${email} could not be found`,
        null,
      );
    }

    done(null, user);
  }
}