import { Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./entities/user.entity";
import { UpdateUserDto } from "./dto/update-user.dto";
import { CreateRegisterDto } from "src/auth/dto/register.dto";

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) {}

    findOneByUsername(username: string) {
        return this.userRepository.findOneBy({username})
    }

    findByUsernameWithPassword(username: string) {
        return this.userRepository
            .createQueryBuilder("user")
            .where("user.username = :username", { username })
            .addSelect("user.password")
            .getOne()
    }

    findOneByEmail(email: string) {
        return this.userRepository.findOneBy({email})
    }

    saveUser(user: CreateRegisterDto) {
        return this.userRepository.save(user)
    }

    async getMe(user: {id: number, username: string}) {
        if (!user) {
            throw new UnauthorizedException();
        }

        return this.userRepository.findOne({
            where: {id: user.id}
        })
    }

    async findById(id: number) {
        const user = await this.userRepository.findOne({where: {id}})

        if (!user) {
            throw new NotFoundException('Пользователь не найден')
        }

        return user
    }

    async update(id: number, updateUserDto: UpdateUserDto) {
        const user = await this.userRepository.findOne({where: {id}})

        if (!user) {
            throw new NotFoundException()
        }

        return this.userRepository.save({
            ...user,
            ...updateUserDto
        })
    }

    async delete(id: number) {
        const deleted = await this.userRepository.delete(id)

        if (deleted.affected === 0) {
            throw new NotFoundException('Пользователь не найден')
        }

        return {
            'message': 'Пользователь успешно удалён'
        }
    }

    getAll() {
        return this.userRepository.find()
    }
}