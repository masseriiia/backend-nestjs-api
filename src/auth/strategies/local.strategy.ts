import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-local";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { UsersService } from "src/users/users.service";
import bcrypt from 'bcrypt';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
    constructor(
        private readonly usersService: UsersService
    ) {
        super()
    }

    async validate(username: string, pass: string) {
        const user = await this.usersService.findByUsernameWithPassword(username)

        if (!user) {
            throw new UnauthorizedException()
        }

        if (!await bcrypt.compare(pass, user.password)) {
            throw new UnauthorizedException()
        }

        const {password, ...data} = user

        return data
    }
}