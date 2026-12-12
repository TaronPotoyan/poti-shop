import { AppModule } from './app.module';
import {
  QUEUES,
  SERVICES,
  bootstrapService,
} from '@taronpotoyan/shoes-market-shared';

void bootstrapService(AppModule, {
  serviceName: 'marketplace-service',
  queue: QUEUES[SERVICES.MARKETPLACE],
  defaultPort: 3002,
  prefix: 'api/marketplace',
});
