import { TimeoutError } from 'rxjs';
import { HttpException, HttpStatus } from '@nestjs/common';

const CONNECTION_ERRORS = new Set([
  'ECONNREFUSED',
  'ECONNRESET',
  'ENOTFOUND',
  'EHOSTUNREACH',
  'ETIMEDOUT',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isHttpStatus(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 400 &&
    value <= 599
  );
}

/**
 * Turns what a RabbitMQ request/reply failed with into the HTTP error the
 * browser gets.
 *
 * - The service threw `RpcException({ statusCode, message })`: Nest delivers that
 *   object as-is, so its status and message are passed through.
 * - The service threw anything else: Nest delivers
 *   `{ status: 'error', message: 'Internal server error' }` -> 502.
 * - No reply in time (no consumer, handler missing or slow) -> 504.
 * - RabbitMQ unreachable -> 503.
 */
export function toHttpException(
  service: string,
  pattern: string,
  error: unknown,
  timeoutMs: number,
): HttpException {
  if (error instanceof HttpException) {
    return error;
  }
  if (error instanceof TimeoutError) {
    return new HttpException(
      `${service} did not answer "${pattern}" within ${timeoutMs}ms`,
      HttpStatus.GATEWAY_TIMEOUT,
    );
  }
  if (isRecord(error)) {
    const code = error.code;
    if (typeof code === 'string' && CONNECTION_ERRORS.has(code)) {
      return new HttpException(
        'Message broker unavailable',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
    const status = error.statusCode ?? error.status;
    if (isHttpStatus(status)) {
      const message = error.message ?? HttpStatus[status];
      return new HttpException({ statusCode: status, message }, status);
    }
  }
  const message =
    isRecord(error) && typeof error.message === 'string'
      ? error.message
      : 'Upstream service error';
  return new HttpException(
    `${service} failed on "${pattern}": ${message}`,
    HttpStatus.BAD_GATEWAY,
  );
}
