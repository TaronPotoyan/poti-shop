import { RmqContext } from '@nestjs/microservices';
import { Observable, catchError, tap, throwError } from 'rxjs';
import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';

@Injectable()
export class RmqAckInterceptor implements NestInterceptor {
  private readonly logger = new Logger(RmqAckInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType() !== 'rpc') {
      return next.handle();
    }
    const rmq = context.switchToRpc().getContext<RmqContext>();
    const channel = rmq.getChannelRef();
    const message = rmq.getMessage();
    let settled = false;

    return next.handle().pipe(
      tap({
        complete: () => {
          if (!settled) {
            settled = true;
            channel.ack(message);
          }
        },
      }),
      catchError((error: unknown) => {
        if (!settled) {
          settled = true;
          channel.nack(message, false, false);
        }
        this.logger.error(
          `Handler for "${rmq.getPattern()}" failed: ${
            error instanceof Error ? error.message : JSON.stringify(error)
          }`,
        );
        return throwError(() => error);
      }),
    );
  }
}
