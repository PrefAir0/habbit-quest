import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import bcrypt, { compare } from 'bcrypt'
import { ConfigService } from '@nestjs/config';
import {JwtService} from '@nestjs/jwt'
import { JwtoPayLoad } from './interfaces/jwt.interface.js';
import type {StringValue} from 'ms'
import { LoginDto } from './dto/login.dto.js';
import type { Response, Request } from 'express';
import { isDev } from '../utils/is-dev.util.js';
@Injectable()

export class AuthService {
    private readonly JWT_ACCESS_TOKEN: StringValue
    private readonly JWT_REFRESH_TOKEN: StringValue
    private readonly COOKIE_DOMAIN: string


    constructor(private readonly prismaService: PrismaService,
        private readonly configService: ConfigService,
        private readonly jwtSercvice: JwtService,
    ){ 
        this.JWT_ACCESS_TOKEN = configService.getOrThrow<StringValue>('JWT_ACCESS_TOKEN'),
        this.JWT_REFRESH_TOKEN = configService.getOrThrow<StringValue>('JWT_REFRESH_TOKEN'),
        this.COOKIE_DOMAIN = configService.getOrThrow<string>('COOKIE_DOMAIN')
    }

    async login(res: Response, dto: LoginDto){
        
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

        return this.auth(res, user.id)
    }


    async register(res: Response, dto: RegisterDto){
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

        return this.auth(res, user.id)
    }

    async refresh(req: Request, res: Response){
        const refreshToken = req.cookies['refreshToken'];

        if (!refreshToken){
            throw new UnauthorizedException('Недействительный refresh-токен')
        }

        const payload: JwtoPayLoad = await this.jwtSercvice.verifyAsync(refreshToken);

        if(payload){
            const user = await this.prismaService.user.findUnique({
                where:{
                    id: payload.id
                },
                select:{
                    id: true
                }
            })

            if (!user) throw new NotFoundException('Пользователь не найден')

            return this.auth(res, user.id)
        }
    }

    

    async logout(res: Response){
        this.setCookie(res, 'refreshToken', new Date(0));
    }

    private auth(res: Response, id: string){
        const {accesToken, refreshToken} =  this.generateToken(id);

        this.setCookie(res, refreshToken, new Date(Date.now() + 1000 * 60*60*24*7));

        return{accesToken}
    }

    async validate(id : string){
        const user = await this.prismaService.user.findUnique({
            where:{
                id,
            },
        })

        if (!user){
            throw new NotFoundException('Пользователь не найден')
        }

        return(user)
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


    private setCookie(res: Response, value: string, expires: Date){
        res.cookie('refreshToken', value, {
            httpOnly: true,
            domain: this.COOKIE_DOMAIN,
            expires, 
            secure: !isDev(this.configService),
            sameSite: !isDev(this.configService) ? 'none' : 'lax'
        })
    }
}
