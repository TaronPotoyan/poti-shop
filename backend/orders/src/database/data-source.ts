import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { databaseOptions, ensureSchema } from './options';

try {
  process.loadEnvFile();
} catch {}

const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL is not set');

// The CLI awaits an exported Promise<DataSource>.
export default ensureSchema(url).then(
  () => new DataSource(databaseOptions(url)),
);
