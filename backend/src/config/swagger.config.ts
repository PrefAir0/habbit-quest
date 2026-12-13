import { DocumentBuilder } from "@nestjs/swagger";

export function getSwaggerConfig(){
    return  new DocumentBuilder()
        .setTitle('Habbit-Quest API')
        .setDescription('API documentation for habbit-quest')
        .setVersion('1.0.0')
        .setContact('PrefAir0', 'https://github.com/PrefAir0', 'vanas0576@gmail.com')
        .addBearerAuth()
        .build();
}