import { NestFactory } from '@nestjs/core';
import { VersioningType } from '@nestjs/common';
import { AppModule } from './app.module';
import { AppDataSource } from './config/data-source';

async function bootstrap() {
  await AppDataSource.initialize();

  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.enableVersioning({
    type: VersioningType.URI,
  });

  await app.listen(process.env.APP_PORT || 3000);
}
bootstrap();
