import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Req, Res } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { loginDto } from './dto/login.dto.js';
import type { Response, Request } from 'express';
import { PassThrough } from 'stream';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}


  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Res({passthrough: true}) res: Response, @Body() dto: loginDto){
    return this.authService.login(res, dto)
  }

  @Post('reg')
  @HttpCode(HttpStatus.CREATED)
  register(@Res({passthrough: true}) res: Response,@Body() dto: RegisterDto){
    return this.authService.register(res, dto)
  }
  
  
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  refreshToken(@Res({passthrough: true}) res: Response, @Req() req: Request){
    return this.authService.refresh(req, res )
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  logout(@Res({passthrough: true}) res: Response){
    return this.authService.logout(res)
  }


}



