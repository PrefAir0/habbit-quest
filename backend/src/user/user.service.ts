import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { UserDto } from './dto/user.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import bcrypt from 'bcrypt'
import { dot } from 'node:test/reporters';

@Injectable()
export class UserService {

    constructor(private readonly prismaService: PrismaService){}

    async findUser(login: string){

        const user = await this.prismaService.user.findUnique({
            where: {
                login: login
            }
        })

        if (!user) throw new NotFoundException

        return user
    }

    async findAll(){
        const users = await this.prismaService.user.findMany({ })

        return users
    }

    async createAcount(dto: UserDto){

        const {login, password, timezone} = dto
        
        const existsLogin = await this.prismaService.user.findUnique({
            where:{
                login,
            },
        })

        if (existsLogin){
            throw new ConflictException('Пользователь с таким логином уже существует')
        }

        const user = await this.prismaService.user.create({
        data:{
            login: login,
            password: await bcrypt.hash(password, 12),
            timezone: timezone
        }})

        return user
    }
}