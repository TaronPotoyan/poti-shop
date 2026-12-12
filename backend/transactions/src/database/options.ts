import { join } from 'node:path';
import { DataSource, type DataSourceOptions } from 'typeorm';

/**
 * Shared TypeORM settings for the app (AppModule) and the CLI (data-source.ts).
 * Paths are resolved from the compiled dist/ folder.
 *
 * Every service shares one Postgres database; each keeps its tables (and its
 * migrations table) in its own schema.
 */
export const DB_SCHEMA = 'transactions';

export const databaseOptions = (url: string): DataSourceOptions => ({
  type: 'postgres',
  url,
  schema: DB_SCHEMA,
  entities: [join(__dirname, '..', '**', '*.entity.js')],
  migrations: [join(__dirname, 'migrations', '*.js')],
  migrationsTableName: 'migrations',
  migrationsTransactionMode: 'each',
});

/**
 * Creates the service's schema if it is missing. TypeORM does not create it,
 * and migrations need it before they can create their own table, so run this
 * before the real DataSource connects (fresh DBs, CI, existing volumes).
 */
export const ensureSchema = async (url: string): Promise<void> => {
  const ds = await new DataSource({ type: 'postgres', url }).initialize();
  try {
    await ds.query(`CREATE SCHEMA IF NOT EXISTS "${DB_SCHEMA}"`);
  } finally {
    await ds.destroy();
  }
};
