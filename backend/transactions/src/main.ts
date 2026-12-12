import { AppModule } from './app.module';
import {
  QUEUES,
  SERVICES,
  bootstrapService,
} from '@taronpotoyan/shoes-market-shared';

void bootstrapService(AppModule, {
  serviceName: 'transactions-service',
  queue: QUEUES[SERVICES.TRANSACTIONS],
  defaultPort: 3004,
  prefix: 'api/transactions',
});
