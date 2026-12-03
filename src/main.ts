
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  const apiPrefix = configService.getOrThrow<string>('API_PREFIX');
  const corsOrigin = configService.getOrThrow<string>('CORS_ORIGIN');
  const port = configService.getOrThrow<number>('PORT');

  app.setGlobalPrefix(apiPrefix);
  app.enableCors({ origin: corsOrigin });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(port);
  console.log(`🍽️  API escuchando en http://localhost:${port}`);
}

await bootstrap();
