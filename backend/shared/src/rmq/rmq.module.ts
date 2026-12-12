import { ConfigService } from '@nestjs/config';
import { RMQ_QUEUE_OPTIONS } from './rmq.options';
import { DynamicModule, Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { QUEUES, type ServiceName } from '../constants/services';

@Module({})
export class RmqModule {
  static register(...services: ServiceName[]): DynamicModule {
    return {
      module: RmqModule,
      imports: [
        ClientsModule.registerAsync(
          services.map((name) => ({
            name,
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
              transport: Transport.RMQ,
              options: {
                urls: [config.getOrThrow<string>('RABBITMQ_URL')],
                queue: QUEUES[name],
                queueOptions: RMQ_QUEUE_OPTIONS,
                persistent: true,
              },
            }),
          })),
        ),
      ],
      exports: [ClientsModule],
    };
  }
}
