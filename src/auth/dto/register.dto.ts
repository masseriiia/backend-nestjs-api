import { IsNumber, IsString, Min, MinLength } from "class-validator";

export class CreateRegisterDto {
    @IsString()
    username: string;
    
    @IsString()
    email: string

    @IsString()
    @MinLength(3)
    password: string

    @IsNumber()
    @Min(0)
    age: number

    @IsString()
    description: string
}