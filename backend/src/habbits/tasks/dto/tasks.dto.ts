import { questStatus } from "@prisma/client";
import { PrismaService } from "../../../prisma/prisma.service.js";

import { IsEnum, IsString, MaxLength, MinLength, minLength } from 'class-validator'
import { ApiProperty } from "@nestjs/swagger";
export class TaskDto{

    @ApiProperty( {
        enum: questStatus, 
        description: "стутус квеста", 
        default: questStatus.NOTCOMPLATED
    })
    @IsEnum(questStatus, {
        message: 'Недопустимое значение'
    })
    status: questStatus
}