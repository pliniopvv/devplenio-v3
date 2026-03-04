import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import "./utils/Environment";
import { Logger } from '@nestjs/common';
const PORT = process.env.PORT;

const log = new Logger();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  log.verbose(`Escutando na porta [${PORT}]`);
  await app.listen(PORT);
}
bootstrap();
