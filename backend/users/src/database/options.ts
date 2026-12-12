import { join } from 'node:path';
import { DataSource, type DataSourceOptions } from 'typeorm';


export const DB_SCHEMA = 'users';

export const databaseOptions = (url: string): DataSourceOptions => ({
  type: 'postgres',
  url,
  schema: DB_SCHEMA,
  entities: [join(__dirname, '..', '**', '*.entity.js')],
  migrations: [join(__dirname, 'migrations', '*.js')],
  migrationsTableName: 'migrations',
  migrationsTransactionMode: 'each',
});

const UNDEFINED_DATABASE = '3D000';
const ALREADY_CREATED = ['42P04', '23505'];

const connect = (url: string) =>
  new DataSource({ type: 'postgres', url }).initialize();

const ensureDatabase = async (url: string): Promise<DataSource> => {
  try {
    return await connect(url);
  } catch (error) {
    if ((error as { code?: string }).code !== UNDEFINED_DATABASE) throw error;
  }
  const target = new URL(url);
  const name = decodeURIComponent(target.pathname.slice(1));
  const admin = new URL(url);
  admin.pathname = '/postgres';
  const ds = await connect(admin.toString());
  try {
    await ds.query(`CREATE DATABASE "${name.replaceAll('"', '""')}"`);
  } catch (error) {
    if (!ALREADY_CREATED.includes((error as { code?: string }).code ?? ''))
      throw error;
  } finally {
    await ds.destroy();
  }
  return connect(url);
};

export const ensureSchema = async (url: string): Promise<void> => {
  const ds = await ensureDatabase(url);
  try {
    await ds.query(`CREATE SCHEMA IF NOT EXISTS "${DB_SCHEMA}"`);
  } finally {
    await ds.destroy();
  }
};
