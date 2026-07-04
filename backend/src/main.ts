import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = app.get(ConfigService);
  const port = config.get<number>('PORT') || 3000;
  const frontendUrl = config.get<string>('FRONTEND_URL') || 'http://127.0.0.1:5500';

  app.enableCors({
    origin: [frontendUrl, 'http://localhost:5500', 'http://127.0.0.1:5500', null],
    credentials: true,
  });

  await app.listen(port);
  console.log(`NetPark API running on http://localhost:${port}/api`);
}

bootstrap();
