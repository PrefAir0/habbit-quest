import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { AllExeptionFilter } from './common/filters/all-exceptions.filter.js';
import cookieParser from 'cookie-parser'
import { setupSwagger } from './utils/swager.util.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());

  app.useGlobalPipes(new ValidationPipe())

  app.useGlobalFilters(new AllExeptionFilter)


  setupSwagger(app)
  
  await app.listen(3000);
}
await bootstrap();
