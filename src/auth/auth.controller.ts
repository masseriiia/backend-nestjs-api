import { Body, Controller, Headers, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateRegisterDto } from './dto/register.dto';
import { LocalAuthGuard } from './guards/local-auth.guard';
import type { AuthRequest } from './interfaces/auth-request.interface';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService
    ) {}

    @UseGuards(LocalAuthGuard)
    @Post('login')
    login(@Req() request: AuthRequest) {
        return this.authService.login(request.user)
    }

    @Post('register')
    register(@Body() registerDto: CreateRegisterDto) {
        return this.authService.register(registerDto)
    }

    @Post('/refresh')
    refresh(@Headers('authorization') payload: string) {
        return this.authService.refresh(payload)
    }
}
