import {
  Controller,
  DynamicModule,
  Inject,
  Module,
  UseInterceptors,
} from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { PATTERNS, type PingReply } from '../constants/patterns';
import { RmqAckInterceptor } from './rmq-ack.interceptor';

const SERVICE_NAME = Symbol('RMQ_PING_SERVICE_NAME');

@Controller()
class RmqPingController {
  constructor(@Inject(SERVICE_NAME) private readonly service: string) {}

  @MessagePattern(PATTERNS.PING)
  @UseInterceptors(RmqAckInterceptor)
  ping(): PingReply {
    return {
      service: this.service,
      status: 'ok',
      uptime: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    };
  }
}

@Module({})
export class RmqPingModule {
  static forService(service: string): DynamicModule {
    return {
      module: RmqPingModule,
      controllers: [RmqPingController],
      providers: [{ provide: SERVICE_NAME, useValue: service }],
    };
  }
}
