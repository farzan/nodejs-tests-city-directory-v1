import { DataSource } from 'typeorm';
import { existsSync } from 'fs';
import { resolve } from 'path';
import * as dotenv from 'dotenv';

const envFiles = [
  '.env.development.local',
  '.env.development',
  '.env'
];

for (const envFile of envFiles) {
  const path = resolve(process.cwd(), envFile);
  if (existsSync(path)) {
    dotenv.config({ path });
  }
}

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: +(process.env.DB_PORT || 5432),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: ['src/**/*.entity{.ts,.js}'],
  // entities: [__dirname + '/**/*.entity{.ts,.js}'],
  // entities: ['/**/*.entity{.ts,.js}'],
  logging: true,

  // Migration:
  synchronize: false,
  migrations: ['src/migrations/*{.ts,.js}'],
  migrationsRun: false,
  migrationsTableName: 'migrations',
  migrationsTransactionMode: 'all',
});