import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RpcModule } from './rpc/rpc.module';
import { HealthModule } from './health/health.module';
import { StatusModule } from './status/status.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    RpcModule,
    HealthModule,
    StatusModule,
  ],
})
export class AppModule {}
