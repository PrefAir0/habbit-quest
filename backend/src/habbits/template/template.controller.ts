import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { TemplateService } from './template.service.js';
import { TemplateDto } from './dto/template.dto.js';

@Controller('template')
export class TemplateController {
  constructor(private readonly templateService: TemplateService) {}



  @Get('/all/:id')
  findAll(@Param('id') id:string){
    return this.templateService.findAll(id)
  }

  @Get(':userId/:id')
  findById(@Param('userId') userID: string, @Param('id') id: string){
    return this.templateService.findById(userID, id)
  }

  @Post('/create')
  CreateTemplate(@Body() dto: TemplateDto){
    return this.templateService.create(dto)
  }


}
