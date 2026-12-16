import { ApiProperty } from '@nestjs/swagger'
import { IsInt, IsNotEmpty, IsString, Max, MaxLength, Min, MinLength } from 'class-validator'

export class TemplateDto{

    @ApiProperty({example: 'template title', description: "Название шаблона"})
    @IsString()
    @IsNotEmpty()
    @MaxLength(50, {message: 'Название слишком длинное'})
    title: string
    
    @ApiProperty({example: "Описание для квеста"})
    @MaxLength(1000, {message: 'Описание слишком длинное'})
    description: string

    @ApiProperty({example: 2, description: 'Интервал применения квестов в днях'})
    @IsInt()
    @IsNotEmpty()
    @Max(30, {message: 'Интервал может быть до 30 дней'})
    @Min(1, {message: 'Интервал не может быть отрицательным'})
    interval: number

    @ApiProperty({example: 'UserID'})
    @IsString()
    @IsNotEmpty()
    userID: string 
}