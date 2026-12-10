import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { TemplateDto } from './dto/template.dto.js';
import { Templates } from '@prisma/client';
import { error } from 'console';

@Injectable()
export class TemplateService {
    constructor(private readonly prismaService: PrismaService){}


    async findById(userID:string, id: string){
        const template = await this.prismaService.templates.findUnique({
            where: {
                userID,
                id
            }
        })

        if (!template) {
            throw new NotFoundException
        }

        return template
    }

    async create(dto: TemplateDto){
        const title = dto.title
        const description = dto.description
        const interval = dto.interval
        const userID = dto.userID


        const template = await this.prismaService.templates.create({
            data: {
                title: title, 
                description: description,
                interval: interval,
                userID: userID,
                quest: {create: {}},
                
            },
            include: {
                quest: {}
            }
        })

        return template
    }

    async findAll(id: string){
        const template =  await this.prismaService.templates.findMany({
            where: {
                userID: id
            }
        })

        if (!template){
            throw new NotFoundException("Шаблоны не найдены")
        }
    }


    
}
