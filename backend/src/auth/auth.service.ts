import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import bcrypt, { compare } from 'bcrypt'
import { ConfigService } from '@nestjs/config';
import {JwtService} from '@nestjs/jwt'
import { JwtoPayLoad } from './interfaces/jwt.interface.js';
import type {StringValue} from 'ms'
import { loginDto } from './dto/login.dto.js';

@Injectable()

export class AuthService {
    private readonly JWT_SECRET: string
    private readonly JWT_ACCESS_TOKEN: StringValue
    private readonly JWT_REFRESH_TOKEN: StringValue
    


    constructor(private readonly prismaService: PrismaService,
        private readonly configService: ConfigService,
        private readonly jwtSercvice: JwtService
        
    ){ 
        this.JWT_SECRET = configService.getOrThrow<string>('JWT_SECRET')
        this.JWT_ACCESS_TOKEN = configService.getOrThrow<StringValue>('JWT_ACCESS_TOKEN'),
        this.JWT_REFRESH_TOKEN = configService.getOrThrow<StringValue>('JWT_REFRESH_TOKEN')
    }

    async login(dto: loginDto){
        
        const {login, password} = dto

        const user = await this.prismaService.user.findUnique({
            where: {
                login: login
            },
            select: {
                id: true,
                password: true
            }
        })

        if (!user) throw new NotFoundException('Неверный логин или пароль')

        const isValidPassword = await compare(password, user.password)

        if (!isValidPassword){
            throw new NotFoundException('Неверный логин или пароль')
        }

        return this.generateToken(user.id)
    }

    async register(dto: RegisterDto){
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

        return this.generateToken(user.id)
    }

    private generateToken(id:string){
        const payload: JwtoPayLoad = { id };

        const accesToken = this.jwtSercvice.sign(payload, {expiresIn: this.JWT_ACCESS_TOKEN,
        })

        const refreshToken = this.jwtSercvice.sign(payload, { expiresIn: this.JWT_REFRESH_TOKEN,
        })

        return{
            accesToken,
            refreshToken
        }
    }
}
