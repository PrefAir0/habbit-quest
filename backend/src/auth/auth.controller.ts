import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { loginDto } from './dto/login.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}


  @Post('login')
  @HttpCode(HttpStatus.OK)
  searchUser(@Body() dto: loginDto){
    return this.authService.login(dto)
  }

  @Post('reg')
  @HttpCode(HttpStatus.CREATED)
  createNew(@Body() dto: RegisterDto){
    return this.authService.register(dto)
  }
}
