import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}


  @Get('login/:login')
  @HttpCode(HttpStatus.FOUND)
  searchUser(@Param('login') login: string ){
    return this.authService.findUser(login)
  }

  @Post('reg')
  @HttpCode(HttpStatus.CREATED)
  createNew(@Body() dto: RegisterDto){
    return this.authService.createAcount(dto)
  }
}
