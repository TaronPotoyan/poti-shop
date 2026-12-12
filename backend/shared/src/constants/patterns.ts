/**
 * RabbitMQ message patterns: the contract between the gateway and the services.
 *
 * The gateway sends `client.send(PATTERNS.X, payload)` to a service's queue and the
 * service answers from a `@MessagePattern(PATTERNS.X)` handler. Name patterns
 * `<area>.<action>`, e.g. `products.list`, and add them here so both sides share them.
 *
 * To fail a request with an HTTP status, a handler throws
 * `new RpcException({ statusCode: 404, message: 'Product not found' })`:
 * the gateway answers the browser with that status and message.
 */
export const PATTERNS = {
  /** Liveness over RabbitMQ; every service answers it (see RmqPingModule). */
  PING: 'system.ping',
} as const;

export type MessagePatternName = (typeof PATTERNS)[keyof typeof PATTERNS];

export interface PingReply {
  service: string;
  status: 'ok';
  uptime: number;
  timestamp: string;
}

/** Shape of the error a service sends back with RpcException. */
export interface RpcErrorPayload {
  statusCode: number;
  message: string | string[];
}
