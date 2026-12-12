import { AppModule } from './app.module';
import {
  QUEUES,
  SERVICES,
  bootstrapService,
} from '@taronpotoyan/shoes-market-shared';

void bootstrapService(AppModule, {
  serviceName: 'users-service',
  queue: QUEUES[SERVICES.USERS],
  defaultPort: 3001,
  prefix: 'api/users',
});
