import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import bcrypt from 'bcrypt';
import { CreateRegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
    ) {}

    async login(user: {id: number, username: string}) {
        return {
            access_token: await this.jwtService.signAsync({ sub: user.id, username: user.username}),
            refresh_token: await this.jwtService.signAsync({ sub: user.id, username: user.username}, {
                secret: process.env.JWT_REFRESH_SECRET,
                expiresIn: '30d'
            })
        }
    }

    async register(data: CreateRegisterDto) {
        const userByUsername = await this.usersService.findOneByUsername(data.username)
        const userByEmail = await this.usersService.findOneByEmail(data.email)

        if (userByUsername) {
            throw new ConflictException("Пользователь с таким 'username' зарегистрирован")
        }

        if (userByEmail) {
            throw new ConflictException("Пользователь с таким 'email' зарегистрирован")
        }

        const userUpdated = await this.usersService.saveUser({
            ...data, password: await bcrypt.hash(data.password, 10)
        })

        return {
            access_token: await this.jwtService.signAsync({ sub: userUpdated.id, username: userUpdated.username}),
            refresh_token: await this.jwtService.signAsync({ sub: userUpdated.id, username: userUpdated.username}, {
                secret: process.env.JWT_REFRESH_SECRET,
                expiresIn: '30d',
            })
        }
    }

    async refresh(authorization: string) {
        if (!authorization) {
            throw new UnauthorizedException()
        }
        const [scheme, accessToken] = authorization.split(' ')
        const payload = await this.jwtService.verifyAsync(accessToken, {
            secret: process.env.JWT_REFRESH_SECRET
        })
        const user = await this.usersService.findById(payload.sub)

        return {
            access_token: await this.jwtService.signAsync({ sub: user.id, username: user.username}),
        }
    }
}
