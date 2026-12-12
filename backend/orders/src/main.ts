import { AppModule } from './app.module';
import {
  QUEUES,
  SERVICES,
  bootstrapService,
} from '@taronpotoyan/shoes-market-shared';

void bootstrapService(AppModule, {
  serviceName: 'orders-service',
  queue: QUEUES[SERVICES.ORDERS],
  defaultPort: 3003,
  prefix: 'api/orders',
});
