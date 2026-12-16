import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Put } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { retry } from 'rxjs';
import { TaskDto } from './dto/tasks.dto.js';
import { ApiOperation, ApiProperty } from '@nestjs/swagger';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @ApiOperation({
    summary: "Оновление статуса квеста" })
  @HttpCode(HttpStatus.OK)
  @Patch("reset_status/:id")
  statusReset(@Param('id') id: string, @Body() dto: TaskDto){
    return this.tasksService.statusReset(id, dto)
  }

  // TODO ПЕРЕДЕЛАТЬ ПОД РАБОТУ С JWT
  // @Get('/:userId')
  // findAllTask(@Param('authToken') userId: string){
  //   return this.tasksService.findAll(userId)
  // }
}
