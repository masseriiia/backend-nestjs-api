import { ApiProperty } from "@nestjs/swagger"
import { IsNumber, IsString } from "class-validator"

export class UpdateUserDto {
    @ApiProperty({
        example: 1
    })
    @IsNumber()
    id: number

    @ApiProperty({
        example: 'Vasya',
        description: 'Уникальное имя пользователя'
    })
    @IsString()
    username: string

    @ApiProperty({
        example: 'vasya@mail.ru',
        description: 'Почта пользователя'
    })
    @IsString()
    email: string

    @IsString()
    password: string

    @ApiProperty({
        example: 22,
        description: 'Возраст пользователя'
    })
    @IsNumber()
    age: number

    @ApiProperty({
        example: 'Text text text text',
        description: 'Описание'
    })
    @IsString()
    description: string
}