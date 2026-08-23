import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Req, UseGuards } from "@nestjs/common";
import { UsersService } from "./users.service";
import { UpdateUserDto } from "./dto/update-user.dto";
import { ApiOperation, ApiParam, ApiResponse } from "@nestjs/swagger";
import { JwtAuthGuard } from "src/auth/guards/jwt-auth.guard";
import type { AuthRequest } from "src/auth/interfaces/auth-request.interface";

@Controller('users')
export class UsersController {

    constructor(
        private readonly usersService: UsersService
    ) {}

    @UseGuards(JwtAuthGuard)
    @ApiOperation({summary: "Получить данные текущего пользователя"})
    @Get('me')
    getMe(@Req() req: AuthRequest) {
        return this.usersService.getMe(req.user)
    }

    @ApiOperation({summary: "Получить данные пользователя по ID"})
    @ApiResponse({status: 200,description: 'Пользователь получен'})
    @ApiResponse({status: 404,description: 'Пользователь не найден'})
    @ApiParam({
        name: 'id',
        description: 'ID пользователя',
        example: 1,
        type: Number
    })
    @Get(':id')
    @UseGuards(JwtAuthGuard)
    findById(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.findById(id)
    }

    @ApiOperation({summary: "Обновить пользователя по ID"})
    @ApiResponse({status: 200,description: 'Пользователь успешно обновлён'})
    @ApiResponse({status: 404,description: 'Пользователь не найден'})
    @ApiParam({
        name: 'id',
        description: 'ID пользователя',
        example: 1,
        type: Number
    })
    @Patch(':id')
    @UseGuards(JwtAuthGuard)
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateUserDto: UpdateUserDto
    ) {
        return this.usersService.update(id, updateUserDto)
    }

    @ApiOperation({summary: "Удалить пользователя по ID"})
    @ApiResponse({status: 200,description: 'Пользователь успешно удалён'})
    @ApiResponse({status: 404,description: 'Пользователь не найден'})
    @ApiParam({
        name: 'id',
        description: 'ID пользователя',
        example: 1,
        type: Number
    })
    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.delete(id)
    }

    @ApiOperation({summary: "Получить всех пользователей"})
    @ApiResponse({status: 200,description: 'Успешно получены все пользователи'})
    @Get() 
    @UseGuards(JwtAuthGuard)
    getAll(){
        return this.usersService.getAll()
    }
}