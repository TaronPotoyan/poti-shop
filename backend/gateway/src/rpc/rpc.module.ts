import { Global, Module } from '@nestjs/common';
import { RmqModule, SERVICES } from '@taronpotoyan/shoes-market-shared';
import { RpcService } from './rpc.service';

@Global()
@Module({
  imports: [RmqModule.register(...Object.values(SERVICES))],
  providers: [RpcService],
  exports: [RpcService],
})
export class RpcModule {}
