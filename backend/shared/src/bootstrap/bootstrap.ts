import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { rmqServerOptions } from '../rmq/rmq.options';
import type { MicroserviceOptions } from '@nestjs/microservices';
import { AllExceptionsFilter } from '../common/filters/all-exceptions.filter';
import { LoggingInterceptor } from '../common/interceptors/logging.interceptor';
import {
  Logger,
  ValidationPipe,
  type INestApplication,
  type Type,
} from '@nestjs/common';

export interface BootstrapOptions {
  serviceName: string;
  queue: string;
  defaultPort?: number;
  prefix?: string;
}

export async function bootstrapService(
  module: Type<unknown>,
  options: BootstrapOptions,
): Promise<INestApplication> {
  const app = await NestFactory.create(module);
  const config = app.get(ConfigService);

  app.setGlobalPrefix(options.prefix ?? 'api', { exclude: ['health'] });
  app.enableCors();
  app.enableShutdownHooks();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalInterceptors(new LoggingInterceptor());

  app.connectMicroservice<MicroserviceOptions>(
    rmqServerOptions(
      config.getOrThrow<string>('RABBITMQ_URL'),
      options.queue,
      Number(config.get('RMQ_PREFETCH', 10)),
    ),
  );
  await app.startAllMicroservices();

  const port = Number(config.get('PORT', options.defaultPort ?? 3000));
  await app.listen(port, '0.0.0.0');
  Logger.log(
    `${options.serviceName} listening on :${port}, consuming "${options.queue}"`,
    'Bootstrap',
  );
  return app;
}
