import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { UserService } from './user.service.js';

import { UserDto } from './dto/user.dto.js';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}


  @Get('login/:login')
  @HttpCode(HttpStatus.FOUND)
  searchUser(@Param('login') login: string ){
    return this.userService.findUser(login)
  }

  @Post('reg')
  @HttpCode(HttpStatus.CREATED)
  createNew(@Body() dto: UserDto){
    return this.userService.createAcount(dto)
  }
}

