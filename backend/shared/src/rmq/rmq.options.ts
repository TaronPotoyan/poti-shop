import { Transport, type RmqOptions } from '@nestjs/microservices';

export const RMQ_QUEUE_OPTIONS = { durable: true } as const;

export function rmqServerOptions(
  url: string,
  queue: string,
  prefetchCount = 10,
): RmqOptions {
  return {
    transport: Transport.RMQ,
    options: {
      urls: [url],
      queue,
      queueOptions: RMQ_QUEUE_OPTIONS,
      noAck: false,
      prefetchCount,
    },
  };
}
