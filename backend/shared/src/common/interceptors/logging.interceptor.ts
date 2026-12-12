import { Observable, tap } from 'rxjs';
import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType() !== 'http') {
      return next.handle();
    }
    const { method, url } = context
      .switchToHttp()
      .getRequest<{ method: string; url: string }>();
    const started = Date.now();
    return next.handle().pipe(
      tap({
        complete: () =>
          this.logger.log(`${method} ${url} ${Date.now() - started}ms`),
        error: () =>
          this.logger.warn(
            `${method} ${url} failed after ${Date.now() - started}ms`,
          ),
      }),
    );
  }
}
