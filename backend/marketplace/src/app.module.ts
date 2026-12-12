import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthModule } from './health/health.module';
import { ImagesModule } from './images/images.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RedisModule, RmqPingModule } from '@taronpotoyan/shoes-market-shared';
import { databaseOptions } from './database/options';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        ...databaseOptions(config.getOrThrow<string>('DATABASE_URL')),
        autoLoadEntities: true,
        synchronize: config.get('DB_SYNCHRONIZE') === 'true',
        // Apply pending migrations on startup, so every deploy migrates the DB.
        migrationsRun: config.get('DB_MIGRATIONS_RUN', 'true') === 'true',
      }),
    }),
    RedisModule,
    HealthModule,
    RmqPingModule.forService('marketplace-service'),
    ImagesModule,
  ],
})
export class AppModule {}
