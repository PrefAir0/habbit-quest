import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { TemplateService } from './template.service.js';
import { TemplateDto } from './dto/template.dto.js';
import { ApiOperation } from '@nestjs/swagger';

@Controller('template')
export class TemplateController {
  constructor(private readonly templateService: TemplateService) {}


  @ApiOperation({summary: "Отображает все шаблоны пользователя"})
  @HttpCode(HttpStatus.OK)
  @Get('/all/:id')
  findAll(@Param('id') id:string){
    return this.templateService.findAll(id)
  }
  @ApiOperation({summary: "Отображает выбранный шаблон"})
  @HttpCode(HttpStatus.OK)
  @Get(':userId/:id')
  findById(@Param('userId') userID: string, @Param('id') id: string){
    return this.templateService.findById(userID, id)
  }

  @ApiOperation({summary: "Создает новый шаблон шаблон"})
  @HttpCode(HttpStatus.CREATED)
  @Post('/create')
  CreateTemplate(@Body() dto: TemplateDto){
    return this.templateService.create(dto)
  }


}
