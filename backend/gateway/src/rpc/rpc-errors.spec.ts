import { TimeoutError } from 'rxjs';
import { HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
import { toHttpException } from './rpc-errors';

const map = (error: unknown) =>
  toHttpException('MARKETPLACE_SERVICE', 'products.get', error, 5000);

describe('toHttpException', () => {
  it('passes through the status and message of an RpcException payload', () => {
    const http = map({ statusCode: 404, message: 'Product not found' });
    expect(http.getStatus()).toBe(404);
    expect(http.getResponse()).toEqual({
      statusCode: 404,
      message: 'Product not found',
    });
  });

  it('keeps validation messages that are arrays', () => {
    const http = map({ statusCode: 400, message: ['name must be a string'] });
    expect(http.getStatus()).toBe(400);
    expect(http.getResponse()).toMatchObject({
      message: ['name must be a string'],
    });
  });

  it('answers 504 when the service does not reply in time', () => {
    const http = map(new TimeoutError());
    expect(http.getStatus()).toBe(HttpStatus.GATEWAY_TIMEOUT);
    expect(http.message).toContain('within 5000ms');
  });

  it('answers 503 when RabbitMQ cannot be reached', () => {
    const error = Object.assign(new Error('connect ECONNREFUSED'), {
      code: 'ECONNREFUSED',
    });
    expect(map(error).getStatus()).toBe(HttpStatus.SERVICE_UNAVAILABLE);
  });

  it("answers 502 for Nest's generic RPC error (status: 'error')", () => {
    const http = map({ status: 'error', message: 'Internal server error' });
    expect(http.getStatus()).toBe(HttpStatus.BAD_GATEWAY);
    expect(http.message).toContain('Internal server error');
  });

  it('answers 502 for an unknown error and ignores non-HTTP status codes', () => {
    expect(map('boom').getStatus()).toBe(HttpStatus.BAD_GATEWAY);
    expect(map({ statusCode: 200 }).getStatus()).toBe(HttpStatus.BAD_GATEWAY);
  });

  it('returns HttpExceptions unchanged', () => {
    const original = new NotFoundException();
    expect(map(original)).toBe(original);
    expect(map(original)).toBeInstanceOf(HttpException);
  });
});
