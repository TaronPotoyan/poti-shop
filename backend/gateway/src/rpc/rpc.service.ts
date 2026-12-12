import { ModuleRef } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom, timeout } from 'rxjs';
import { ClientProxy, RmqRecordBuilder } from '@nestjs/microservices';
import {
  Logger,
  HttpStatus,
  Injectable,
  OnApplicationShutdown,
} from '@nestjs/common';
import {
  SERVICES,
  type MessagePatternName,
  type ServiceName,
} from '@taronpotoyan/shoes-market-shared';
import { toHttpException } from './rpc-errors';

export interface SendOptions {
  timeoutMs?: number;
}

@Injectable()
export class RpcService implements OnApplicationShutdown {
  private readonly logger = new Logger(RpcService.name);
  private readonly defaultTimeoutMs: number;

  constructor(
    private readonly moduleRef: ModuleRef,
    config: ConfigService,
  ) {
    this.defaultTimeoutMs = Number(config.get('RPC_TIMEOUT_MS', 10_000));
  }

  async send<TReply, TPayload = unknown>(
    service: ServiceName,
    pattern: MessagePatternName,
    payload: TPayload = {} as TPayload,
    options: SendOptions = {},
  ): Promise<TReply> {
    const timeoutMs = options.timeoutMs ?? this.defaultTimeoutMs;
    try {
      const record = new RmqRecordBuilder(payload)
        .setOptions({ expiration: String(timeoutMs) })
        .build();
      return await firstValueFrom(
        this.client(service)
          .send<TReply>(pattern, record)
          .pipe(timeout(timeoutMs)),
      );
    } catch (error) {
      const http = toHttpException(service, pattern, error, timeoutMs);
      if (http.getStatus() >= HttpStatus.INTERNAL_SERVER_ERROR) {
        this.logger.warn(`${service} "${pattern}": ${http.message}`);
      }
      throw http;
    }
  }

  emit<TPayload>(service: ServiceName, pattern: string, payload: TPayload) {
    return firstValueFrom(this.client(service).emit(pattern, payload));
  }

  async onApplicationShutdown() {
    await Promise.allSettled(
      Object.values(SERVICES).map((name) => this.client(name).close()),
    );
  }

  private client(service: ServiceName): ClientProxy {
    return this.moduleRef.get<ClientProxy>(service, { strict: false });
  }
}
