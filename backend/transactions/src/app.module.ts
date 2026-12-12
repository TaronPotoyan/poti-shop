import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthModule } from './health/health.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RedisModule, RmqPingModule } from '@taronpotoyan/shoes-market-shared';
import { databaseOptions, ensureSchema } from './database/options';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => {
        const url = config.getOrThrow<string>('DATABASE_URL');
        await ensureSchema(url);
        return {
          ...databaseOptions(url),
          autoLoadEntities: true,
          synchronize: config.get('DB_SYNCHRONIZE') === 'true',
          // Apply pending migrations on startup, so every deploy migrates the DB.
          migrationsRun: config.get('DB_MIGRATIONS_RUN', 'true') === 'true',
        };
      },
    }),
    RedisModule,
    HealthModule,
    RmqPingModule.forService('transactions-service'),
  ],
})
export class AppModule {}
