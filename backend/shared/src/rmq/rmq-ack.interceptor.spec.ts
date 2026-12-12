import { lastValueFrom, of, throwError } from 'rxjs';
import { RmqAckInterceptor } from './rmq-ack.interceptor';
import type { CallHandler, ExecutionContext } from '@nestjs/common';

function rpcContext(channel: { ack: unknown; nack: unknown }, message: object) {
  return {
    getType: () => 'rpc',
    switchToRpc: () => ({
      getContext: () => ({
        getChannelRef: () => channel,
        getMessage: () => message,
        getPattern: () => 'test.pattern',
      }),
    }),
  } as unknown as ExecutionContext;
}

describe('RmqAckInterceptor', () => {
  const interceptor = new RmqAckInterceptor();

  it('acks the message when the handler succeeds', async () => {
    const channel = { ack: vi.fn(), nack: vi.fn() };
    const message = { id: 1 };
    const next: CallHandler = { handle: () => of('ok') };
    await expect(
      lastValueFrom(interceptor.intercept(rpcContext(channel, message), next)),
    ).resolves.toBe('ok');
    expect(channel.ack).toHaveBeenCalledWith(message);
    expect(channel.nack).not.toHaveBeenCalled();
  });

  it('nacks without requeue when the handler fails', async () => {
    const channel = { ack: vi.fn(), nack: vi.fn() };
    const message = { id: 2 };
    const next: CallHandler = {
      handle: () => throwError(() => new Error('boom')),
    };
    await expect(
      lastValueFrom(interceptor.intercept(rpcContext(channel, message), next)),
    ).rejects.toThrow('boom');
    expect(channel.nack).toHaveBeenCalledWith(message, false, false);
    expect(channel.ack).not.toHaveBeenCalled();
  });
});
