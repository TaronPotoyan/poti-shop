import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { databaseOptions, ensureSchema } from './options';

// Entry point for the TypeORM CLI only (npm run migration:*). Not used by the app.
try {
  process.loadEnvFile();
} catch {
  // no .env file: use the variables already in the environment
}

const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL is not set');

// The CLI awaits an exported Promise<DataSource>.
export default ensureSchema(url).then(
  () => new DataSource(databaseOptions(url)),
);
