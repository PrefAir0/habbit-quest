import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Req, Res } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import type { Response, Request } from 'express';
import { PassThrough } from 'stream';
import { ApiOperation } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}


  @ApiOperation({
    summary: "Вход в аккаунт",
    description: 'Авторизует пользователя'
  })
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Res({passthrough: true}) res: Response, @Body() dto: LoginDto){
    return this.authService.login(res, dto)
  }

  @ApiOperation({
    summary: "Регистрация аккаунта",
    description: 'Создание нового аккаунта пользователя'
  })
  @Post('reg')
  @HttpCode(HttpStatus.CREATED)
  register(@Res({passthrough: true}) res: Response,@Body() dto: RegisterDto){
    return this.authService.register(res, dto)
  }
  
  @ApiOperation({
    summary: "Обновление токена",
    description: 'Обновление токена авторизации пользователя'
  })
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  refreshToken(@Res({passthrough: true}) res: Response, @Req() req: Request){
    return this.authService.refresh(req, res )
  }

  @ApiOperation({
    summary: "Выход из системы",
    description: ''
  })
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  logout(@Res({passthrough: true}) res: Response){
    return this.authService.logout(res)
  }


}



