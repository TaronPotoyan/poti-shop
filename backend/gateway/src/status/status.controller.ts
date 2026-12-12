import { Controller, Get } from '@nestjs/common';
import {
  PATTERNS,
  SERVICES,
  type PingReply,
  type ServiceName,
} from '@taronpotoyan/shoes-market-shared';
import { RpcService } from '../rpc/rpc.service';

type ServiceStatus =
  | ({ status: 'up'; latencyMs: number } & Omit<PingReply, 'status'>)
  | { status: 'down'; error: string };

@Controller('status')
export class StatusController {
  constructor(private readonly rpc: RpcService) {}

  @Get()
  async status() {
    const names = Object.values(SERVICES);
    const results = await Promise.all(names.map((name) => this.ping(name)));
    const services = Object.fromEntries(
      names.map((name, i) => [name, results[i]]),
    ) as Record<ServiceName, ServiceStatus>;
    const up = results.filter((r) => r.status === 'up').length;
    return {
      status: up === names.length ? 'ok' : 'degraded',
      up,
      total: names.length,
      services,
    };
  }

  private async ping(service: ServiceName): Promise<ServiceStatus> {
    const started = Date.now();
    try {
      const reply = await this.rpc.send<PingReply>(
        service,
        PATTERNS.PING,
        {},
        { timeoutMs: 3000 },
      );
      return { ...reply, status: 'up', latencyMs: Date.now() - started };
    } catch (error) {
      return { status: 'down', error: (error as Error).message };
    }
  }
}
