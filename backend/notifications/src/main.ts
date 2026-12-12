import { AppModule } from './app.module';
import {
  QUEUES,
  SERVICES,
  bootstrapService,
} from '@taronpotoyan/shoes-market-shared';

void bootstrapService(AppModule, {
  serviceName: 'notifications-service',
  queue: QUEUES[SERVICES.NOTIFICATIONS],
  defaultPort: 3005,
  prefix: 'api/notifications',
});
