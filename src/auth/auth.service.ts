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
        return this.generateTokens(user)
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

        return this.generateTokens(userUpdated)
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
            access_token: await this.generateAccessToken(user)
        }
    }

    private generateAccessToken(user: {id: number, username: string}) {
        const payload = { sub: user.id, username: user.username }
            
        return this.jwtService.signAsync(payload, {
            secret: process.env.JWT_ACCESS_SECRET,
            expiresIn: '45m'
        })
        
    }

    private async generateTokens(user: {id: number, username: string}) {
        const payload = { sub: user.id, username: user.username }

        const [access_token, refresh_token] = await Promise.all([
            this.generateAccessToken(user),
            this.jwtService.signAsync(payload, {
                secret: process.env.JWT_REFRESH_SECRET,
                expiresIn: '30d'
            })
        ])

        return {
            access_token: access_token,
            refresh_token: refresh_token
        }
    }
}
