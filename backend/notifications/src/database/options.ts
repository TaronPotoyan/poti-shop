import { join } from 'node:path';
import type { DataSourceOptions } from 'typeorm';

/**
 * Shared TypeORM settings for the app (AppModule) and the CLI (data-source.ts).
 * Paths are resolved from the compiled dist/ folder.
 *
 * Every service shares one Postgres database; each keeps its tables (and its
 * migrations table) in its own schema.
 */
export const DB_SCHEMA = 'notifications';

export const databaseOptions = (url: string): DataSourceOptions => ({
  type: 'postgres',
  url,
  schema: DB_SCHEMA,
  entities: [join(__dirname, '..', '**', '*.entity.js')],
  migrations: [join(__dirname, 'migrations', '*.js')],
  migrationsTableName: 'migrations',
  migrationsTransactionMode: 'each',
});
